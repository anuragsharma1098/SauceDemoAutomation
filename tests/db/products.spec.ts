import * as allure from 'allure-js-commons';
import { expect, test } from '../../fixtures/db.fixture';
import { INJECTION_NAME, INVALID_PRODUCT_CASES, SEED_PRODUCTS } from '../../testdata/db.data';

test.describe('Products table', () => {
  test(
    'should store every seeded product with its price and stock',
    { tag: ['@smoke', '@regression', '@db'] },
    async ({ shopDb }) => {
      await allure.step('Verify each stored product', async () => {
        expect(shopDb.count('products')).toBe(SEED_PRODUCTS.length);
        for (const product of SEED_PRODUCTS) {
          expect(shopDb.getProduct(product.name)).toMatchObject(product);
        }
      });
    }
  );

  for (const { description, product, expectedError } of INVALID_PRODUCT_CASES) {
    test(
      `should reject a product with ${description}`,
      { tag: ['@regression', '@db'] },
      async ({ shopDb }) => {
        await allure.step('Verify the insert fails and nothing is stored', async () => {
          expect(() => shopDb.addProduct(product)).toThrow(expectedError);
          expect(shopDb.count('products')).toBe(SEED_PRODUCTS.length);
        });
      }
    );
  }

  test(
    'should treat SQL in a product name as plain text',
    { tag: ['@regression', '@db'] },
    async ({ shopDb }) => {
      await allure.step('Insert a product with SQL in its name', async () => {
        shopDb.addProduct({ name: INJECTION_NAME, priceCents: 100, stock: 1 });
      });

      await allure.step('Verify the name is stored and the table is intact', async () => {
        expect(shopDb.getProduct(INJECTION_NAME)?.name).toBe(INJECTION_NAME);
        expect(shopDb.count('products')).toBe(SEED_PRODUCTS.length + 1);
      });
    }
  );
});
