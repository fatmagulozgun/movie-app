import { requireTmdbEnv, tmdbFetch } from "@/app/lib/tmdb";

const ALLOWED_PREFIXES = [
  "/trending/",
  "/movie/",
  "/search/",
];

function isAllowedPath(path) {
  if (!path || typeof path !== "string") return false;
  if (!path.startsWith("/")) return false;
  return ALLOWED_PREFIXES.some((p) => path.startsWith(p));
}

export async function GET(req) {
  try {
    requireTmdbEnv();
    const { searchParams } = new URL(req.url);

    const path = searchParams.get("path");
    if (!isAllowedPath(path)) {
      return Response.json({ error: "Invalid path" }, { status: 400 });
    }

    // Forward all query params except `path`
    const forwarded = {};
    for (const [k, v] of searchParams.entries()) {
      if (k === "path") continue;
      forwarded[k] = v;
    }

    const data = await tmdbFetch(path, { searchParams: forwarded, revalidate: 60 });
    return Response.json(data, { status: 200 });
  } catch (e) {
    return Response.json({ error: e?.message || "TMDB proxy failed" }, { status: 500 });
  }
}

