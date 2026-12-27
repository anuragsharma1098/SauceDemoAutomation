import { VALID_CREDENTIALS } from './login.data';
import { PRODUCTS } from './products.data';

/** Schema and seed data for the in-memory SQLite shop database used by the DB suite. */

export const SHOP_SCHEMA = `
  CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    username TEXT NOT NULL UNIQUE
  );
  CREATE TABLE products (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL UNIQUE,
    price_cents INTEGER NOT NULL CHECK (price_cents > 0),
    stock INTEGER NOT NULL CHECK (stock >= 0)
  );
  CREATE TABLE orders (
    id INTEGER PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id)
  );
  CREATE TABLE order_items (
    order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id INTEGER NOT NULL REFERENCES products(id),
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    PRIMARY KEY (order_id, product_id)
  );
`;

export const INITIAL_STOCK = 5;
export const SEED_USERNAME = VALID_CREDENTIALS.username;

/** Same catalogue as the web tests, with prices in cents to avoid rounding errors. */
export const SEED_PRODUCTS = Object.values(PRODUCTS).map(({ name, price }) => ({
  name,
  priceCents: Math.round(Number(price.replace('$', '')) * 100),
  stock: INITIAL_STOCK,
}));

export const INVALID_PRODUCT_CASES = [
  {
    description: 'zero price',
    product: { name: 'Free Item', priceCents: 0, stock: 1 },
    expectedError: 'CHECK constraint failed: price_cents > 0',
  },
  {
    description: 'negative stock',
    product: { name: 'Oversold Item', priceCents: 100, stock: -1 },
    expectedError: 'CHECK constraint failed: stock >= 0',
  },
  {
    description: 'duplicate name',
    product: { name: PRODUCTS.backpack.name, priceCents: 100, stock: 1 },
    expectedError: 'UNIQUE constraint failed: products.name',
  },
];

export const UNKNOWN_USER_ID = 999;
export const INJECTION_NAME = "x'; DROP TABLE products; --";
