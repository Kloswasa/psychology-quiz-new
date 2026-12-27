'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

type UseCarouselOptions = {
  length: number;
  /** Wrap from last item back to first. Result carousels wrap; intro stops at the ends. */
  wrap?: boolean;
  autoPlayMs?: number;
  swipeThreshold?: number;
};

export function useCarousel({
  length,
  wrap = true,
  autoPlayMs,
  swipeThreshold = 40,
}: UseCarouselOptions) {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const goTo = useCallback(
    (next: number) => {
      if (length <= 0) return;
      if (wrap) {
        setIndex(((next % length) + length) % length);
      } else {
        setIndex(Math.max(0, Math.min(length - 1, next)));
      }
    },
    [length, wrap]
  );

  useEffect(() => {
    if (!autoPlayMs || length <= 1) return;
    const id = setInterval(() => goTo(index + 1), autoPlayMs);
    return () => clearInterval(id);
  }, [autoPlayMs, goTo, index, length]);

  const onTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  }, []);

  const onTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (touchStartX.current == null || length <= 1) {
        touchStartX.current = null;
        return;
      }
      const dx = e.changedTouches[0].clientX - touchStartX.current;
      if (Math.abs(dx) > swipeThreshold) {
        goTo(dx > 0 ? index - 1 : index + 1);
      }
      touchStartX.current = null;
    },
    [goTo, index, length, swipeThreshold]
  );

  return { index, goTo, onTouchStart, onTouchEnd };
}
