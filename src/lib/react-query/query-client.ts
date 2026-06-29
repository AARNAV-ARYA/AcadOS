import { QueryClient } from "@tanstack/react-query";
import { CACHE_TIMES } from "@/config/constants";

/**
 * Creates and configures a new QueryClient instance.
 * Using a function ensures a fresh client is created per request
 * on the server (SSR), preventing cross-request state leakage.
 */
export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: CACHE_TIMES.STALE_TIME_DEFAULT,
        gcTime: CACHE_TIMES.CACHE_TIME_DEFAULT,
        refetchOnWindowFocus: false,
        retry: 1,
      },
    },
  });
}
