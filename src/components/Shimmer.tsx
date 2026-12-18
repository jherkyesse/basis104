import type { CSSProperties, ReactNode } from 'react';
import classNames from 'utils/classNames';
import { useLocale } from './locale';

export type ShimmerShape = 'line' | 'rect' | 'circle';

export interface ShimmerProps {
  /** line: text lines · rect: an image or a block · circle: an avatar. */
  shape?: ShimmerShape;
  /** Number of text lines (line only); the last one is shorter. */
  lines?: number;
  /** px for numbers. line: 100% · rect: 100% · circle: 40px. */
  width?: number | string;
  /** px for numbers. line: 1em · rect: 120px · circle: the width. */
  height?: number | string;
  /** The moving highlight. Off with prefers-reduced-motion. */
  animated?: boolean;
  /** When false, children are shown instead of the placeholder. */
  loading?: boolean;
  children?: ReactNode;
  className?: string;
}

function toCss(value: number | string | undefined) {
  return typeof value === 'number' ? `${value}px` : value;
}

/**
 * A placeholder shown while content loads. The highlight is a pseudo-element
 * moved with transform only, so the animation runs on the compositor: no
 * layout, no paint and no React render per frame.
 */
function Shimmer({
  shape = 'line',
  lines = 1,
  width,
  height,
  animated = true,
  loading = true,
  children,
  className,
}: ShimmerProps) {
  const { t } = useLocale();
  if (!loading) return children;
  const count = shape === 'line' ? Math.max(1, lines) : 1;
  const style: CSSProperties = { width: toCss(width), height: toCss(height) };
  return (
    <span
      className={classNames('shimmerGroup', className)}
      data-shape={shape}
      data-animated={animated}
      role="status"
      aria-busy="true"
      aria-label={t.loading}
    >
      {Array.from({ length: count }, (_, index) => (
        <span
          // The lines never reorder.
          // eslint-disable-next-line react/no-array-index-key
          key={index}
          className="shimmer"
          style={
            count > 1 && index === count - 1 && width === undefined
              ? { ...style, width: '60%' }
              : style
          }
        />
      ))}
    </span>
  );
}

export default Shimmer;
