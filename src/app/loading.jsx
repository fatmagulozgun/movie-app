import React from 'react'

const loading = () => {
    return (
        <section className="mx-auto w-full max-w-6xl px-4 py-6">
            <div className="mb-5 h-8 w-52 animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-800" />
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 9 }).map((_, i) => (
                    <div
                        key={i}
                        className="h-[320px] animate-pulse rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900"
                    />
                ))}
            </div>
        </section>
    )
}

export default loading