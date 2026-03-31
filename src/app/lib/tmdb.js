const TMDB_BASE_URL = "https://api.themoviedb.org/3";

function getAuthHeaders() {
  const accessToken = process.env.TMDB_ACCESS_TOKEN;
  if (accessToken) {
    return {
      Authorization: `Bearer ${accessToken}`,
      accept: "application/json",
    };
  }

  return { accept: "application/json" };
}

export function tmdbImageUrl(path, size = "original") {
  if (!path) return "";
  return `https://image.tmdb.org/t/p/${size}${path}`;
}

export async function tmdbFetch(path, { searchParams = {}, revalidate = 900 } = {}) {
  const url = new URL(`${TMDB_BASE_URL}${path}`);
  Object.entries(searchParams).forEach(([k, v]) => {
    if (v === undefined || v === null || v === "") return;
    url.searchParams.set(k, String(v));
  });

  const res = await fetch(url.toString(), {
    next: { revalidate },
    headers: getAuthHeaders(),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`TMDB request failed: ${res.status} ${res.statusText}${text ? ` - ${text}` : ""}`);
  }

  return res.json();
}

export function requireTmdbEnv() {
  if (process.env.TMDB_ACCESS_TOKEN) return;
  throw new Error(
    "TMDB_ACCESS_TOKEN missing. Create .env.local and set TMDB_ACCESS_TOKEN to a TMDB v4 API Read Access Token."
  );
}
