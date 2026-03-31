"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "movieapp:favorites:v1";

function safeParse(json) {
  try {
    return JSON.parse(json);
  } catch {
    return null;
  }
}

function normalizeMovie(movie) {
  if (!movie) return null;
  const id = movie?.id;
  if (!id) return null;

  return {
    id,
    title: movie?.title || movie?.name || "Movie",
    poster_path: movie?.poster_path || null,
    backdrop_path: movie?.backdrop_path || null,
    release_date: movie?.release_date || movie?.first_air_date || null,
    vote_average: movie?.vote_average ?? null,
  };
}

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [ready, setReady] = useState(false);
  const [items, setItems] = useState([]);

  useEffect(() => {
    const raw = typeof window !== "undefined" ? window.localStorage.getItem(STORAGE_KEY) : null;
    const parsed = raw ? safeParse(raw) : null;
    if (Array.isArray(parsed)) setItems(parsed);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, ready]);

  const ids = useMemo(() => new Set(items.map((x) => x.id)), [items]);

  const isFavorite = useCallback((id) => ids.has(id), [ids]);

  const addFavorite = useCallback((movie) => {
    const normalized = normalizeMovie(movie);
    if (!normalized) return;
    setItems((prev) => {
      if (prev.some((x) => x.id === normalized.id)) return prev;
      return [normalized, ...prev];
    });
  }, []);

  const removeFavorite = useCallback((id) => {
    setItems((prev) => prev.filter((x) => x.id !== id));
  }, []);

  const toggleFavorite = useCallback(
    (movie) => {
      const normalized = normalizeMovie(movie);
      if (!normalized) return;
      setItems((prev) => {
        const exists = prev.some((x) => x.id === normalized.id);
        return exists ? prev.filter((x) => x.id !== normalized.id) : [normalized, ...prev];
      });
    },
    []
  );

  const value = useMemo(
    () => ({
      ready,
      items,
      isFavorite,
      addFavorite,
      removeFavorite,
      toggleFavorite,
    }),
    [addFavorite, isFavorite, items, ready, removeFavorite, toggleFavorite]
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites must be used within FavoritesProvider");
  return ctx;
}
