import { test as base } from '@playwright/test';
import { SEED_PRODUCTS, SEED_USERNAME, SHOP_SCHEMA } from '../testdata/db.data';
import { ShopDatabase } from '../utils/db.helper';

/** Gives every test its own freshly seeded database and closes it afterwards. */
export const test = base.extend<{ shopDb: ShopDatabase }>({
  // Playwright requires a destructured first argument even when no fixture is used.
  // eslint-disable-next-line no-empty-pattern
  shopDb: async ({}, use) => {
    const db = new ShopDatabase(SHOP_SCHEMA);
    db.addUser(SEED_USERNAME);
    SEED_PRODUCTS.forEach((product) => db.addProduct(product));
    await use(db);
    db.close();
  },
});

export { expect } from '@playwright/test';
