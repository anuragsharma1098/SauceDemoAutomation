import { ApiResult, BaseEndpoint } from './BaseEndpoint';
import { ProductListResponse, ProductResponse } from '../schemas/product.schema';

export class ProductsEndpoint extends BaseEndpoint {
  async list(limit: number, skip = 0): Promise<ApiResult<ProductListResponse>> {
    return this.toResult(await this.request.get('/products', { params: { limit, skip } }));
  }

  async getById<T = ProductResponse>(id: number): Promise<ApiResult<T>> {
    return this.toResult<T>(await this.request.get(`/products/${id}`));
  }

  async listByCategory(category: string): Promise<ApiResult<ProductListResponse>> {
    return this.toResult(
      await this.request.get(`/products/category/${encodeURIComponent(category)}`)
    );
  }
}
