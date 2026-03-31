"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "movieapp:recent:v1";
const MAX_ITEMS = 24;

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
    viewed_at: Date.now(),
  };
}

const RecentContext = createContext(null);

export function RecentProvider({ children }) {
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

  const pushRecent = useCallback((movie) => {
    const normalized = normalizeMovie(movie);
    if (!normalized) return;
    setItems((prev) => {
      const without = prev.filter((x) => x.id !== normalized.id);
      const next = [normalized, ...without];
      return next.slice(0, MAX_ITEMS);
    });
  }, []);

  const clearRecent = useCallback(() => setItems([]), []);

  const value = useMemo(
    () => ({ ready, items, pushRecent, clearRecent }),
    [clearRecent, items, pushRecent, ready]
  );

  return <RecentContext.Provider value={value}>{children}</RecentContext.Provider>;
}

export function useRecent() {
  const ctx = useContext(RecentContext);
  if (!ctx) throw new Error("useRecent must be used within RecentProvider");
  return ctx;
}

