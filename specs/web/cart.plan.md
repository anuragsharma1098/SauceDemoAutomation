# Cart Test Plan

- **Automated in:** `tests/web/cart.spec.ts`
- **Seed:** `tests/web/seed.spec.ts`
- **Feature tag:** `@cart`
- **Test data:** `testdata/products.data.ts`

**Starting state:** logged in as `standard_user`, on the inventory page, with an empty cart.

- "One product" is Sauce Labs Backpack ($29.99).
- "Three products" are Sauce Labs Backpack, Sauce Labs Bike Light and Sauce Labs Bolt T-Shirt.

## 1. Add to Cart

### 1.1 should add a single product to cart and update badge count

**Smoke**

1. Look at the cart icon.
   - No badge is shown.
2. Add one product.
   - The badge shows `1`.

### 1.2 should add multiple products and reflect correct badge count

1. Add three products.
   - The badge shows `3`.

### 1.3 should change Add to Cart button to Remove after adding product

1. Add one product.
   - Its button now reads `Remove`.

## 2. Cart Page Validation

### 2.1 should display correct product name in cart

**Smoke**

1. Add one product and open the cart.
   - The cart page (`/cart.html`) opens and lists `Sauce Labs Backpack`.

### 2.2 should display correct product price in cart

1. Add one product and open the cart.
   - The price shown is `$29.99`.

### 2.3 should display all added products in cart

1. Add three products and open the cart.
   - The cart has exactly three items, and all three names are listed.

### 2.4 should preserve cart contents when continuing shopping and returning to cart

1. Add three products.
   - The badge shows `3`.
2. Open the cart, then click **Continue Shopping**.
   - The inventory page opens.
3. Open the cart again.
   - The same three products are listed and the badge still shows `3`.

### 2.5 should show empty cart page when no items added

1. Open the cart without adding anything.
   - The cart has no items.

## 3. Remove from Cart

### 3.1 should remove product from cart page and update item count

**Smoke**

1. Add one product and open the cart.
   - The product is the only item.
2. Remove it.
   - The cart has no items.

### 3.2 should update cart badge after removing product

1. Add Sauce Labs Backpack and Sauce Labs Bike Light.
   - The badge shows `2`.
2. Open the cart and remove Sauce Labs Backpack.
   - The badge shows `1` and one item remains.

### 3.3 should remove product from inventory page directly

1. Add one product.
   - The badge shows `1`.
2. Click **Remove** for it on the inventory page.
   - The badge disappears and the button reads `Add to cart` again.

### 3.4 should remove all items from cart and badge disappears

1. Add three products and open the cart.
   - The cart has three items.
2. Remove each one.
   - The cart has no items and the badge is gone.

### 3.5 should continue shopping from cart page back to inventory

1. Add one product and open the cart.
2. Click **Continue Shopping**.
   - The inventory page opens.
