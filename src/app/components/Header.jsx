"use client"
import React, { useState } from 'react'
import { BiSearch } from 'react-icons/bi'
import MenuItem from './MenuItem'
import ThemeCom from './TemaDegisim'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useFavorites } from '../favorites/FavoritesProvider'

const Header = () => {
  const [keyword, setKeyword] = useState('')
  const router = useRouter();
  const { items } = useFavorites();

  const searchFunc = (e) => {
    if (e.key === "Enter" && keyword.length >= 3) {
      router.push(`/search/${encodeURIComponent(keyword)}`)
      setKeyword('')
    }
  }

  const menu = [
    {
      name: `Favoriler${items?.length ? ` (${items.length})` : ""}`,
      url: "/favorites"
    },
    {
      name: "Son İzlenenler",
      url: "/recent"
    },
    {
      name: "Hakkımızda",
      url: "/about"
    },
    {
      name: "Giriş Yap",
      url: "/login"
    }
  ]


  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/70">
      <div className="app-container flex h-16 items-center gap-3 sm:gap-4">
        <Link
          href="/"
          className="shrink-0 rounded-xl bg-amber-500 px-3 py-2 text-base font-semibold tracking-tight text-black shadow-sm transition hover:bg-amber-400"
        >
          MovieApp
        </Link>

        <div className="relative flex min-w-0 flex-1 items-center">
          <BiSearch className="pointer-events-none absolute left-3 text-zinc-500" size={20} />
          <input
            value={keyword}
            onKeyDown={searchFunc}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Film ara… (en az 3 harf)"
            className="h-11 w-full rounded-xl border border-zinc-200 bg-white pl-10 pr-3 text-sm text-zinc-900 shadow-sm outline-none transition placeholder:text-zinc-500 focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:placeholder:text-zinc-400"
            type="text"
            inputMode="search"
          />
        </div>

        <div className="flex items-center gap-2">
          <ThemeCom />
          <nav className="hidden items-center gap-1 sm:flex">
            {menu.map((m, i) => (
              <MenuItem m={m} key={i} />
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header