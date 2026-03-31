import Movies from '@/app/components/Movies';
import React from 'react';
import { requireTmdbEnv, tmdbFetch } from "@/app/lib/tmdb";
import LoadMore from "@/app/components/LoadMore";

const Page = async ({ params }) => {
    const p = await Promise.resolve(params);
    const keyword = p.keyword;

    requireTmdbEnv();
    const data = await tmdbFetch("/search/movie", {
        searchParams: {
            query: keyword,
            language: "en-US",
            include_adult: false,
            page: 1,
        },
        revalidate: 300,
    });

    return (
        <section className="mx-auto w-full max-w-6xl px-4 py-6">
            <div className="mb-5">
                <h1 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
                    Arama Sonuçları
                </h1>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                    “{decodeURIComponent(keyword)}” için sonuçlar
                </p>
            </div>

            {data?.results?.length === 0 ? (
                <div className="rounded-2xl border border-zinc-200 bg-white p-6 text-zinc-700 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
                    Aradığın şey bulunamadı. Daha genel bir kelime deneyebilirsin.
                </div>
            ) : (
                <LoadMore
                    initialItems={data?.results || []}
                    path="/search/movie"
                    initialPage={1}
                    extraParams={{
                        query: keyword,
                        language: "en-US",
                        include_adult: false,
                    }}
                    title="Daha fazla sonuç yükle"
                />
            )}
        </section>
    );
}

export default Page;
