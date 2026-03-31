"use client";

import React, { useMemo, useState } from "react";
import Movies from "./Movies";

async function fetchNext({ path, page, extraParams }) {
  const url = new URL("/api/tmdb", window.location.origin);
  url.searchParams.set("path", path);
  url.searchParams.set("page", String(page));
  Object.entries(extraParams || {}).forEach(([k, v]) => {
    if (v === undefined || v === null || v === "") return;
    url.searchParams.set(k, String(v));
  });

  const res = await fetch(url.toString());
  const json = await res.json();
  if (!res.ok) throw new Error(json?.error || "Load failed");
  return json;
}

export default function LoadMore({
  initialItems,
  path,
  initialPage = 1,
  extraParams,
  extractItems,
  title = "Daha fazla yükle",
}) {
  const [items, setItems] = useState(Array.isArray(initialItems) ? initialItems : []);
  const [page, setPage] = useState(initialPage);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasMore, setHasMore] = useState(true);

  const extractor = useMemo(() => {
    return extractItems || ((data) => data?.results || []);
  }, [extractItems]);

  return (
    <div className="mt-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((dt, i) => (
          <Movies key={dt?.id ?? `${dt?.title}-${dt?.release_date}`} dt={dt} priority={i < 3} />
        ))}
      </div>

      <div className="mt-8 flex flex-col items-center gap-3">
        {error ? (
          <div className="w-full rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-200">
            {error}
          </div>
        ) : null}

        {hasMore ? (
          <button
            type="button"
            disabled={loading}
            onClick={async () => {
              setLoading(true);
              setError("");
              try {
                const nextPage = page + 1;
                const data = await fetchNext({
                  path,
                  page: nextPage,
                  extraParams,
                });
                const nextItems = extractor(data);
                if (!Array.isArray(nextItems) || nextItems.length === 0) {
                  setHasMore(false);
                } else {
                  setItems((prev) => [...prev, ...nextItems]);
                  setPage(nextPage);
                }
              } catch (e) {
                setError(e?.message || "Bir hata oluştu.");
              } finally {
                setLoading(false);
              }
            }}
            className="inline-flex h-11 items-center justify-center rounded-xl bg-amber-500 px-5 text-sm font-medium text-black shadow-sm transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Yükleniyor…" : title}
          </button>
        ) : (
          <div className="text-sm text-zinc-600 dark:text-zinc-400">Hepsi bu kadar.</div>
        )}
      </div>
    </div>
  );
}

