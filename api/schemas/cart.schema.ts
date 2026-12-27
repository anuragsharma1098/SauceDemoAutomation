import { Schema } from './schema';

export interface CartItem {
  id: number;
  quantity: number;
}

export interface CartProductResponse extends CartItem {
  title: string;
  price: number;
  total: number;
}

export interface CartResponse {
  id: number;
  userId: number;
  products: CartProductResponse[];
  total: number;
  totalProducts: number;
  totalQuantity: number;
}

export const CART_SCHEMA: Schema = {
  id: 'number',
  userId: 'number',
  products: 'array',
  total: 'number',
  totalProducts: 'number',
  totalQuantity: 'number',
};
