import { ApiResult, BaseEndpoint } from './BaseEndpoint';
import { LoginResponse, UserResponse } from '../schemas/auth.schema';

export class AuthEndpoint extends BaseEndpoint {
  async login<T = LoginResponse>(username: string, password: string): Promise<ApiResult<T>> {
    return this.toResult<T>(
      await this.request.post('/auth/login', { data: { username, password } })
    );
  }

  async getCurrentUser<T = UserResponse>(accessToken?: string): Promise<ApiResult<T>> {
    const headers: Record<string, string> = accessToken
      ? { Authorization: `Bearer ${accessToken}` }
      : {};
    return this.toResult<T>(await this.request.get('/auth/me', { headers }));
  }
}
