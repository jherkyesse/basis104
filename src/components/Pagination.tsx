import { useState } from 'react';
import classNames from 'utils/classNames';
import { useLocale } from './locale';

export interface PaginationProps {
  /** Controlled current page, from 1. */
  page?: number;
  /** Initial page when uncontrolled. */
  defaultPage?: number;
  /** Number of pages. Or give total and pageSize. */
  pageCount?: number;
  total?: number;
  pageSize?: number;
  onChange?: (page: number) => void;
  /** Pages shown on each side of the current one. */
  siblingCount?: number;
  /** Pages always shown at the start and the end. */
  boundaryCount?: number;
  /** simple: only Prev, "page / count" and Next. */
  variant?: 'default' | 'simple';
  rounded?: boolean;
  disabled?: boolean;
  className?: string;
}

type PageItem = number | 'start-ellipsis' | 'end-ellipsis';

function range(from: number, to: number) {
  return Array.from({ length: Math.max(to - from + 1, 0) }, (_, i) => from + i);
}

/**
 * Pages to show: the boundaries, the current page with its siblings, and an
 * ellipsis for each gap. The number of items stays the same as the current
 * page moves, so the control does not change width.
 */
export function getPageItems(
  page: number,
  count: number,
  siblingCount = 1,
  boundaryCount = 1,
): PageItem[] {
  const startPages = range(1, Math.min(boundaryCount, count));
  const endPages = range(
    Math.max(count - boundaryCount + 1, boundaryCount + 1),
    count,
  );
  const siblingsStart = Math.max(
    Math.min(page - siblingCount, count - boundaryCount - siblingCount * 2 - 1),
    boundaryCount + 2,
  );
  const siblingsEnd = Math.min(
    Math.max(page + siblingCount, boundaryCount + siblingCount * 2 + 2),
    endPages.length > 0 ? endPages[0] - 2 : count - 1,
  );
  const items: PageItem[] = [...startPages];
  if (siblingsStart > boundaryCount + 2) items.push('start-ellipsis');
  else if (boundaryCount + 1 < count - boundaryCount)
    items.push(boundaryCount + 1);
  items.push(...range(siblingsStart, siblingsEnd));
  if (siblingsEnd < count - boundaryCount - 1) items.push('end-ellipsis');
  else if (count - boundaryCount > boundaryCount)
    items.push(count - boundaryCount);
  items.push(...endPages);
  // Small counts can produce duplicates; keep the first of each.
  return items.filter(
    (item, index) => typeof item !== 'number' || items.indexOf(item) === index,
  );
}

function Arrow({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path
        d={
          direction === 'left'
            ? 'M10 3.5L5.5 8l4.5 4.5'
            : 'M6 3.5L10.5 8 6 12.5'
        }
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Page navigation: native buttons in a nav, the current page marked. */
function Pagination({
  page,
  defaultPage = 1,
  pageCount,
  total,
  pageSize = 10,
  onChange,
  siblingCount = 1,
  boundaryCount = 1,
  variant = 'default',
  rounded = false,
  disabled = false,
  className,
}: PaginationProps) {
  const { t } = useLocale();
  const count = Math.max(
    pageCount ?? Math.ceil((total ?? 0) / Math.max(pageSize, 1)),
    1,
  );
  const [ownPage, setOwnPage] = useState(defaultPage);
  const current = Math.min(Math.max(page ?? ownPage, 1), count);

  function go(next: number) {
    const target = Math.min(Math.max(next, 1), count);
    if (target === current) return;
    if (page === undefined) setOwnPage(target);
    onChange?.(target);
  }

  const prev = (
    <button
      type="button"
      className="paginationItem"
      aria-label={t.previousPage}
      disabled={disabled || current <= 1}
      onClick={() => go(current - 1)}
    >
      <Arrow direction="left" />
    </button>
  );
  const next = (
    <button
      type="button"
      className="paginationItem"
      aria-label={t.nextPage}
      disabled={disabled || current >= count}
      onClick={() => go(current + 1)}
    >
      <Arrow direction="right" />
    </button>
  );

  return (
    <nav
      aria-label={t.pagination}
      className={classNames('pagination', className)}
      data-rounded={rounded || undefined}
    >
      {prev}
      {variant === 'simple' ? (
        <span className="paginationStatus" aria-live="polite">
          {current} / {count}
        </span>
      ) : (
        getPageItems(current, count, siblingCount, boundaryCount).map((item) =>
          typeof item === 'number' ? (
            <button
              key={item}
              type="button"
              className="paginationItem"
              aria-current={item === current ? 'page' : undefined}
              aria-label={t.page(item)}
              disabled={disabled}
              onClick={() => go(item)}
            >
              {item}
            </button>
          ) : (
            <span key={item} className="paginationEllipsis" aria-hidden="true">
              …
            </span>
          ),
        )
      )}
      {next}
    </nav>
  );
}

export default Pagination;
