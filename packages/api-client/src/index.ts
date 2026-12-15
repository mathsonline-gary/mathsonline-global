import createClient, { type Client, type Middleware } from "openapi-fetch";

import type { paths } from "@workspace/openapi-v2/types";
import { ApiError } from "./errors";

export { ApiError } from "./errors";
export type { paths, components } from "@workspace/openapi-v2/types";

export type ApiClient = Client<paths>;

export interface ApiClientConfig {
  /**
   * Root of the API, including the `/api/v2` prefix — the description's `servers[].url`.
   */
  baseUrl: string;
  /**
   * Returning `undefined` sends the request unauthenticated.
   */
  token?: () => string | undefined | Promise<string | undefined>;
  /** Extra headers on every request. Anything set here loses to `token`. */
  headers?: Record<string, string>;
  fetch?: typeof globalThis.fetch;
}

export function createApiClient(config: ApiClientConfig): ApiClient {
  const client = createClient<paths>({
    baseUrl: config.baseUrl,
    fetch: config.fetch,
    headers: { Accept: "application/json", ...config.headers },
  });

  if (config.token) client.use(bearerAuth(config.token));

  return client;
}

function bearerAuth(token: NonNullable<ApiClientConfig["token"]>): Middleware {
  return {
    async onRequest({ request }) {
      const value = await token();
      if (value) request.headers.set("Authorization", `Bearer ${value}`);

      return request;
    },
  };
}

export function unwrap<T>(result: {
  data?: T;
  error?: unknown;
  response: Response;
}): T {
  if (result.error !== undefined) {
    throw ApiError.from(result.response, result.error);
  }

  if (result.data === undefined) {
    throw new ApiError(`HTTP ${result.response.status} carried no body.`, {
      status: result.response.status,
    });
  }

  return result.data;
}
