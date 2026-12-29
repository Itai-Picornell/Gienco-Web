/**
 * @file cognito.js
 * @description Acceso a Amazon Cognito con AWS Amplify, ya configurado.
 *   Importar siempre con import(): Amplify es un tercio del JavaScript de la web
 *   y así solo lo descarga quien tiene cuenta o va a entrar.
 */
import { Amplify } from 'aws-amplify'

const userPoolId = import.meta.env.VITE_USER_POOL_ID
const userPoolClientId = import.meta.env.VITE_USER_POOL_CLIENT_ID

if (import.meta.env.DEV && (!userPoolId || !userPoolClientId)) {
  console.error('CRITICAL: Missing Cognito configuration. Check .env or CI/CD secrets.')
}

Amplify.configure({
  Auth: {
    Cognito: {
      userPoolId,
      userPoolClientId,
      loginWith: { email: true }
    }
  }
})

export {
  confirmResetPassword,
  confirmSignIn,
  confirmSignUp,
  fetchAuthSession,
  fetchUserAttributes,
  getCurrentUser,
  resendSignUpCode,
  resetPassword,
  signIn,
  signOut,
  signUp
} from 'aws-amplify/auth'
