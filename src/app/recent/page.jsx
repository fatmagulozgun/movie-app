"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRecent } from "./RecentProvider";
import { tmdbImageUrl } from "../lib/tmdb";

export default function RecentPage() {
  const { ready, items, clearRecent } = useRecent();

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Son Görüntülenenler</h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Son baktığın filmler burada listelenir.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={!ready || items.length === 0}
            onClick={clearRecent}
            className="rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-900 shadow-sm transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900"
          >
            Temizle
          </button>
          <Link
            href="/"
            className="rounded-xl bg-amber-500 px-4 py-2 text-sm font-medium text-black shadow-sm transition hover:bg-amber-400"
          >
            Keşfet
          </Link>
        </div>
      </div>

      {!ready ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-[140px] animate-pulse rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900"
            />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 text-zinc-700 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
          Henüz bir film açmadın. Detay sayfasına girdiğin filmler burada görünecek.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((m) => {
            const imagePath = m?.poster_path || m?.backdrop_path;
            return (
              <Link
                key={m.id}
                href={`/movie/${m.id}`}
                className="group rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950"
              >
                <div className="flex gap-4">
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
                    <h2 className="max-h-[44px] overflow-hidden text-base font-semibold leading-snug text-zinc-900 dark:text-zinc-50">
                      {m.title}
                    </h2>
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
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </main>
  );
}

