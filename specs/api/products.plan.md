# Products API Test Plan

- **Automated in:** `tests/api/products.spec.ts`
- **Feature tag:** `@api`
- **Test data:** `testdata/api.data.ts`
- **Target:** `https://dummyjson.com`, a public practice API used because SauceDemo has none

**Starting state:** no login needed.

## 1. Products API

### 1.1 should list products that match the schema

**Smoke**

1. Send `GET /products` with a limit of 5.
   - The status is `200` and exactly five products are returned.
   - The list and every product match their schemas.

### 1.2 should return different products on consecutive pages

1. Request the first five products, then the next five.
   - Ten products are returned in total, with no repeated ids.

### 1.3 should return only products from the requested category

1. Send `GET /products/category/smartphones`.
   - The status is `200`.
   - At least one product is returned, and all are in `smartphones`.

### 1.4 should return 404 for an unknown product

1. Send `GET /products/999999`.
   - The status is `404` and the message is `Product with id '999999' not found`.
