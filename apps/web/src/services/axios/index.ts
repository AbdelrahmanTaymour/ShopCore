import { axiosInstance } from "./configs/axiosInstance";
import "./interceptors/authInterceptor"; // registers the auth header interceptor as a side effect
import "./interceptors/errorInterceptor"; // normalizes every error into `error.normalized` as a side effect

export { axiosInstance };
export { normalizeApiError } from "./interceptors/errorInterceptor";
export type { NormalizedApiError } from "./interceptors/errorInterceptor";
