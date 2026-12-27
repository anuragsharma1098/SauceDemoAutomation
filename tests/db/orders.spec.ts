import * as allure from 'allure-js-commons';
import { expect, test } from '../../fixtures/db.fixture';
import {
  INITIAL_STOCK,
  SEED_PRODUCTS,
  SEED_USERNAME,
  UNKNOWN_USER_ID,
} from '../../testdata/db.data';
import { ProductRow, ShopDatabase } from '../../utils/db.helper';

const [FIRST, SECOND] = SEED_PRODUCTS;

function getSeededRows(db: ShopDatabase): {
  userId: number;
  first: ProductRow;
  second: ProductRow;
} {
  const userId = db.getUserId(SEED_USERNAME);
  const first = db.getProduct(FIRST.name);
  const second = db.getProduct(SECOND.name);
  if (!userId || !first || !second) throw new Error('Seed data is missing');
  return { userId, first, second };
}

test.describe('Orders tables', () => {
  test(
    'should save an order, total it and reduce stock',
    { tag: ['@smoke', '@regression', '@db'] },
    async ({ shopDb }) => {
      const { userId, first, second } = getSeededRows(shopDb);

      const orderId = await allure.step('Place an order for two products', async () =>
        shopDb.placeOrder(userId, [
          { productId: first.id, quantity: 2 },
          { productId: second.id, quantity: 1 },
        ])
      );

      await allure.step('Verify order lines, total and stock', async () => {
        expect(shopDb.count('order_items')).toBe(2);
        expect(shopDb.getOrderTotalCents(orderId)).toBe(FIRST.priceCents * 2 + SECOND.priceCents);
        expect(shopDb.getProduct(FIRST.name)?.stock).toBe(INITIAL_STOCK - 2);
        expect(shopDb.getProduct(SECOND.name)?.stock).toBe(INITIAL_STOCK - 1);
      });
    }
  );

  test(
    'should roll back the whole order when one product is out of stock',
    { tag: ['@regression', '@db'] },
    async ({ shopDb }) => {
      const { userId, first, second } = getSeededRows(shopDb);

      await allure.step('Verify the oversized order fails', async () => {
        expect(() =>
          shopDb.placeOrder(userId, [
            { productId: first.id, quantity: 1 },
            { productId: second.id, quantity: INITIAL_STOCK + 1 },
          ])
        ).toThrow('CHECK constraint failed: stock >= 0');
      });

      await allure.step('Verify no partial data remains', async () => {
        expect(shopDb.count('orders')).toBe(0);
        expect(shopDb.count('order_items')).toBe(0);
        expect(shopDb.getProduct(FIRST.name)?.stock).toBe(INITIAL_STOCK);
      });
    }
  );

  test(
    'should reject an order for an unknown user',
    { tag: ['@regression', '@db'] },
    async ({ shopDb }) => {
      await allure.step('Verify the foreign key blocks the order', async () => {
        const { first } = getSeededRows(shopDb);
        expect(() =>
          shopDb.placeOrder(UNKNOWN_USER_ID, [{ productId: first.id, quantity: 1 }])
        ).toThrow('FOREIGN KEY constraint failed');
        expect(shopDb.count('orders')).toBe(0);
      });
    }
  );

  test(
    'should delete order lines together with their order',
    { tag: ['@regression', '@db'] },
    async ({ shopDb }) => {
      const { userId, first } = getSeededRows(shopDb);

      await allure.step('Place and delete an order', async () => {
        const orderId = shopDb.placeOrder(userId, [{ productId: first.id, quantity: 1 }]);
        expect(shopDb.count('order_items')).toBe(1);
        shopDb.deleteOrder(orderId);
      });

      await allure.step('Verify no order lines are left', async () => {
        expect(shopDb.count('order_items')).toBe(0);
      });
    }
  );
});
