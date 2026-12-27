import { Schema } from './schema';

export interface LoginResponse {
  id: number;
  username: string;
  email: string;
  accessToken: string;
  refreshToken: string;
}

export interface UserResponse {
  id: number;
  username: string;
  email: string;
}

export const LOGIN_SCHEMA: Schema = {
  id: 'number',
  username: 'string',
  email: 'string',
  accessToken: 'string',
  refreshToken: 'string',
};
