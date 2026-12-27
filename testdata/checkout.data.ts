/** Test data for the checkout flow. */

export const VALID_CUSTOMER = {
  firstName: 'John',
  lastName: 'Doe',
  postalCode: '12345',
};

/** Each case leaves exactly one required field empty. */
export const MISSING_FIELD_CASES = [
  {
    description: 'first name',
    customer: { ...VALID_CUSTOMER, firstName: '' },
    expectedError: 'Error: First Name is required',
  },
  {
    description: 'last name',
    customer: { ...VALID_CUSTOMER, lastName: '' },
    expectedError: 'Error: Last Name is required',
  },
  {
    description: 'postal code',
    customer: { ...VALID_CUSTOMER, postalCode: '' },
    expectedError: 'Error: Postal Code is required',
  },
];

/** Expected overview amounts for an order of MULTI_PRODUCTS, with 8% tax. */
export const MULTI_PRODUCTS_TOTALS = {
  itemTotal: 'Item total: $55.97',
  tax: 'Tax: $4.48',
  total: 'Total: $60.45',
};
