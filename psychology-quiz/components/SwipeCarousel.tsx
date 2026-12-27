'use client';

import type { ReactNode } from 'react';
import { CarouselPagination } from '@/components/CarouselPagination';
import { useCarousel } from '@/lib/useCarousel';

type SwipeCarouselProps = {
  length: number;
  getAriaLabel: (index: number) => string;
  children: (index: number) => ReactNode;
  themeColor?: string;
  autoPlayMs?: number;
  swipeThreshold?: number;
  className?: string;
  contentClassName?: string;
};

/** Result-page carousel: swipe, autoplay, and shared pagination. */
export function SwipeCarousel({
  length,
  getAriaLabel,
  children,
  themeColor,
  autoPlayMs = 5000,
  swipeThreshold = 40,
  className = 'mt-3',
  contentClassName = '',
}: SwipeCarouselProps) {
  const { index, goTo, onTouchStart, onTouchEnd } = useCarousel({
    length,
    wrap: true,
    autoPlayMs,
    swipeThreshold,
  });

  if (length === 0) return null;

  return (
    <div className={className}>
      <div
        className={contentClassName}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {children(index)}
      </div>
      <CarouselPagination
        count={length}
        index={index}
        onPageChange={goTo}
        getAriaLabel={getAriaLabel}
        activeColor={themeColor}
        className="mt-3"
      />
    </div>
  );
}
