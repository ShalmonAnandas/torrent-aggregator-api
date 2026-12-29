import axios, { AxiosRequestConfig } from "axios";
import { USER_AGENT } from "../../config/constants";

// Shared request helpers for providers. Errors are left to the caller, so the
// axios interceptor in services/requestErrors.ts can record why a site failed.

const REQUEST_TIMEOUT = 10000;

const baseConfig = (config: AxiosRequestConfig = {}): AxiosRequestConfig => ({
    timeout: REQUEST_TIMEOUT,
    ...config,
    headers: { "User-Agent": USER_AGENT, ...(config.headers || {}) },
});

export const getText = async (url: string, config: AxiosRequestConfig = {}): Promise<string> => {
    const res = await axios.get(url, baseConfig({ responseType: "text", transformResponse: (d) => d, ...config }));
    return typeof res.data === "string" ? res.data : String(res.data ?? "");
};

export const getJson = async <T = any>(url: string, config: AxiosRequestConfig = {}): Promise<T> => {
    const res = await axios.get(url, baseConfig({ headers: { Accept: "application/json" }, ...config }));
    return res.data as T;
};

export const postJson = async <T = any>(url: string, body: unknown, config: AxiosRequestConfig = {}): Promise<T> => {
    const res = await axios.post(url, body, baseConfig({ headers: { "Content-Type": "application/json", Accept: "application/json" }, ...config }));
    return res.data as T;
};

/** Runs fn and returns [] if it throws, so one broken site never breaks a search. */
export const safely = async <T>(fn: () => Promise<T[]>): Promise<T[]> => {
    try {
        return await fn();
    } catch {
        return [];
    }
};

/** Runs async work over items with at most `limit` running at once. */
export const mapLimit = async <T, R>(items: T[], limit: number, fn: (item: T) => Promise<R>): Promise<R[]> => {
    const results: R[] = new Array(items.length);
    let next = 0;
    const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
        while (next < items.length) {
            const i = next++;
            results[i] = await fn(items[i]);
        }
    });
    await Promise.all(workers);
    return results;
};
