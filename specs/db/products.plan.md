# Products Table Test Plan

- **Automated in:** `tests/db/products.spec.ts`
- **Feature tag:** `@db`
- **Test data:** `testdata/db.data.ts`
- **Target:** a sample in-memory SQLite shop database, used because SauceDemo has none

**Starting state:** a new database with one user and the five products from `testdata/products.data.ts`, each with a stock of 5. Prices are stored in cents.

## 1. Products table

### 1.1 should store every seeded product with its price and stock

**Smoke**

1. Read each seeded product by name.
   - The table has exactly five products, each with the expected price and stock.

### 1.2 should reject a product with zero price

1. Insert a product with a price of 0.
   - The price check fails and the table still has five products.

### 1.3 should reject a product with negative stock

1. Insert a product with a stock of -1.
   - The stock check fails and the table still has five products.

### 1.4 should reject a product with duplicate name

1. Insert a second `Sauce Labs Backpack`.
   - The unique name rule fails and the table still has five products.

### 1.5 should treat SQL in a product name as plain text

1. Insert a product named `x'; DROP TABLE products; --`.
   - The name is stored exactly as written.
   - The table still exists and has six products.
