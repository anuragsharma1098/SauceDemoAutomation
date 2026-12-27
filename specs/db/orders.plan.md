# Orders Tables Test Plan

- **Automated in:** `tests/db/orders.spec.ts`
- **Feature tag:** `@db`
- **Test data:** `testdata/db.data.ts`
- **Target:** a sample in-memory SQLite shop database, used because SauceDemo has none

**Starting state:** a new database with one user, five products with a stock of 5 each, and no orders.

- "First product" is Sauce Labs Backpack ($29.99).
- "Second product" is Sauce Labs Bike Light ($9.99).

## 1. Orders tables

### 1.1 should save an order, total it and reduce stock

**Smoke**

1. Order two of the first product and one of the second.
   - The order has two lines and totals $69.97.
   - Stock drops to 3 for the first product and 4 for the second.

### 1.2 should roll back the whole order when one product is out of stock

1. Order one of the first product and six of the second.
   - The order fails on the stock check.
   - No order or order lines are saved, and the first product's stock is still 5.

### 1.3 should reject an order for an unknown user

1. Order one of the first product for user id 999.
   - The user reference check fails and no order is saved.

### 1.4 should delete order lines together with their order

1. Order one of the first product.
   - One order line exists.
2. Delete the order.
   - No order lines remain.
