"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useFavorites } from "./FavoritesProvider";
import { tmdbImageUrl } from "../lib/tmdb";

export default function FavoritesPage() {
  const { ready, items, removeFavorite } = useFavorites();

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Favoriler</h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Beğendiğin filmleri burada saklıyoruz (tarayıcında).
          </p>
        </div>
        <Link
          href="/"
          className="rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-900 shadow-sm transition hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900"
        >
          Keşfet
        </Link>
      </div>

      {!ready ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-[140px] animate-pulse rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900"
            />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 text-zinc-700 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
          Henüz favorin yok. Film kartlarındaki kalp ikonuna basarak favorilere ekleyebilirsin.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((m) => {
            const imagePath = m?.poster_path || m?.backdrop_path;
            return (
              <div
                key={m.id}
                className="group rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950"
              >
                <Link href={`/movie/${m.id}`} className="flex gap-4">
                  <div className="relative h-[96px] w-[72px] overflow-hidden rounded-xl bg-zinc-200 dark:bg-zinc-800">
                    {imagePath ? (
                      <Image
                        fill
                        sizes="72px"
                        style={{ objectFit: "cover" }}
                        src={tmdbImageUrl(imagePath, "w342")}
                        alt={m.title}
                      />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="max-h-[44px] overflow-hidden text-base font-semibold leading-snug text-zinc-900 dark:text-zinc-50">
                        {m.title}
                      </h2>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          removeFavorite(m.id);
                        }}
                        className="shrink-0 rounded-xl border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-800 transition hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-900"
                      >
                        Kaldır
                      </button>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                      {m.release_date ? (
                        <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2 py-1 dark:border-zinc-800 dark:bg-zinc-900">
                          {m.release_date}
                        </span>
                      ) : null}
                      {m.vote_average != null ? (
                        <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2 py-1 dark:border-zinc-800 dark:bg-zinc-900">
                          ⭐ {Number(m.vote_average || 0).toFixed(1)}
                        </span>
                      ) : null}
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}

