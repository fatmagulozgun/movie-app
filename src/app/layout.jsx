import React, { Suspense } from 'react'
import './globals.css'
import Header from './components/Header'
import Providers from './Providers'
import Serit from './components/Serit'

const Layout = ({ children }) => {
    return (
        <html lang="tr" suppressHydrationWarning>
            <body className="min-h-screen" suppressHydrationWarning>
                <Providers>
                    <Header />
                    <Suspense
                        fallback={
                            <div className="border-b border-zinc-200 bg-zinc-50/80 dark:border-zinc-800 dark:bg-zinc-950/60">
                                <div className="app-container py-3">
                                    <div className="h-10 w-full animate-pulse rounded-full bg-zinc-200 dark:bg-zinc-800" />
                                </div>
                            </div>
                        }
                    >
                        <Serit />
                    </Suspense>
                    {children}
                    <footer className="mt-10 border-t border-zinc-200 py-8 text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
                        <div className="app-container flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                            <span>© 2026 MovieApp. All rights reserved.</span>
                        </div>
                    </footer>
                </Providers>
            </body>
        </html >
    )
}

export default Layout