import React from "react";

export const metadata = {
  title: "Hakkımızda • MovieApp",
};

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">MovieApp</h1>
        <p className="mt-3 max-w-2xl text-pretty text-zinc-700 dark:text-zinc-200">
          Bu uygulama Next.js (App Router) ve Tailwind CSS ile geliştirildi. Film verileri TMDB üzerinden
          çekilir. Arama, detay sayfası ve tema (dark/light) desteği içerir.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="text-sm font-medium">Teknoloji</div>
            <div className="mt-1 text-sm text-zinc-700 dark:text-zinc-200">Next.js • React • Tailwind</div>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="text-sm font-medium">Veri Kaynağı</div>
            <div className="mt-1 text-sm text-zinc-700 dark:text-zinc-200">TMDB API</div>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="text-sm font-medium">Özellikler</div>
            <div className="mt-1 text-sm text-zinc-700 dark:text-zinc-200">Arama • Kategori • Detay</div>
          </div>
        </div>
      </div>
    </main>
  );
}
