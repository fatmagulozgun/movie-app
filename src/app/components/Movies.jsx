"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { tmdbImageUrl } from "../lib/tmdb";
import FavoriteButton from "./FavoriteButton";

const Movies = ({ dt, priority = false }) => {
    const router = useRouter();
    const title = dt?.title || dt?.name || "Movie";
    const imagePath = dt?.backdrop_path || dt?.poster_path;
    const release = dt?.release_date || dt?.first_air_date || "Tarih yok";
    const rating = Number(dt?.vote_average || 0).toFixed(1);

    return (
        <div
            role="button"
            tabIndex={0}
            onClick={() => router.push(`/movie/${dt?.id}`)}
            onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") router.push(`/movie/${dt?.id}`);
            }}
            className="group relative h-[320px] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-amber-500/40 dark:border-zinc-800 dark:bg-zinc-900"
        >
            <div className="absolute right-3 top-3 z-10">
                <FavoriteButton movie={dt} />
            </div>
            {imagePath ? (
                <Image
                    style={{ objectFit: "cover" }}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    priority={priority}
                    src={tmdbImageUrl(imagePath, "w780")}
                    alt={title}
                    className="object-cover transition duration-300 group-hover:scale-[1.03] group-hover:brightness-75"
                />
            ) : (
                <div className="flex h-full w-full items-center justify-center text-sm text-zinc-600 dark:text-zinc-300">
                    Görsel yok
                </div>
            )}

            <div className="absolute inset-x-0 bottom-0 w-full bg-gradient-to-t from-black/90 via-black/55 to-transparent px-4 py-4">
                <h2 className="max-h-[44px] overflow-hidden text-white text-lg font-semibold leading-snug drop-shadow-sm">
                    {title}
                </h2>
                <div className="mt-2 flex items-center gap-2 text-xs text-zinc-200">
                    <span className="rounded-full bg-white/10 px-2 py-1 backdrop-blur">
                        ⭐ {rating}
                    </span>
                    <span className="rounded-full bg-white/10 px-2 py-1 backdrop-blur">
                        {release}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default Movies;
