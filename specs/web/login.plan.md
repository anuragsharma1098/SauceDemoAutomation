# Login Test Plan

- **Automated in:** `tests/web/login.spec.ts`
- **Seed:** `tests/web/seed.spec.ts`
- **Feature tag:** `@login`
- **Test data:** `testdata/login.data.ts`

**Starting state:** logged out, on the login page (`/`).

"Valid credentials" means username `standard_user` with password `secret_sauce`.

## 1. Positive Scenarios

### 1.1 should login successfully with valid credentials

**Smoke**

1. Check the login page.
   - The page title is `Swag Labs`.
2. Log in with valid credentials.
   - The inventory page (`/inventory.html`) opens with the heading `Products`.

### 1.2 should display login logo on the login page

1. Look at the top of the login page.
   - The logo is visible and reads `Swag Labs`.

### 1.3 should show login form elements correctly

1. Look at the login form.
   - The username and password fields are visible.
   - The button is visible and reads `Login`.

### 1.4 should allow logout after successful login

1. Log in with valid credentials.
   - The inventory page opens.
2. Open the burger menu and log out.
   - The login page returns and the login button is visible.

## 2. Negative Scenarios - Invalid Credentials

For each scenario in this section:

1. Enter the credentials and click **Login**.
   - The error contains `Username and password do not match any user in this service`.
   - Both input fields are shown in their error state.

### 2.1 should show error for wrong username, correct password

Use `invalid_user` / `secret_sauce`.

### 2.2 should show error for correct username, wrong password

Use `standard_user` / `wrong_password`.

### 2.3 should show error for both wrong

Use `bad_user` / `bad_pass`.

## 3. Negative Scenarios - Empty Fields

For each scenario in this section, submit the form as described and check the error.

### 3.1 should show validation error for empty username

1. Leave the username empty, enter `secret_sauce`, and click **Login**.
   - The error contains `Username is required`.

### 3.2 should show validation error for empty password

1. Enter `standard_user`, leave the password empty, and click **Login**.
   - The error contains `Password is required`.

### 3.3 should show validation error for both fields empty

1. Leave both fields empty and click **Login**.
   - The error contains `Username is required`.

## 4. Edge Cases

### 4.1 should not login with locked out user

1. Log in as `locked_out_user` / `secret_sauce`.
   - The error contains `Sorry, this user has been locked out`.
   - The user stays on the login page.

### 4.2 should dismiss error message when X button is clicked

1. Log in as `bad_user` / `bad_pass`.
   - An error is shown.
2. Click the **X** on the error.
   - The error disappears.

### 4.3 should not be accessible after logout (session invalidation)

1. Log in with valid credentials, then log out.
   - The login page returns.
2. Open `/inventory.html` directly.
   - The user is sent back to the login page.

### 4.4 should handle whitespace-only credentials

1. Enter three spaces in both fields and click **Login**.
   - An error is shown.

### 4.5 should handle SQL injection attempt gracefully

1. Enter `' OR '1'='1` in both fields and click **Login**.
   - An error is shown and the user stays on the login page.

### 4.6 should handle very long input strings

1. Enter 500 characters in both fields and click **Login**.
   - An error is shown and the user stays on the login page.
