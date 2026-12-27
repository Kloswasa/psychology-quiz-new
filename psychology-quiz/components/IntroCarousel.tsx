'use client';

import { IntroPagination } from './intro/IntroPagination';
import { IntroPage1 } from './intro/IntroPage1';
import { IntroPage2 } from './intro/IntroPage2';
import { IntroPage3 } from './intro/IntroPage3';
import { useCarousel } from '@/lib/useCarousel';

const INTRO_PAGE_COUNT = 3;
const SWIPE_THRESHOLD = 50;

export function IntroCarousel() {
  const { index: pageIndex, goTo, onTouchStart, onTouchEnd } = useCarousel({
    length: INTRO_PAGE_COUNT,
    wrap: false,
    swipeThreshold: SWIPE_THRESHOLD,
  });

  return (
    <div
      className="relative flex flex-col h-full min-h-screen touch-pan-y"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div
        className="flex flex-1 min-h-0 w-full overflow-hidden"
        style={{ touchAction: 'pan-y' }}
      >
        <div
          className="flex h-full w-full transition-transform duration-300 ease-out"
          style={{ transform: `translateX(-${pageIndex * 100}%)` }}
        >
          <div className="h-full w-full flex-shrink-0">
            <IntroPage1 isActive={pageIndex === 0} />
          </div>
          <div className="h-full w-full flex-shrink-0">
            <IntroPage2 isActive={pageIndex === 1} />
          </div>
          <div className="h-full w-full flex-shrink-0">
            <IntroPage3 isActive={pageIndex === 2} />
          </div>
        </div>
      </div>

      <IntroPagination pageIndex={pageIndex} onPageChange={goTo} />
    </div>
  );
}
