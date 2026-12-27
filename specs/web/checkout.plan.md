# Checkout Test Plan

- **Automated in:** `tests/web/checkout.spec.ts`
- **Seed:** `tests/web/seed.spec.ts`
- **Feature tag:** `@checkout`
- **Test data:** `testdata/checkout.data.ts`, `testdata/products.data.ts`

**Starting state** (unless noted): logged in as `standard_user`, with Sauce Labs Backpack in the cart and checkout started, on the customer information page (`/checkout-step-one.html`).

## 1. Checkout Functionality

### 1.1 should complete checkout flow with valid customer information

**Smoke**

1. Enter `John`, `Doe` and `12345`, then continue.
   - The page `/checkout-step-two.html` opens with the heading `Checkout: Overview`.
2. Finish the checkout.
   - The page `/checkout-complete.html` opens and shows `Thank you for your order!`.

### 1.2 should prevent checkout when required customer details are missing

1. Continue without entering any details.
   - An error is shown.
   - The user stays on the page headed `Checkout: Your Information`.

### 1.3 should show an error when only the first name is missing

1. Leave the first name empty, enter `Doe` and `12345`, then continue.
   - The error is `Error: First Name is required` and the user stays on the information page.

### 1.4 should show an error when only the last name is missing

1. Enter `John`, leave the last name empty, enter `12345`, then continue.
   - The error is `Error: Last Name is required` and the user stays on the information page.

### 1.5 should show an error when only the postal code is missing

1. Enter `John` and `Doe`, leave the postal code empty, then continue.
   - The error is `Error: Postal Code is required` and the user stays on the information page.

### 1.6 should show correct item total, tax and total on the overview page

Start with Sauce Labs Backpack, Sauce Labs Bike Light and Sauce Labs Bolt T-Shirt in the cart.

1. Enter `John`, `Doe` and `12345`, then continue.
   - The overview shows an item total of `$55.97`, tax of `$4.48` (8%) and a total of `$60.45`.

### 1.7 should return to the cart when cancelling from the information page

1. Click **Cancel** on the information page.
   - The cart opens with Sauce Labs Backpack still in it.

### 1.8 should return to the inventory when cancelling from the overview page

1. Enter `John`, `Doe` and `12345`, then continue.
   - The overview page opens.
2. Click **Cancel**.
   - The inventory page opens and the cart badge still shows `1`.
