"use client";

import { useCallback, useState } from "react";

import { getApiErrorMessage } from "@/lib/api";

export interface AsyncActionState {
  isLoading: boolean;
  error: string | null;
  notice: string | null;
  setError: (message: string | null) => void;
  setNotice: (message: string | null) => void;
  clearFeedback: () => void;
  run: (action: () => Promise<void>) => Promise<void>;
}

/**
 * Small state machine for form submissions: tracks loading, an error message
 * and a success notice, and normalizes thrown API errors.
 */
export function useAsyncAction(): AsyncActionState {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const clearFeedback = useCallback(() => {
    setError(null);
    setNotice(null);
  }, []);

  const run = useCallback(
    async (action: () => Promise<void>) => {
      setIsLoading(true);
      clearFeedback();

      try {
        await action();
      } catch (requestError) {
        setError(getApiErrorMessage(requestError));
      } finally {
        setIsLoading(false);
      }
    },
    [clearFeedback],
  );

  return {
    isLoading,
    error,
    notice,
    setError,
    setNotice,
    clearFeedback,
    run,
  };
}
