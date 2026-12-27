import { APIRequestContext, APIResponse } from '@playwright/test';

export interface ApiResult<T> {
  status: number;
  body: T;
}

export interface ErrorResponse {
  message: string;
}

/**
 * Shared base for API clients. Like page objects, endpoint classes return data
 * and never assert; assertions belong in the spec files.
 */
export abstract class BaseEndpoint {
  constructor(protected readonly request: APIRequestContext) {}

  /** The caller picks T: the success body by default, ErrorResponse for negative tests. */
  protected async toResult<T>(response: APIResponse): Promise<ApiResult<T>> {
    return { status: response.status(), body: (await response.json()) as T };
  }
}
