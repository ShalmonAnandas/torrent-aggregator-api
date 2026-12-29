import express, { Express, Request, Response } from "express";
import dotenv from "dotenv";
import cors from "cors";
import apicache from "apicache";
import {
    searchTorrents,
    searchProvider,
    searchCustom,
    listProviders,
    getProviderStatus,
} from "./controllers/searchController";

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const cacheDuration = "30 minutes";

// Only keep successful responses, so a 400 or 500 is never replayed later.
const onlySuccess = (_req: Request, res: Response) => res.statusCode === 200;

// GET routes are keyed by URL, which already includes the query string.
const cache = apicache.middleware;

// POST /search has the same URL for every request, so its key must include the
// body. Without this, the first response was served for every later search.
const postCache = apicache
    .newInstance({
        appendKey: (req: Request) => JSON.stringify(req.body ?? {}),
    })
    .middleware;

app.get("/", cache(cacheDuration, onlySuccess), searchTorrents);
app.get("/providers", listProviders);
app.get("/providers/:provider", cache(cacheDuration, onlySuccess), searchProvider);
app.get("/status", getProviderStatus);
app.post("/search", postCache(cacheDuration, onlySuccess), searchCustom);

if (require.main === module) {
    app.listen(port, () => {
        console.log(`[server]: Server is running at http://localhost:${port}`);
    });
}

export default app;
