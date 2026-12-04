import { AxiosError } from "axios";
import { axiosInstance } from "../configs/axiosInstance";

export type NormalizedApiError = {
  status: number | null;
  message: string;
  isRateLimited: boolean;
  isNetworkError: boolean;
  retryAfterSeconds: number | null;
};

export function normalizeApiError(error: unknown): NormalizedApiError {
  if (error instanceof AxiosError) {
    const status = error.response?.status ?? null;
    const isNetworkError = !error.response; // request never reached the server (down, CORS, offline)
    const isRateLimited = status === 429;

    let retryAfterSeconds: number | null = null;
    const retryAfterHeader = error.response?.headers?.["retry-after"];
    if (retryAfterHeader) {
      const parsed = Number(retryAfterHeader);
      retryAfterSeconds = Number.isFinite(parsed) ? parsed : null;
    }

    const serverMessage = (
      error.response?.data as { message?: string } | undefined
    )?.message;

    const message = isNetworkError
      ? "Can't reach the server right now. Check your connection and try again."
      : isRateLimited
        ? "Too many requests — please wait a moment and try again."
        : status && status >= 500
          ? "Something went wrong on our end. Please try again shortly."
          : serverMessage || "Something went wrong. Please try again.";

    return {
      status,
      message,
      isRateLimited,
      isNetworkError,
      retryAfterSeconds,
    };
  }

  return {
    status: null,
    message: "An unexpected error occurred. Please try again.",
    isRateLimited: false,
    isNetworkError: false,
    retryAfterSeconds: null,
  };
}

axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    (error as AxiosError & { normalized: NormalizedApiError }).normalized =
      normalizeApiError(error);
    return Promise.reject(error);
  },
);
