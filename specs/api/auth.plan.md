# Auth API Test Plan

- **Automated in:** `tests/api/auth.spec.ts`
- **Feature tag:** `@api`
- **Test data:** `testdata/api.data.ts`
- **Target:** `https://dummyjson.com`, a public practice API used because SauceDemo has none

**Starting state:** no token. The valid user is `emilys` / `emilyspass`.

## 1. Auth API

### 1.1 should log in and return the current user for the issued token

**Smoke**

1. Send `POST /auth/login` with the valid user.
   - The status is `200`.
   - The body matches the login schema, including an access token and a refresh token.
2. Send `GET /auth/me` with the access token.
   - The status is `200` and the username is `emilys`.

### 1.2 should reject login with wrong password

1. Send `POST /auth/login` with `emilys` / `wrong_password`.
   - The status is `400` and the message is `Invalid credentials`.

### 1.3 should reject login with unknown username

1. Send `POST /auth/login` with `no_such_user` / `emilyspass`.
   - The status is `400` and the message is `Invalid credentials`.

### 1.4 should reject login with empty credentials

1. Send `POST /auth/login` with an empty username and password.
   - The status is `400` and the message is `Username and password required`.

### 1.5 should reject a current-user request without a token

1. Send `GET /auth/me` without a token.
   - The status is `401` and the message is `Access Token is required`.
