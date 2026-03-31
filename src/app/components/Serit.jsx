'use client'
import Link from 'next/link'
import React from 'react'
import { useSearchParams } from 'next/navigation'

const Serit = () => {
    const searchParams = useSearchParams() //urldeki query işlemlerini yakalamak için
    const genre = searchParams.get('genre') //http://localhost:3000/?genre=latest ise latesti getirecek.

    const tabs = [
        {
            name: "En Populer",
            url: "popular"
        },
        {
            name: "En Son",
            url: "latest"
        },
        {
            name: "Yakında gelecekler",
            url: "upcoming"
        }
    ]
    return (
        <div className="sticky top-16 z-40 border-b border-zinc-200 bg-zinc-50/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/60">
            <div className="app-container py-3">
                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                    {tabs.map((t, i) => {
                        const active = t.url === (genre || "popular");
                        return (
                            <Link
                                key={i}
                                href={`/?genre=${t.url}`}
                                className={[
                                    "rounded-full px-4 py-2 text-sm font-medium transition",
                                    active
                                        ? "bg-amber-500 text-black shadow-sm"
                                        : "border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900",
                                ].join(" ")}
                            >
                                {t.name}
                            </Link>
                        );
                    })}
                </div>
            </div>
        </div>
    )
}

export default Serit