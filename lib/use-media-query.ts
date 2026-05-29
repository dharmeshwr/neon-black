"use client";

import { useEffect, useState } from "react";

const MOBILE_QUERY = "(max-width: 640px)";

export function useMediaQuery(query = MOBILE_QUERY) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);
    const updateMatch = () => setMatches(mediaQuery.matches);

    updateMatch();
    mediaQuery.addEventListener("change", updateMatch);

    return () => mediaQuery.removeEventListener("change", updateMatch);
  }, [query]);

  return {
    matches,
    isMobile: matches,
  };
}
