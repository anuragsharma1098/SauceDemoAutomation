import { test, expect, Page } from '@playwright/test';
import * as allure from 'allure-js-commons';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';
import { VALID_CREDENTIALS } from '../../testdata/login.data';
import {
  MISSING_FIELD_CASES,
  MULTI_PRODUCTS_TOTALS,
  VALID_CUSTOMER,
} from '../../testdata/checkout.data';
import { MULTI_PRODUCTS, SINGLE_PRODUCT } from '../../testdata/products.data';

async function loginAndPrepareCart(
  page: Page,
  products = [SINGLE_PRODUCT]
): Promise<{
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
}> {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(VALID_CREDENTIALS.username, VALID_CREDENTIALS.password);
  await expect(page).toHaveURL(/.*inventory\.html/);

  const inventoryPage = new InventoryPage(page);
  for (const product of products) {
    await inventoryPage.addProductToCart(product.name);
  }
  await inventoryPage.goToCart();

  const cartPage = new CartPage(page);
  await expect(page).toHaveURL(/.*cart\.html/);
  await expect(cartPage.cartItems).toHaveCount(products.length);

  await cartPage.checkout();

  return {
    inventoryPage,
    cartPage,
    checkoutPage: new CheckoutPage(page),
  };
}

test.describe('Checkout Functionality', () => {
  test(
    'should complete checkout flow with valid customer information',
    { tag: ['@smoke', '@regression', '@checkout'] },
    async ({ page }) => {
      const { checkoutPage } = await loginAndPrepareCart(page);

      await allure.step('Fill checkout information', async () => {
        await checkoutPage.fillCustomerInfo(
          VALID_CUSTOMER.firstName,
          VALID_CUSTOMER.lastName,
          VALID_CUSTOMER.postalCode
        );
        await checkoutPage.continueCheckout();
      });

      await allure.step('Verify checkout overview page is displayed', async () => {
        await expect(page).toHaveURL(/.*checkout-step-two\.html/);
        await expect(checkoutPage.pageTitle).toHaveText('Checkout: Overview');
      });

      await allure.step('Finish checkout and verify order completion', async () => {
        await checkoutPage.finishCheckout();
        await expect(page).toHaveURL(/.*checkout-complete\.html/);
        await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
      });
    }
  );

  test(
    'should prevent checkout when required customer details are missing',
    { tag: ['@regression', '@checkout'] },
    async ({ page }) => {
      const { checkoutPage } = await loginAndPrepareCart(page);

      await allure.step(
        'Attempt to continue checkout without entering required fields',
        async () => {
          await checkoutPage.continueCheckout();
        }
      );

      await allure.step(
        'Verify validation error is displayed and user remains on step one',
        async () => {
          await expect(checkoutPage.errorMessage).toBeVisible();
          await expect(page).toHaveURL(/.*checkout-step-one\.html/);
          await expect(checkoutPage.pageTitle).toHaveText('Checkout: Your Information');
        }
      );
    }
  );

  for (const { description, customer, expectedError } of MISSING_FIELD_CASES) {
    test(
      `should show an error when only the ${description} is missing`,
      { tag: ['@regression', '@checkout'] },
      async ({ page }) => {
        const { checkoutPage } = await loginAndPrepareCart(page);

        await allure.step(`Continue without a ${description}`, async () => {
          await checkoutPage.fillCustomerInfo(
            customer.firstName,
            customer.lastName,
            customer.postalCode
          );
          await checkoutPage.continueCheckout();
        });

        await allure.step('Verify the specific error and that the user stays put', async () => {
          await expect(checkoutPage.errorMessage).toHaveText(expectedError);
          await expect(page).toHaveURL(/.*checkout-step-one\.html/);
        });
      }
    );
  }

  test(
    'should show correct item total, tax and total on the overview page',
    { tag: ['@regression', '@checkout'] },
    async ({ page }) => {
      const { checkoutPage } = await loginAndPrepareCart(page, MULTI_PRODUCTS);

      await allure.step('Continue to the overview page', async () => {
        await checkoutPage.fillCustomerInfo(
          VALID_CUSTOMER.firstName,
          VALID_CUSTOMER.lastName,
          VALID_CUSTOMER.postalCode
        );
        await checkoutPage.continueCheckout();
        await expect(page).toHaveURL(/.*checkout-step-two\.html/);
      });

      await allure.step('Verify the amounts', async () => {
        await expect(checkoutPage.itemTotalLabel).toHaveText(MULTI_PRODUCTS_TOTALS.itemTotal);
        await expect(checkoutPage.taxLabel).toHaveText(MULTI_PRODUCTS_TOTALS.tax);
        await expect(checkoutPage.totalLabel).toHaveText(MULTI_PRODUCTS_TOTALS.total);
      });
    }
  );

  test(
    'should return to the cart when cancelling from the information page',
    { tag: ['@regression', '@checkout'] },
    async ({ page }) => {
      const { cartPage, checkoutPage } = await loginAndPrepareCart(page);

      await allure.step('Cancel from the information page', async () => {
        await expect(page).toHaveURL(/.*checkout-step-one\.html/);
        await checkoutPage.cancelCheckout();
      });

      await allure.step('Verify the cart opens with the product still in it', async () => {
        await expect(page).toHaveURL(/.*cart\.html/);
        await expect(cartPage.cartItems).toHaveCount(1);
        expect(await cartPage.isProductInCart(SINGLE_PRODUCT.name)).toBe(true);
      });
    }
  );

  test(
    'should return to the inventory when cancelling from the overview page',
    { tag: ['@regression', '@checkout'] },
    async ({ page }) => {
      const { inventoryPage, checkoutPage } = await loginAndPrepareCart(page);

      await allure.step('Continue to the overview page and cancel', async () => {
        await checkoutPage.fillCustomerInfo(
          VALID_CUSTOMER.firstName,
          VALID_CUSTOMER.lastName,
          VALID_CUSTOMER.postalCode
        );
        await checkoutPage.continueCheckout();
        await expect(page).toHaveURL(/.*checkout-step-two\.html/);
        await checkoutPage.cancelCheckout();
      });

      await allure.step('Verify the inventory opens and the cart is kept', async () => {
        await expect(page).toHaveURL(/.*inventory\.html/);
        await expect(inventoryPage.cartBadge).toHaveText('1');
      });
    }
  );
});
