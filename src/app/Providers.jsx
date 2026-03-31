"use client"
import React from 'react'
import { ThemeProvider } from 'next-themes'
import { FavoritesProvider } from "./favorites/FavoritesProvider";
import { RecentProvider } from "./recent/RecentProvider";

const Providers = ({ children }) => {
  return (
    <ThemeProvider enableSystem={true} attribute="class">
      <FavoritesProvider>
        <RecentProvider>
          {children}
        </RecentProvider>
      </FavoritesProvider>
    </ThemeProvider>
  )
}

export default Providers