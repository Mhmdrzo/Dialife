"use client";

import { useCallback, useEffect, useState } from "react";

import { apiGet, getApiErrorMessage } from "@/lib/api";

export interface ApiQueryResult<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
  reload: () => void;
}

/**
 * Fetch an unauthenticated API resource on the client, with abort handling and
 * an explicit reload trigger for retry buttons.
 */
export function useApiQuery<T>(path: string): ApiQueryResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const reload = useCallback(() => {
    setReloadKey((key) => key + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setIsLoading(true);
      setError(null);

      try {
        const result = await apiGet<T>(path, { signal: controller.signal });
        setData(result);
      } catch (requestError) {
        if (controller.signal.aborted) {
          return;
        }

        setError(getApiErrorMessage(requestError));
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void load();

    return () => controller.abort();
  }, [path, reloadKey]);

  return { data, isLoading, error, reload };
}
