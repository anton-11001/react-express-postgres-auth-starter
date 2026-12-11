# Authentication Project Template

A full-stack starter project for applications that need email-and-password authentication, protected pages, and basic account management.

The project combines a React dashboard with an Express API and PostgreSQL database. Authentication is functional; most dashboard pages are intentionally blank placeholders that can be replaced with the features of a real application.

## Features

- Register and sign in with an email address and password
- Protect frontend routes and backend endpoints with JWT access tokens
- Automatically renew expired access tokens with the refresh-token cookie
- Keep refresh tokens in HTTP-only cookies and store only their hashes in the database
- Rotate refresh tokens when the refresh endpoint is used
- View and update the current user's profile
- Permanently delete the current user's account
- Validate API requests with Zod
- Rate-limit authentication endpoints
- Hash passwords with bcrypt
- Apply security headers, CORS, structured logging, and centralized error handling
- Customize the dashboard theme, layout, colors, and navigation

## Technology stack

### Frontend

- React 18 and TypeScript
- Vite
- Material UI
- React Router
- React Hook Form and Zod
- Axios

### Backend

- Node.js, Express 5, and TypeScript
- PostgreSQL
- JSON Web Tokens
- bcrypt
- Zod
- Pino

## Project structure

```text
auth-project-template/
├── front-end/   # React application, authentication UI, and dashboard shell
├── back-end/    # Express API, authentication logic, and database access
└── README.md
```

The frontend contains sign-in and sign-up pages, authenticated route guards, an account page, and a configurable dashboard layout. The pages named `One` through `Six` are starter placeholders.

The backend exposes authentication routes under `/api/auth` and creates its `users` and `refresh_tokens` tables when it starts. The PostgreSQL database itself must already exist.

## Authentication model

After registration or sign-in, the API returns a short-lived access token and sets a longer-lived refresh token as an HTTP-only cookie.

- The frontend saves the access token in `sessionStorage` and sends it as `Authorization: Bearer <token>`.
- The refresh-token cookie uses `SameSite=Strict` and is marked `Secure` in production.
- The backend stores a SHA-256 hash of each refresh token instead of the raw token.
- Refreshing a session invalidates the current refresh token and issues a new token pair.
- Deleting a user also removes that user's refresh tokens through a database cascade.

## Prerequisites

- Node.js 20.x
- npm (the frontend can also be run with Yarn)
- PostgreSQL
- A PostgreSQL role that can enable the `pgcrypto` extension

## Local setup

### 1. Create a PostgreSQL database

For example, with `psql`:

```sql
CREATE DATABASE auth;
```

You do not need to create the tables manually. The backend creates the required extension and tables on startup.

### 2. Configure the backend

Install its dependencies:

```bash
cd back-end
npm install
```

Create `back-end/.env`:

```env
PORT=8000
DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/auth

JWT_ACCESS_SECRET=replace_with_at_least_32_characters
JWT_REFRESH_SECRET=replace_with_another_32_character_secret
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

CLIENT_URL=http://localhost:3000
NODE_ENV=development
LOG_LEVEL=debug
```

`DATABASE_URL`, `JWT_ACCESS_SECRET`, and `JWT_REFRESH_SECRET` are required. Both JWT secrets must contain at least 32 characters. `CLIENT_URL` is required in production and should match the frontend origin so that credentialed CORS requests work.

Start the API:

```bash
npm run dev
```

The API is available at `http://localhost:8000/api` by default.

### 3. Configure the frontend

In a second terminal, install its dependencies:

```bash
cd front-end
npm install
```

Create `front-end/.env`:

```env
VITE_SERVER_URL=http://localhost:8000
```

Start the application:

```bash
npm run dev
```

Open `http://localhost:3000`. Create an account at `/auth/jwt/sign-up` or sign in at `/auth/jwt/sign-in`.

## API endpoints

All API endpoints are prefixed with `/api`.

| Method | Endpoint | Authentication | Purpose |
| --- | --- | --- | --- |
| `POST` | `/auth/register` | None | Create a user and start a session |
| `POST` | `/auth/login` | None | Sign in and start a session |
| `POST` | `/auth/refresh` | Refresh cookie | Rotate the refresh token and return a new access token |
| `POST` | `/auth/logout` | Refresh cookie | Revoke the current refresh token and clear its cookie |
| `GET` | `/auth/me` | Bearer token | Return the current user |
| `PATCH` | `/auth/me` | Bearer token | Update the current user's email and name |
| `DELETE` | `/auth/me` | Bearer token | Delete the current user and their refresh tokens |

Registration accepts `email`, `firstName`, `lastName`, and `password`. Profile updates require `email`, `firstName`, and `lastName`. See [the backend documentation](back-end/README.md) for request and response examples.

## Useful commands

Run these commands from the relevant application directory.

### Backend

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the API in watch mode |
| `npm run build` | Compile TypeScript into `dist` |
| `npm start` | Run the compiled API |
| `npm run lint` | Check the source with ESLint |
| `npm run format:check` | Check formatting with Prettier |

### Frontend

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and create a production build |
| `npm start` | Preview the production build |
| `npm run lint` | Check the source with ESLint |
| `npm run fm:check` | Check formatting with Prettier |

## Current limitations

- The dashboard content pages are placeholders intended to be replaced by application-specific features.
- Forgot-password, terms-of-service, and privacy-policy links are visual placeholders.
- Automated tests are not currently included.

These gaps make the repository suitable as a development starter, but they should be addressed before treating it as a production-ready authentication system.
