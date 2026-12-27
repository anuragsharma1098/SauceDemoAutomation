import * as allure from 'allure-js-commons';
import { ErrorResponse } from '../../api/endpoints/BaseEndpoint';
import { LOGIN_SCHEMA } from '../../api/schemas/auth.schema';
import { getSchemaErrors } from '../../api/schemas/schema';
import { expect, test } from '../../fixtures/api.fixture';
import { API_USER, INVALID_API_LOGIN_CASES, MISSING_TOKEN_ERROR } from '../../testdata/api.data';

test.describe('Auth API', () => {
  test(
    'should log in and return the current user for the issued token',
    { tag: ['@smoke', '@regression', '@api'] },
    async ({ authApi }) => {
      const token = await allure.step('Log in with valid credentials', async () => {
        const { status, body } = await authApi.login(API_USER.username, API_USER.password);
        expect(status).toBe(200);
        expect(getSchemaErrors(body, LOGIN_SCHEMA)).toEqual([]);
        return body.accessToken;
      });

      await allure.step('Fetch the current user with the token', async () => {
        const { status, body } = await authApi.getCurrentUser(token);
        expect(status).toBe(200);
        expect(body.username).toBe(API_USER.username);
      });
    }
  );

  for (const { description, username, password, expectedError } of INVALID_API_LOGIN_CASES) {
    test(
      `should reject login with ${description}`,
      { tag: ['@regression', '@api'] },
      async ({ authApi }) => {
        await allure.step('Verify login is rejected with the expected error', async () => {
          const { status, body } = await authApi.login<ErrorResponse>(username, password);
          expect(status).toBe(400);
          expect(body.message).toBe(expectedError);
        });
      }
    );
  }

  test(
    'should reject a current-user request without a token',
    { tag: ['@regression', '@api'] },
    async ({ authApi }) => {
      await allure.step('Verify the request is unauthorized', async () => {
        const { status, body } = await authApi.getCurrentUser<ErrorResponse>();
        expect(status).toBe(401);
        expect(body.message).toBe(MISSING_TOKEN_ERROR);
      });
    }
  );
});
