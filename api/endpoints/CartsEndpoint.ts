import { ApiResult, BaseEndpoint } from './BaseEndpoint';
import { CartItem, CartResponse } from '../schemas/cart.schema';

export class CartsEndpoint extends BaseEndpoint {
  /** The practice API simulates the write: it returns the new cart but does not store it. */
  async create<T = CartResponse>(payload: {
    userId?: number;
    products: CartItem[];
  }): Promise<ApiResult<T>> {
    return this.toResult<T>(await this.request.post('/carts/add', { data: payload }));
  }
}
