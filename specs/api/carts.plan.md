# Carts API Test Plan

- **Automated in:** `tests/api/carts.spec.ts`
- **Feature tag:** `@api`
- **Test data:** `testdata/api.data.ts`
- **Target:** `https://dummyjson.com`, a public practice API used because SauceDemo has none

**Starting state:** no login needed. The API returns the new cart but does not store it, so reading a created cart back cannot be tested.

## 1. Carts API

### 1.1 should create a cart with correct quantities and total

**Smoke**

1. Send `POST /carts/add` for user 1 with two of product 1 and one of product 2.
   - The status is `201` and the body matches the cart schema.
   - The user, products and quantities match the request.
2. Look up the price of each product with `GET /products/{id}`.
   - The cart total equals the sum of price × quantity.

### 1.2 should reject a cart without a user

1. Send `POST /carts/add` with the same products but no user id.
   - The status is `400` and the message is `User id is required`.
