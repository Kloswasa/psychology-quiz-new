'use client';

import { CarouselPagination } from '@/components/CarouselPagination';

const INTRO_PAGE_COUNT = 3;

/** Intro wrapper around the shared carousel pagination. */
export function IntroPagination({
  pageIndex,
  onPageChange,
}: {
  pageIndex: number;
  onPageChange?: (index: number) => void;
}) {
  return (
    <CarouselPagination
      count={INTRO_PAGE_COUNT}
      index={pageIndex}
      onPageChange={(index) => onPageChange?.(index)}
      getAriaLabel={(i) => `Go to intro page ${i + 1}`}
      style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}
    />
  );
}
