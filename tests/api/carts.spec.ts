import * as allure from 'allure-js-commons';
import { ErrorResponse } from '../../api/endpoints/BaseEndpoint';
import { CART_SCHEMA } from '../../api/schemas/cart.schema';
import { getSchemaErrors } from '../../api/schemas/schema';
import { expect, test } from '../../fixtures/api.fixture';
import { MISSING_USER_ERROR, NEW_CART } from '../../testdata/api.data';

test.describe('Carts API', () => {
  test(
    'should create a cart with correct quantities and total',
    { tag: ['@smoke', '@regression', '@api'] },
    async ({ cartsApi, productsApi }) => {
      const { status, body } = await allure.step('Create a cart', () => cartsApi.create(NEW_CART));

      await allure.step('Verify the cart contents', async () => {
        expect(status).toBe(201);
        expect(getSchemaErrors(body, CART_SCHEMA)).toEqual([]);
        expect(body.userId).toBe(NEW_CART.userId);
        expect(body.products.map(({ id, quantity }) => ({ id, quantity }))).toEqual(
          NEW_CART.products
        );
      });

      await allure.step('Verify the total against catalogue prices', async () => {
        let expectedTotal = 0;
        for (const { id, quantity } of NEW_CART.products) {
          const product = await productsApi.getById(id);
          expectedTotal += product.body.price * quantity;
        }
        expect(body.total).toBeCloseTo(expectedTotal, 2);
      });
    }
  );

  test(
    'should reject a cart without a user',
    { tag: ['@regression', '@api'] },
    async ({ cartsApi }) => {
      await allure.step('Verify the cart is rejected', async () => {
        const { status, body } = await cartsApi.create<ErrorResponse>({
          products: NEW_CART.products,
        });
        expect(status).toBe(400);
        expect(body.message).toBe(MISSING_USER_ERROR);
      });
    }
  );
});
