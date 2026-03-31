import Link from 'next/link'
import React from 'react'

const MenuItem = ({ m }) => {
    return (
        <Link
            href={m.url}
            className="rounded-xl px-3 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
        >
            {m.name}
        </Link>
    )
}

export default MenuItem