# Specs

Test plans in plain language, one per test file. The folders mirror `tests/`.

| Plan                                  | Automated in                 | Scenarios |
| ------------------------------------- | ---------------------------- | --------- |
| [Login](web/login.plan.md)            | `tests/web/login.spec.ts`    | 16        |
| [Cart](web/cart.plan.md)              | `tests/web/cart.spec.ts`     | 13        |
| [Checkout](web/checkout.plan.md)      | `tests/web/checkout.spec.ts` | 8         |
| [Auth API](api/auth.plan.md)          | `tests/api/auth.spec.ts`     | 5         |
| [Products API](api/products.plan.md)  | `tests/api/products.spec.ts` | 4         |
| [Carts API](api/carts.plan.md)        | `tests/api/carts.spec.ts`    | 2         |
| [Products table](db/products.plan.md) | `tests/db/products.spec.ts`  | 5         |
| [Orders tables](db/orders.plan.md)    | `tests/db/orders.spec.ts`    | 4         |

`tests/web/seed.spec.ts` has no plan: it only opens the login page, as a starting point for the Playwright test agents.

## Conventions

- Each numbered scenario heading is the exact title of its automated test. Rename both together.
- Every scenario starts from a fresh state and can run in any order.
- Every scenario is tagged `@regression` plus its feature tag. Scenarios marked **Smoke** also have `@smoke`.
- Input values come from `testdata/`. If a value changes there, update the plan too.
