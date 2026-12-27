import * as allure from 'allure-js-commons';
import { ErrorResponse } from '../../api/endpoints/BaseEndpoint';
import { PRODUCT_LIST_SCHEMA, PRODUCT_SCHEMA } from '../../api/schemas/product.schema';
import { getSchemaErrors } from '../../api/schemas/schema';
import { expect, test } from '../../fixtures/api.fixture';
import { PRODUCT_CATEGORY, UNKNOWN_PRODUCT } from '../../testdata/api.data';

test.describe('Products API', () => {
  test(
    'should list products that match the schema',
    { tag: ['@smoke', '@regression', '@api'] },
    async ({ productsApi }) => {
      const { status, body } = await allure.step('Request five products', () =>
        productsApi.list(5)
      );

      await allure.step('Verify status, size and schema', async () => {
        expect(status).toBe(200);
        expect(getSchemaErrors(body, PRODUCT_LIST_SCHEMA)).toEqual([]);
        expect(body.products).toHaveLength(5);
        for (const product of body.products) {
          expect(getSchemaErrors(product, PRODUCT_SCHEMA)).toEqual([]);
        }
      });
    }
  );

  test(
    'should return different products on consecutive pages',
    { tag: ['@regression', '@api'] },
    async ({ productsApi }) => {
      const ids = await allure.step('Request the first two pages', async () => {
        const first = await productsApi.list(5);
        const second = await productsApi.list(5, 5);
        return [...first.body.products, ...second.body.products].map(({ id }) => id);
      });

      await allure.step('Verify no product appears twice', async () => {
        expect(ids).toHaveLength(10);
        expect(new Set(ids).size).toBe(10);
      });
    }
  );

  test(
    'should return only products from the requested category',
    { tag: ['@regression', '@api'] },
    async ({ productsApi }) => {
      await allure.step(`Verify every product is in "${PRODUCT_CATEGORY}"`, async () => {
        const { status, body } = await productsApi.listByCategory(PRODUCT_CATEGORY);
        const categories = new Set(body.products.map(({ category }) => category));
        expect(status).toBe(200);
        expect([...categories]).toEqual([PRODUCT_CATEGORY]);
      });
    }
  );

  test(
    'should return 404 for an unknown product',
    { tag: ['@regression', '@api'] },
    async ({ productsApi }) => {
      await allure.step('Verify the product is not found', async () => {
        const { status, body } = await productsApi.getById<ErrorResponse>(UNKNOWN_PRODUCT.id);
        expect(status).toBe(404);
        expect(body.message).toBe(UNKNOWN_PRODUCT.expectedError);
      });
    }
  );
});
