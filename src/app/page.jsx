import React from "react";
import Movies from "./components/Movies";
import { requireTmdbEnv, tmdbFetch } from "./lib/tmdb";
import LoadMore from "./components/LoadMore";

const Page = async ({ searchParams }) => {
    const sp = await Promise.resolve(searchParams);
    const genre = sp?.genre || "";
    requireTmdbEnv();

    const data = await tmdbFetch(genre ? `/movie/${genre}` : "/trending/all/day", {
        searchParams: { language: "en-US", page: 1 },
        revalidate: 900,
    });

    let results = [];
    if (genre === "latest") {
        results = [data]; // tek bir film olduğu için array'e çeviriyoruz
    } else {
        results = data?.results || [];
    }

    return (
        <section className="mx-auto w-full max-w-6xl px-4 py-6">
            <div className="mb-5 flex items-end justify-between gap-4">
                <div>
                    <h1 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
                        {genre ? `Filmler • ${genre}` : "Trend Filmler"}
                    </h1>
                    <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                        TMDB verisiyle güncel listeler, hızlı arama ve detay sayfası.
                    </p>
                </div>
            </div>

            {genre === "latest" ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {results.map((dt, i) => (
                        <Movies key={dt?.id ?? `${dt?.title}-${dt?.release_date}`} dt={dt} priority={i < 3} />
                    ))}
                </div>
            ) : (
                <LoadMore
                    initialItems={results}
                    path={genre ? `/movie/${genre}` : "/trending/all/day"}
                    initialPage={1}
                    extraParams={{ language: "en-US" }}
                    title="Daha fazla film yükle"
                />
            )}
        </section>
    );
};

export default Page;
