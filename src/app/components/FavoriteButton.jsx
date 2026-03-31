"use client";

import React from "react";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import { useFavorites } from "../favorites/FavoritesProvider";

export default function FavoriteButton({ movie, className = "", size = 20 }) {
  const { ready, isFavorite, toggleFavorite } = useFavorites();
  const id = movie?.id;
  const active = id ? isFavorite(id) : false;

  return (
    <button
      type="button"
      disabled={!ready || !id}
      aria-label={active ? "Favorilerden çıkar" : "Favorilere ekle"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(movie);
      }}
      className={[
        "inline-flex items-center justify-center rounded-full border border-white/15 bg-black/35 p-2 text-white backdrop-blur transition",
        "hover:bg-black/50 focus:outline-none focus:ring-2 focus:ring-amber-500/40",
        "disabled:cursor-not-allowed disabled:opacity-60",
        className,
      ].join(" ")}
    >
      {active ? <AiFillHeart size={size} className="text-rose-400" /> : <AiOutlineHeart size={size} />}
    </button>
  );
}
