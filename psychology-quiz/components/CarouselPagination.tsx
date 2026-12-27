'use client';

import type { CSSProperties } from 'react';

const DEFAULT_ACTIVE_COLOR = '#0088ff';
const DEFAULT_INACTIVE_COLOR = '#D1D5DB';

type CarouselPaginationProps = {
  count: number;
  index: number;
  onPageChange: (index: number) => void;
  getAriaLabel: (index: number) => string;
  activeColor?: string;
  inactiveColor?: string;
  className?: string;
  style?: CSSProperties;
};

/** Shared carousel indicators: active pill + gray inactive dots. */
export function CarouselPagination({
  count,
  index,
  onPageChange,
  getAriaLabel,
  activeColor = DEFAULT_ACTIVE_COLOR,
  inactiveColor = DEFAULT_INACTIVE_COLOR,
  className = '',
  style,
}: CarouselPaginationProps) {
  if (count <= 1) return null;

  return (
    <div
      className={`flex items-center justify-center gap-1 ${className}`.trim()}
      style={style}
    >
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          onClick={() => onPageChange(i)}
          className="flex h-6 items-center justify-center px-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1"
          aria-label={getAriaLabel(i)}
          aria-current={i === index ? 'true' : undefined}
        >
          <span
            className={`block h-[10px] rounded-full transition-all ${
              i === index ? 'w-6' : 'w-[10px]'
            }`}
            style={{
              backgroundColor: i === index ? activeColor : inactiveColor,
            }}
          />
        </button>
      ))}
    </div>
  );
}
