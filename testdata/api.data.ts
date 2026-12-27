import { ENV } from '../config/env.config';

/** Test data for the API suite, which targets the public DummyJSON practice API. */

export const API_USER = ENV.api.user;

export const INVALID_API_LOGIN_CASES = [
  {
    description: 'wrong password',
    username: API_USER.username,
    password: 'wrong_password',
    expectedError: 'Invalid credentials',
  },
  {
    description: 'unknown username',
    username: 'no_such_user',
    password: API_USER.password,
    expectedError: 'Invalid credentials',
  },
  {
    description: 'empty credentials',
    username: '',
    password: '',
    expectedError: 'Username and password required',
  },
];

export const MISSING_TOKEN_ERROR = 'Access Token is required';

export const PRODUCT_CATEGORY = 'smartphones';

export const UNKNOWN_PRODUCT = {
  id: 999999,
  expectedError: "Product with id '999999' not found",
};

export const NEW_CART = {
  userId: 1,
  products: [
    { id: 1, quantity: 2 },
    { id: 2, quantity: 1 },
  ],
};

export const MISSING_USER_ERROR = 'User id is required';
