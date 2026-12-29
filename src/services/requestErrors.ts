import { AsyncLocalStorage } from "async_hooks";
import axios, { AxiosError } from "axios";

// Providers catch their own request errors and return [] so that one broken
// site never breaks a search. That also hid why a provider returned nothing.
// This records the axios errors raised while a provider runs, so the health
// check can tell "the site answered with no results" apart from "the request
// failed" (DNS, timeout, HTTP 403 and so on).

type ErrorStore = { errors: string[] };

const storage = new AsyncLocalStorage<ErrorStore>();

const describeError = (error: unknown): string => {
    const err = error as AxiosError;
    let host = "";
    try {
        host = err.config?.url ? new URL(err.config.url).host : "";
    } catch {
        host = "";
    }
    const where = host ? ` from ${host}` : "";
    if (err.response) {
        return `HTTP ${err.response.status}${where}`;
    }
    if (err.code) {
        return `${err.code}${where}`;
    }
    return `${err.message || "Request failed"}${where}`;
};

axios.interceptors.response.use(
    (response) => response,
    (error) => {
        const store = storage.getStore();
        if (store) {
            store.errors.push(describeError(error));
        }
        return Promise.reject(error);
    }
);

export const withRequestErrors = async <T>(
    fn: () => Promise<T>
): Promise<{ result: T; errors: string[] }> => {
    const store: ErrorStore = { errors: [] };
    const result = await storage.run(store, fn);
    return { result, errors: store.errors };
};
