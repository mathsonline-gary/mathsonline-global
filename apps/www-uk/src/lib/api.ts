import { createApiClient } from "@workspace/api-client";
import { API_URL } from "astro:env/client";

export function api() {
  return createApiClient({ baseUrl: API_URL });
}
