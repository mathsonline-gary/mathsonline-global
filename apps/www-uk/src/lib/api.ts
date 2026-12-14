import { createApiClient } from "@workspace/api-client";
import { API_URL } from "astro:env/server";

/**
 * One client per request. Never hoist this to a module-level constant: on the server that would
 * share a request's credentials with the next request.
 */
export function api() {
  return createApiClient({ baseUrl: API_URL });
}
