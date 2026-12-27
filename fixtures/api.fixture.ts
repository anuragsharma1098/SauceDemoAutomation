import { test as base } from '@playwright/test';
import { AuthEndpoint } from '../api/endpoints/AuthEndpoint';
import { CartsEndpoint } from '../api/endpoints/CartsEndpoint';
import { ProductsEndpoint } from '../api/endpoints/ProductsEndpoint';

interface ApiFixtures {
  authApi: AuthEndpoint;
  cartsApi: CartsEndpoint;
  productsApi: ProductsEndpoint;
}

/** Provides ready-to-use API clients. The base URL comes from the `api` project config. */
export const test = base.extend<ApiFixtures>({
  authApi: async ({ request }, use) => use(new AuthEndpoint(request)),
  cartsApi: async ({ request }, use) => use(new CartsEndpoint(request)),
  productsApi: async ({ request }, use) => use(new ProductsEndpoint(request)),
});

export { expect } from '@playwright/test';
