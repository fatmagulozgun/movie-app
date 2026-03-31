"use client";

import { useEffect } from "react";
import { useRecent } from "../recent/RecentProvider";

export default function TrackRecent({ movie }) {
  const { ready, pushRecent } = useRecent();

  useEffect(() => {
    if (!ready) return;
    pushRecent(movie);
  }, [movie, pushRecent, ready]);

  return null;
}

