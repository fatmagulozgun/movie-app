import Image from 'next/image';
import React from 'react'
import { requireTmdbEnv, tmdbFetch, tmdbImageUrl } from "@/app/lib/tmdb";
import FavoriteButton from "@/app/components/FavoriteButton";
import TrackRecent from "@/app/components/TrackRecent";

const getMovie = async (id) => {
    return tmdbFetch(`/movie/${id}`, { searchParams: { language: "en-US" }, revalidate: 900 });
};

const Page = async ({ params }) => {
    const id = params.id;
    requireTmdbEnv();
    const movieDetail = await getMovie(id)

    const backdrop = movieDetail?.backdrop_path || movieDetail?.poster_path;
    const poster = movieDetail?.poster_path || movieDetail?.backdrop_path;

    return (
        <main className="relative">
            <TrackRecent movie={movieDetail} />
            <div className="relative h-[420px] w-full overflow-hidden">
                {backdrop ? (
                    <Image
                        style={{ objectFit: "cover" }}
                        fill
                        priority
                        sizes="100vw"
                        src={tmdbImageUrl(backdrop, "original")}
                        alt={movieDetail?.title || movieDetail?.name || "Movie"}
                        className="scale-[1.02] brightness-75"
                    />
                ) : null}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            </div>

            <section className="mx-auto -mt-24 w-full max-w-6xl px-4 pb-10">
                <div className="grid gap-6 md:grid-cols-[220px_1fr]">
                    <div className="relative h-[320px] w-[220px] overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 shadow-xl">
                        {poster ? (
                            <Image
                                style={{ objectFit: "cover" }}
                                fill
                                sizes="220px"
                                src={tmdbImageUrl(poster, "w500")}
                                alt={movieDetail?.title || movieDetail?.name || "Poster"}
                            />
                        ) : null}
                    </div>

                    <div className="rounded-2xl border border-zinc-200 bg-white/95 p-6 shadow-sm backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/70">
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                            <h1 className="text-balance text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-3xl">
                                {movieDetail?.title || movieDetail?.name}
                            </h1>
                            <FavoriteButton
                                movie={movieDetail}
                                className="border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900"
                            />
                            <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                                <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 dark:border-zinc-800 dark:bg-zinc-900">
                                    ⭐ {Number(movieDetail?.vote_average || 0).toFixed(1)}
                                </span>
                                {movieDetail?.release_date ? (
                                    <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 dark:border-zinc-800 dark:bg-zinc-900">
                                        {movieDetail.release_date}
                                    </span>
                                ) : null}
                                {movieDetail?.runtime ? (
                                    <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 dark:border-zinc-800 dark:bg-zinc-900">
                                        {movieDetail.runtime} dk
                                    </span>
                                ) : null}
                            </div>
                        </div>

                        {movieDetail?.overview ? (
                            <p className="mt-4 max-w-3xl text-pretty leading-relaxed text-zinc-700 dark:text-zinc-200">
                                {movieDetail.overview}
                            </p>
                        ) : (
                            <p className="mt-4 text-zinc-600 dark:text-zinc-400">
                                Bu film için açıklama bulunamadı.
                            </p>
                        )}

                        <div className="mt-6 flex flex-wrap gap-3">
                            <a
                                className="inline-flex items-center justify-center rounded-xl bg-amber-500 px-4 py-2 text-sm font-medium text-black shadow-sm transition hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                                href={`https://www.themoviedb.org/movie/${movieDetail?.id}`}
                                target="_blank"
                                rel="noreferrer"
                            >
                                TMDB’de Aç
                            </a>
                            <a
                                className="inline-flex items-center justify-center rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-900 shadow-sm transition hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-zinc-400/30 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900"
                                href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                                    `${movieDetail?.title || movieDetail?.name || "movie"} trailer`
                                )}`}
                                target="_blank"
                                rel="noreferrer"
                            >
                                Trailer Ara
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}

export default Page;
