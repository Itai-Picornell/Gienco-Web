import { defineStore } from 'pinia'

/** Amplify se descarga la primera vez que hace falta. */
const cognito = () => import('../services/cognito')

/** Sin tokens guardados no hay sesión que comprobar, ni motivo para descargar Amplify. */
const hasStoredSession = () =>
  Object.keys(localStorage).some((key) => key.startsWith('CognitoIdentityServiceProvider.'))

/**
 * Mensajes para el usuario según el nombre del error de Cognito. Se usa el
 * nombre y no el texto porque el texto viene en inglés y puede cambiar.
 */
const AUTH_ERRORS = {
  NotAuthorizedException: 'Usuario o contraseña incorrectos.',
  UserNotFoundException: 'Usuario o contraseña incorrectos.',
  UsernameExistsException: 'El usuario ya está registrado.',
  InvalidPasswordException: 'La contraseña no cumple con la política de seguridad (mínimo 8 caracteres, mayúscula, minúscula y número).',
  CodeMismatchException: 'El código ingresado es incorrecto.',
  ExpiredCodeException: 'El código no es válido o ha caducado. Pide uno nuevo.',
  LimitExceededException: 'Demasiados intentos. Espera unos minutos antes de intentar de nuevo.',
  TooManyRequestsException: 'Demasiados intentos. Espera unos minutos antes de intentar de nuevo.',
  TooManyFailedAttemptsException: 'Demasiados intentos. Espera unos minutos antes de intentar de nuevo.',
  NetworkError: 'No hay conexión. Comprueba tu internet e inténtalo de nuevo.'
}

const translateError = (error, fallback) => AUTH_ERRORS[error?.name] || fallback

const APP_MODE = import.meta.env.VITE_APP_MODE || 'web'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    isAuthenticated: false,
    isAdmin: false,
    user: null,
    userAttributes: null,
    authError: null
  }),

  actions: {
    /**
     * Inicializa el estado de autenticación verificando la sesión actual con AWS Cognito.
     * Recupera atributos del usuario y verifica grupos (Admins/Customers).
     * 
     * @async
     * @returns {Promise<boolean>} True si el usuario está autenticado, False en caso contrario.
     */
    async checkAuth() {
      try {
        if (!hasStoredSession()) throw new Error('NO_SESSION')
        const { getCurrentUser, fetchUserAttributes, fetchAuthSession } = await cognito()
        this.user = await getCurrentUser()

        // Obtener atributos del usuario (nombre, email)
        const attributes = await fetchUserAttributes()
        this.userAttributes = attributes

        // Verificar si es admin obteniendo los grupos del token
        const session = await fetchAuthSession()
        const groups = session.tokens?.accessToken?.payload['cognito:groups'] || []
        this.isAdmin = groups.includes('Admins')

        // Aplicar Role Enforcement según el modo de la app
        await this.enforceRole()

        // Lo último: el login redirige en cuanto cambia, y para entonces ya están los datos
        this.isAuthenticated = true
        return true
      } catch (error) {
        this.user = null
        this.userAttributes = null
        this.isAuthenticated = false
        this.isAdmin = false
        
        // Propagar explícitamente la excepción de Rol para que el Router pueda redirigir
        if (error?.message === 'UNAUTHORIZED_ROLE') {
          throw error
        }
        return false
      }
    },

    /**
     * Inicia sesión en la aplicación utilizando AWS Cognito.
     * El identificador es el correo electrónico del usuario.
     * 
     * @async
     * @param {string} email - Correo electrónico del usuario.
     * @param {string} password - Contraseña del usuario.
     * @returns {Promise<boolean|'unverified'|'code'>} True si entra, 'unverified' si falta
     *   confirmar el correo, 'code' si la cuenta tiene verificación en dos pasos y
     *   False si falla (el motivo queda en authError).
     */
    async login(email, password) {
      this.authError = null
      try {
        const { signIn } = await cognito()
        const { isSignedIn, nextStep } = await signIn({ username: email, password })

        if (isSignedIn) {
          if (await this.checkAuth()) return true
        } else {
          if (import.meta.env.DEV) console.log('[Auth] Paso adicional requerido:', nextStep)
          if (nextStep.signInStep === 'CONFIRM_SIGN_UP') return 'unverified'
          if (nextStep.signInStep === 'CONFIRM_SIGN_IN_WITH_TOTP_CODE') return 'code'
        }
        this.authError = 'Error en el inicio de sesión. Inténtalo de nuevo.'
        return false
      } catch (error) {
        if (import.meta.env.DEV) console.error('[Auth] Error en login:', error)
        if (error?.message === 'UNAUTHORIZED_ROLE') {
          this.authError = 'No tienes permisos de Administrador para acceder a este entorno.'
        } else {
          // Nunca exponer el error crudo de Cognito al usuario
          this.authError = translateError(error, 'Error en el inicio de sesión. Inténtalo de nuevo.')
        }
        this.isAuthenticated = false
        return false
      }
    },

    /**
     * Segundo paso del inicio de sesión, con el código de la app de autenticación.
     *
     * @async
     * @param {string} code - Las 6 cifras.
     * @returns {Promise<boolean|'expired'>} 'expired' si hay que volver a escribir la contraseña.
     */
    async confirmCode(code) {
      this.authError = null
      try {
        const { confirmSignIn } = await cognito()
        await confirmSignIn({ challengeResponse: code })
        if (await this.checkAuth()) return true
        this.authError = 'Error en el inicio de sesión. Inténtalo de nuevo.'
        return false
      } catch (error) {
        // Cognito da unos minutos para escribir el código.
        if (['NotAuthorizedException', 'SignInException'].includes(error?.name)) {
          this.authError = 'Ha pasado demasiado tiempo. Vuelve a escribir tu contraseña.'
          return 'expired'
        }
        this.authError = error?.name === 'ExpiredCodeException'
          ? 'Ese código ya se ha usado. Espera al siguiente.'
          : translateError(error, 'Error en el inicio de sesión. Inténtalo de nuevo.')
        return false
      }
    },

    /**
     * Cierra la sesión del usuario actual en AWS Cognito y limpia el estado local.
     * 
     * @async
     * @returns {Promise<void>}
     */
    async logout() {
      try {
        const { signOut } = await cognito()
        await signOut()
      } catch (error) {
        if (import.meta.env.DEV) console.error('[Auth] Error en logout:', error)
      } finally {
        this.isAuthenticated = false
        this.user = null
        this.userAttributes = null
        this.isAdmin = false
      }
    },

    /**
     * Registra un nuevo usuario en el User Pool de AWS Cognito.
     * El inicio de sesión es por email. El atributo obligatorio 'name' se envía como user attribute.
     * 
     * @async
     * @param {string} email - Correo electrónico (usado como identificador de login).
     * @param {string} password - Contraseña del usuario.
     * @param {string} name - Nombre completo del usuario.
     * @returns {Promise<{success: boolean, isSignUpComplete?: boolean, nextStep?: Object, error?: string}>} Resultado del registro.
     */
    async register(email, password, name) {
      this.authError = null
      try {
        const { signUp } = await cognito()
        const { isSignUpComplete, nextStep } = await signUp({
          username: email,
          password,
          options: {
            userAttributes: {
              email,
              name
            }
          }
        })

        return { success: true, isSignUpComplete, nextStep }
      } catch (error) {
        if (import.meta.env.DEV) console.error('[Auth] Error en registro:', error)
        const msg = translateError(error, 'Error al crear la cuenta. Inténtalo de nuevo.')
        this.authError = msg
        return { success: false, error: msg }
      }
    },

    /**
     * Confirma el registro de un usuario mediante el código de verificación (OTP) enviado por email.
     * 
     * @async
     * @param {string} email - Correo electrónico del usuario.
     * @param {string} code - Código de confirmación de 6 dígitos.
     * @returns {Promise<{success: boolean, isSignUpComplete?: boolean, error?: string}>} Resultado de la confirmación.
     */
    async confirmRegistration(email, code) {
      this.authError = null
      try {
        const { confirmSignUp } = await cognito()
        const { isSignUpComplete } = await confirmSignUp({
          username: email,
          confirmationCode: code
        })
        return { success: true, isSignUpComplete }
      } catch (error) {
        if (import.meta.env.DEV) console.error('[Auth] Error al confirmar registro:', error)
        this.authError = translateError(error, 'Código inválido o error en verificación.')
        return { success: false, error: this.authError }
      }
    },

    /**
     * Reenvía el código de verificación (OTP) al correo electrónico del usuario.
     * Útil cuando el usuario no recibe el email de confirmación original.
     * 
     * @async
     * @param {string} email - Correo electrónico del usuario registrado.
     * @returns {Promise<{success: boolean, error?: string}>} Resultado del reenvío.
     */
    async resendCode(email) {
      this.authError = null
      try {
        const { resendSignUpCode } = await cognito()
        await resendSignUpCode({ username: email })
        return { success: true }
      } catch (error) {
        if (import.meta.env.DEV) console.error('[Auth] Error al reenviar código:', error)
        this.authError = translateError(error, 'Error al reenviar el código.')
        return { success: false, error: this.authError }
      }
    },

    /**
     * Aplica la política de acceso basada en roles y la variable de entorno VITE_APP_MODE.
     * Si la app está en modo 'admin' y el usuario no pertenece al grupo Admins, se fuerza el signOut.
     * 
     * @async
     * @returns {Promise<void>}
     */
    async enforceRole() {
      if (APP_MODE === 'admin' && !this.isAdmin) {
        if (import.meta.env.DEV) console.warn('[Auth] Acceso denegado: se requiere rol de Administrador.')
        await this.logout()
        throw new Error('UNAUTHORIZED_ROLE')
      }
    },

    /**
     * Inicia el flujo de recuperación de contraseña.
     * Envía un código de verificación (OTP) al email del usuario para que pueda restablecer su contraseña.
     * 
     * @async
     * @param {string} email - Correo electrónico del usuario.
     * @returns {Promise<{success: boolean, error?: string}>} Resultado del inicio de recuperación.
     */
    async forgotPassword(email) {
      this.authError = null
      try {
        const { resetPassword } = await cognito()
        await resetPassword({ username: email })
        return { success: true }
      } catch (error) {
        if (import.meta.env.DEV) console.error('[Auth] Error en recuperación de contraseña:', error)
        // Misma respuesta exista o no la cuenta
        if (['UserNotFoundException', 'InvalidParameterException'].includes(error?.name)) {
          return { success: true }
        }
        const msg = translateError(error, 'No se pudo procesar la solicitud. Inténtalo de nuevo.')
        this.authError = msg
        return { success: false, error: msg }
      }
    },

    /**
     * Confirma el restablecimiento de contraseña usando el código de verificación.
     * Se llama después de que el usuario ingresa el código OTP y la nueva contraseña.
     * 
     * @async
     * @param {string} email - Correo electrónico del usuario.
     * @param {string} code - Código de confirmación de 6 dígitos.
     * @param {string} newPassword - Nueva contraseña del usuario.
     * @returns {Promise<{success: boolean, error?: string}>} Resultado de la confirmación de recuperación.
     */
    async confirmForgotPassword(email, code, newPassword) {
      this.authError = null
      try {
        const { confirmResetPassword } = await cognito()
        await confirmResetPassword({
          username: email,
          confirmationCode: code,
          newPassword
        })
        return { success: true }
      } catch (error) {
        if (import.meta.env.DEV) console.error('[Auth] Error al restablecer contraseña:', error)
        const msg = translateError(error, 'Error al restablecer la contraseña.')
        this.authError = msg
        return { success: false, error: msg }
      }
    }
  }
})
