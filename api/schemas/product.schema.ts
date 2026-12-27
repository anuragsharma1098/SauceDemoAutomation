import { Schema } from './schema';

export interface ProductResponse {
  id: number;
  title: string;
  price: number;
  stock: number;
  category: string;
}

export interface ProductListResponse {
  products: ProductResponse[];
  total: number;
  skip: number;
  limit: number;
}

export const PRODUCT_SCHEMA: Schema = {
  id: 'number',
  title: 'string',
  price: 'number',
  stock: 'number',
  category: 'string',
};

export const PRODUCT_LIST_SCHEMA: Schema = {
  products: 'array',
  total: 'number',
  skip: 'number',
  limit: 'number',
};
