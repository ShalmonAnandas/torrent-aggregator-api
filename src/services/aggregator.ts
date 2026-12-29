import { providersMap, getProvider } from "../providers";
import Torrent from "../types";
import { TIMEOUT } from "../config/constants";
import { withRequestErrors } from "./requestErrors";

const DEFAULT_HEALTH_QUERY = "ubuntu";

// Each provider is checked with a query its catalogue is sure to have.
const PROVIDER_HEALTH_CHECKS: Record<string, { query?: string; page?: string }> = {
    acgrip: { query: "one piece" },
    anibt: { query: "one piece" },
    animetosho: { query: "one piece" },
    bangumimoe: { query: "one piece" },
    dmhy: { query: "one piece" },
    mikan: { query: "one piece" },
    nekobt: { query: "one piece" },
    nyaasi: { query: "one piece" },
    shanaproject: { query: "one piece" },
    subsplease: { query: "one piece" },
    tokyotosho: { query: "one piece" },
    internetarchive: { query: "night of the living dead" },
    showrss: { query: "the" },
    yts: { query: "matrix" },
};

const executeProviders = async (
    providerFunctions: ((query: string, page?: string) => Promise<Torrent[]>)[],
    query: string,
    page: string
) => {
    const promises = providerFunctions.map((provider) => {
        return Promise.race([
            new Promise<Torrent[]>((_, reject) =>
                setTimeout(() => {
                    reject({ code: 408, message: "Timeout exceeded" });
                }, TIMEOUT)
            ),
            provider(query, page),
        ]);
    });

    const results = await Promise.allSettled(promises);

    return results
        .filter(
            (result): result is PromiseFulfilledResult<Torrent[]> =>
                result.status === "fulfilled"
        )
        .map((result) => result.value)
        .flat();
};

export const combineAllTorrents = async (query: string, page: string = "1") => {
    const providerFunctions = Object.values(providersMap);
    return executeProviders(providerFunctions, query, page);
};

export const searchSelectedProviders = async (
    providersList: string[],
    query: string,
    page: string = "1"
) => {
    const selectedFunctions = providersList
        .map((name) => getProvider(name))
        .filter((fn): fn is (query: string, page?: string) => Promise<Torrent[]> =>
            Boolean(fn)
        );

    if (selectedFunctions.length === 0) {
        return [];
    }

    return executeProviders(selectedFunctions, query, page);
};

export const checkProvidersHealth = async () => {
    const results = await Promise.allSettled(
        Object.entries(providersMap).map(async ([name, provider]) => {
            const healthConfig = PROVIDER_HEALTH_CHECKS[name] ?? {};
            try {
                const start = Date.now();
                const query = healthConfig.query ?? DEFAULT_HEALTH_QUERY;
                const page = healthConfig.page;
                let timer: NodeJS.Timeout | undefined;
                const { result, errors } = await Promise.race([
                    withRequestErrors(() => provider(query, page)),
                    new Promise<never>((_, reject) => {
                        timer = setTimeout(() => reject(new Error("Timeout")), TIMEOUT);
                    }),
                ]).finally(() => clearTimeout(timer));
                const duration = Date.now() - start;
                if (result.length > 0) {
                    return { name, status: "working", results: result.length, latency: duration };
                }
                // No results and the request itself failed: report it as failed,
                // with the reason, instead of "no results".
                if (errors.length > 0) {
                    return {
                        name,
                        status: "failed",
                        results: 0,
                        latency: duration,
                        error: errors[errors.length - 1],
                    };
                }
                return { name, status: "zero_results", results: 0, latency: duration };
            } catch (error) {
                return {
                    name,
                    status: "failed",
                    error: error instanceof Error ? error.message : "Unknown error",
                };
            }
        })
    );

    return results.map((result, index) => {
        if (result.status === "fulfilled") {
            return result.value;
        }
        const providerName = Object.keys(providersMap)[index];
        return {
            name: providerName,
            status: "failed",
            error: result.reason,
        };
    });
};
