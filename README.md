# GIENCO — Official Band Platform

> Serverless Single Page Application (SPA) built on AWS, designed as a modern cloud architecture with least-privilege principles, defense in depth and centralized observability.

[![Vue.js](https://img.shields.io/badge/Vue.js-3-4FC08D?logo=vue.js&logoColor=white)](https://vuejs.org/)
[![AWS](https://img.shields.io/badge/AWS-Serverless-FF9900?logo=amazon-aws&logoColor=white)](https://aws.amazon.com/)
[![Cloudflare](https://img.shields.io/badge/Cloudflare-DNS-F38020?logo=cloudflare&logoColor=white)](https://www.cloudflare.com/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Pinia](https://img.shields.io/badge/Pinia-4-FFD859?logo=pinia&logoColor=white)](https://pinia.vuejs.org/)

---

## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
  - [Bird's-eye view](#birds-eye-view)
  - [Where it runs](#where-it-runs)
  - [Presentation layer](#presentation-layer)
  - [Content delivery layer](#content-delivery-layer)
  - [API layer](#api-layer)
  - [Serverless compute layer](#serverless-compute-layer)
  - [Data layer](#data-layer)
  - [Authentication layer](#authentication-layer)
  - [Observability layer](#observability-layer)
  - [Admin CMS](#admin-cms)
- [Security](#security)
- [CI/CD](#cicd)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Access](#access)

---

## Overview

**GIENCO** is the official platform of the band: a public website with a merchandising catalog, band information, live events, Spotify integration and a full ordering process. Behind the public website there is a custom CMS (hosted in a private repository) that allows people without technical knowledge to manage all the visual content, products and orders without touching the code.

The platform is designed as a **100% serverless architecture on AWS**, with no servers to maintain, automatic scaling and component-level isolation. Every decision — from the choice of services to the API segregation — is made with architecture, security and maintainability in mind.

### Key features

- Reactive SPA built on Vue 3 + Composition API
- Serverless architecture with automatic scaling
- Two segregated APIs: one public for users and one exclusive to the CMS
- Sign-in with Amazon Cognito, with separate groups for customers and administrators
- Custom CMS for managing visuals, products and orders
- Security panel with the events of the Lambda functions
- Multi-layer protection: AWS Shield (L3/L4) + AWS WAF (L7)
- Its own AWS account, written with Terraform
- Automated deployment with GitHub Actions, without access keys

---

## Architecture

### Bird's-eye view

The platform is a serverless architecture organized in independent layers. Each layer has a clear responsibility and communicates with the others through well-defined interfaces (HTTPS, HTTP APIs, AWS SDK). This separation makes it possible to scale, secure and observe every component in isolation.

```mermaid
graph TB
    subgraph "Internet"
        U[Public users]
        A[Administrators]
    end

    subgraph "Edge layer"
        WAF[AWS WAF<br/>Managed rules + limit per IP]
    end

    subgraph "Delivery layer"
        CFRONT_WEB[CloudFront<br/>Public web]
        CFRONT_ADMIN[CloudFront<br/>CMS]
        CFRONT_ASSETS[CloudFront<br/>Assets]
        S3_WEB[(S3 Web)]
        S3_ADMIN[(S3 CMS)]
        S3_ASSETS[(S3 Assets)]
    end

    subgraph "Authentication layer"
        COG[Cognito<br/>User pool]
    end

    subgraph "API layer"
        API_USERS[API Gateway<br/>Users]
        API_ADMIN[API Gateway<br/>Admins]
    end

    subgraph "Compute layer"
        L_USERS[Lambdas<br/>Users]
        L_ADMIN[Lambdas<br/>Admins]
        L_LOGS[Lambda<br/>Security events]
    end

    subgraph "Data layer"
        D_PROD[(DynamoDB<br/>Products)]
        D_ORD[(DynamoDB<br/>Orders)]
        D_CONT[(DynamoDB<br/>Content)]
    end

    subgraph "Auxiliary services"
        SES[Amazon SES]
        CW[CloudWatch Logs]
    end

    U --> WAF
    A --> WAF
    WAF --> CFRONT_WEB
    WAF --> CFRONT_ADMIN
    WAF --> CFRONT_ASSETS
    CFRONT_WEB --> S3_WEB
    CFRONT_ADMIN --> S3_ADMIN
    CFRONT_ASSETS --> S3_ASSETS

    U --> COG
    A --> COG
    U --> API_USERS
    A --> API_ADMIN

    API_USERS --> L_USERS
    API_ADMIN --> L_ADMIN

    L_USERS --> D_PROD
    L_USERS --> D_CONT
    L_USERS --> D_ORD
    L_USERS --> SES
    L_USERS --> S3_ASSETS

    L_ADMIN --> D_PROD
    L_ADMIN --> D_CONT
    L_ADMIN --> D_ORD
    L_ADMIN --> S3_ASSETS
    L_ADMIN --> SES

    L_USERS -.logs.-> CW
    L_ADMIN -.logs.-> CW
    API_ADMIN --> L_LOGS
    L_LOGS -->|searches| CW
```

---

### Where it runs

GIENCO has its own AWS account, inside an organization managed with **AWS Control Tower**. The organization sets rules that the account cannot change: only three Regions work, and no S3 bucket can be public. A problem in another project stays in its own account.

All the infrastructure is written with **Terraform** and split between three repositories, each one with its own state, pipelines and deployment role:

| Repository | Content |
|------------|---------|
| `Gienco-Web` (this one) | Public website, with its bucket, CDN and firewall |
| `Gienco_Admin` (private) | Admin CMS, with its bucket, CDN and firewall |
| `gienco-backend` (private) | Lambda functions, APIs, tables, users, photos and alarms |

The main Region is Spain (`eu-south-2`). The emails are sent from Paris (`eu-west-3`), and the CloudFront certificates and firewalls are in `us-east-1`, as AWS requires.

---

### Presentation layer

The presentation layer is a **Vue 3 SPA** compiled as a static bundle. Choosing an SPA gives a smooth user experience, with no full page reloads between views, and it fully decouples the frontend from the backend.

- **Vue 3 with Composition API**: logic is reused through composables (`composables/`) instead of mixins, which keeps each piece of logic in one place.
- **Vue Router** with *navigation guards* to protect the checkout, which needs a signed-in user.
- **Pinia** as the central state store: session, cart, global notifications.
- **Tailwind CSS** as a *utility-first* design system, with consistent tokens and a *mobile-first* approach.
- **Vite** as the bundler: build optimized with *tree-shaking*, route-based *code-splitting* and minification through Terser (removing `console` and `debugger` statements in production).

The build output is static: HTML, CSS, JS and images. Zero application server.

---

### Content delivery layer

Static content is distributed through **Amazon CloudFront**, the AWS global CDN:

- Caching at *edge locations* for minimal latency from anywhere in the world.
- TLS termination managed with **AWS Certificate Manager (ACM)**, enforcing HTTPS end to end.
- Private origin in an **Amazon S3** bucket with no direct public access: the bucket is only reachable through CloudFront via *Origin Access Control*, which prevents direct URL access to the bucket.
- Independent distributions for the public website, the CMS and the assets, allowing different caching policies and security headers per distribution.

**AWS WAF** checks every request in the three distributions before it reaches the content. **Cloudflare** only answers the DNS queries of the domain: the traffic does not go through it.

---

### API layer

There are **two segregated HTTP APIs in API Gateway**, each one with its own address, authorizers and set of routes:

| API | Audience | Typical methods | Authentication |
|-----|----------|------------------|----------------|
| **Users API** | Public traffic | `GET` for products, content, assets and `POST` for orders | Mixed (public + protected routes) |
| **Admins API** | Internal CMS | Full CRUD over products, content, orders, logs | Cognito with admin group |

This segregation is a **deliberate architectural decision**: separating the public plane from the administrative plane reduces the attack surface on the CMS side, allows different *throttling* and CORS policies, and makes sure that a failure in one API does not affect the other.

Each API Gateway applies:

- **Strictly scoped CORS** limited to legitimate origins.
- **JWT authorizers** on protected routes, which validate the signature and the expiration of the Cognito token before calling the function. Each API only accepts the tokens of its own site.
- **Throttling** to limit abuse and uncontrolled spikes.

---

### Serverless compute layer

All business logic runs on **AWS Lambda**. Functions are grouped by functional domain (products, orders, content, assets, logs) and, within each domain, separated by audience (public user vs. administrator).

Principles applied:

- **One function, one responsibility**: every Lambda does one specific thing, which makes testing and permissions easier.
- **Least privilege**: every Lambda assumes an IAM role with access only to the resources it really needs (one specific table, one specific S3 prefix, one specific action).
- **Stateless**: no function depends on in-memory state between invocations. State lives in DynamoDB and S3.
- **Cold start mitigation**: lightweight packages, modern runtime and limited dependencies.

Representative functions (without exposing internal names):

- Read operations on the catalog, content and assets for the public website.
- Order processing with persistence in DynamoDB and email notification through **Amazon SES**.
- CMS operations on products, content and orders.
- **Security events**: a dedicated Lambda searches the logs of the other functions, so the CMS can show them.

---

### Data layer

Persistence is split between two services:

- **Amazon DynamoDB** for structured data:
  - `Products` — merchandising catalog.
  - `Orders` — orders placed by fans.
  - `Content` — editable blocks of the website (texts, sections, homepage configuration, etc.).

  DynamoDB was chosen for its serverless model, automatic scaling and consistent latency under variable load.

- **Amazon S3** for binary objects (product images, band photos, multimedia resources). The assets bucket is only exposed through CloudFront, never directly.

---

### Authentication layer

**Amazon Cognito** manages user identity in a user pool, with **separate groups** for customers and administrators:

1. The user signs up or logs in through the Amplify SDK integrated in the frontend. The login uses the Secure Remote Password (SRP) protocol, so the password is never sent.
2. Cognito returns signed tokens. The ones that give access last one hour.
3. The frontend attaches the token to the requests that need a signed-in user.
4. API Gateway validates the token before invoking the corresponding Lambda.
5. Each administrative Lambda also checks that the user is in the `Admins` group before it does anything else. A standard user with a valid token gets a `403` response.

---

### Observability layer

Every Lambda function writes its logs to **Amazon CloudWatch Logs**. The functions that handle orders, content, photos, products and sign-ups write one JSON line per event, with its type and severity:

- **CloudWatch alarms** send an email when the logs show attacks, errors or emails that were not sent.
- A **dedicated Lambda** searches these events with CloudWatch Logs Insights and returns them through the administrative API.
- The **security panel** of the CMS shows them with charts and filters, so an incident can be studied without opening the AWS console.

---

### Admin CMS

The CMS is a **separate SPA hosted on its own CloudFront distribution**, with its own address and its own S3 origin bucket. Its source code lives in a **private repository** for security reasons.

From the CMS, the following can be managed:

- Catalog products (creation, edition, removal).
- Orders (consultation, status changes, management).
- Visual content of the public website (editable blocks, images, configuration).
- Security events.

The CMS is only accessible to users authenticated in Cognito and belonging to the administrators group. API Gateway rejects any request to the administrative API without a valid token, and the Lambda functions reject users who are not in that group.

---

## Security

The platform applies **defense in depth**: security is not a single layer, but a property present at every level.

### Edge protection

- **AWS WAF** filters the requests at layer 7 (HTTP/HTTPS) in the three CloudFront distributions: addresses with a bad reputation, common web attacks, known bad inputs and too many requests from one IP address.
- **AWS Shield Standard** mitigates volumetric attacks at layers 3 and 4 (network and transport) automatically and transparently.

### Transport

- **HTTPS enforced** on every domain through ACM-managed certificates with automatic renewal.
- TLS 1.2 or newer in the public website and the CMS.

### Identity and access

- **Amazon Cognito** as the single identity provider.
- **Signed, short-lived JWT tokens**.
- **Group-based segregation** to differentiate public users from administrators.
- **IAM least privilege**: one role per Lambda, each role limited strictly to the resources it really needs.

### Data access

- **Private S3 buckets**: access is only possible through CloudFront via *Origin Access Control*.
- DynamoDB tables only accessed from Lambdas with explicit permissions.
- The functions check the data they receive before they save it.

### Audit

- Every Lambda invocation is recorded in CloudWatch Logs.
- The security panel brings the important events together, which makes tracing easier in case of an incident.

---

## CI/CD

| Pipeline | When it runs | Access to AWS |
| --- | --- | --- |
| Checks: known vulnerabilities, build, Terraform, Checkov and Gitleaks | Every pull request | None |
| Plan | When `infra/` changes in `main`, and every Monday | Read only |
| Deploy | When `frontend/` changes in `main`, or by hand | Only the files of this site and its cache |

The job that installs the packages has no access to AWS. Another job publishes the result: it uploads the files to S3 and clears the CloudFront cache.

The infrastructure is written with Terraform in `infra/`. `terraform apply` is always a manual step:

```bash
export AWS_PROFILE=gienco-admin
terraform -chdir=infra init
terraform -chdir=infra apply
```

Authentication between GitHub Actions and AWS is handled through **OpenID Connect (OIDC)**: the workflow directly assumes a dedicated IAM role for deployment, with no need to store long-lived *access keys* as GitHub secrets. This removes the risk associated with long-lived credentials and allows every deployment to use temporary credentials signed by AWS STS. The assumed role has permissions strictly limited to deployment operations (uploading to S3 and invalidating CloudFront), never general administrative permissions.

---

## Tech Stack

### Frontend

- **Vue.js 3** — Progressive framework with Composition API
- **Vue Router 5** — SPA routing with navigation guards
- **Pinia 4** — Reactive and modular state management
- **Tailwind CSS 4** — Utility-first design system
- **Vite 8** — Next-generation bundler
- **Terser** — Minification and log stripping in production

### Cloud Integration

- **AWS Amplify** — Client SDK for Cognito

### AWS Infrastructure

- **CloudFront** — CDN and secure content delivery
- **S3** — Storage for static bundle and assets
- **API Gateway** — HTTP APIs
- **Lambda** — Serverless compute
- **DynamoDB** — Serverless NoSQL database
- **Cognito** — Identity and access control
- **SES** — Transactional email delivery
- **CloudWatch** — Logs and observability
- **ACM** — TLS certificates
- **Terraform** — Infrastructure as code
- **IAM** — Roles and least-privilege policies
- **Route 53** — Domain registration
- **AWS WAF** — Web firewall at layer 7
- **AWS Shield Standard** — DDoS mitigation at L3/L4

### Edge Layer

- **Cloudflare** — DNS of the domain

### CI/CD

- **GitHub Actions** — Automated build and deployment pipeline

---

## Project Structure

```
Gienco-Web/
├── .github/                Pipelines and updates
├── infra/                  Terraform: bucket, CloudFront, firewall and deployment role
│   └── cloudfront/         Function with the redirects
└── frontend/
    ├── public/             Icons, robots.txt and sitemap.xml
    ├── index.html          Entry HTML with SEO and meta tags
    ├── vite.config.js      Build: one HTML file per page, each with its own head
    └── src/
        ├── assets/fonts/   Own fonts and icons, only with the characters in use
        ├── components/     Reusable Vue components
        ├── views/          Pages bound to routes
        ├── composables/    Content and gallery from the API
        ├── services/       HTTP client for the public API, and Cognito
        ├── stores/         Session, cart and notifications (Pinia)
        ├── router/         Routes, access check and meta tags
        └── utils/          Helpers
```

---

## Access

**Public website:** [https://giencoband.com](https://giencoband.com)

---

**Built with dedication for GIENCO**
