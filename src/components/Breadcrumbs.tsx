import type { MouseEventHandler, ReactNode } from 'react';
import classNames from 'utils/classNames';
import { useLocale } from './locale';

export interface BreadcrumbItem {
  key: string;
  label: ReactNode;
  href?: string;
  icon?: ReactNode;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

export type BreadcrumbSeparator =
  'slash' | 'chevron' | 'greater' | 'arrow' | 'dot';

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  /** A built-in separator, or any node. */
  separator?: BreadcrumbSeparator | ReactNode;
  /**
   * trail: every level. back: only a "‹ parent" link, for narrow screens and
   * detail pages.
   */
  variant?: 'trail' | 'back';
  /**
   * Show at most this many items: the first, an ellipsis, and the last ones.
   * The hidden levels stay in the ellipsis' title.
   */
  maxItems?: number;
  className?: string;
}

const separators: Record<BreadcrumbSeparator, ReactNode> = {
  slash: '/',
  greater: '>',
  arrow: '→',
  dot: '·',
  chevron: (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M6 3.5L10.5 8 6 12.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

const backChevron = (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path
      d="M10 3.5L5.5 8l4.5 4.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

function Crumb({ item, current }: { item: BreadcrumbItem; current: boolean }) {
  const content = (
    <>
      {item.icon}
      {item.label}
    </>
  );
  if (current || (!item.href && !item.onClick)) {
    return (
      <span
        className="breadcrumbCurrent"
        aria-current={current ? 'page' : undefined}
      >
        {content}
      </span>
    );
  }
  return (
    <a className="breadcrumbLink" href={item.href} onClick={item.onClick}>
      {content}
    </a>
  );
}

/** Where the page sits in the hierarchy: a nav with an ordered list. */
function Breadcrumbs({
  items,
  separator = 'slash',
  variant = 'trail',
  maxItems,
  className,
}: BreadcrumbsProps) {
  const { t } = useLocale();
  if (variant === 'back') {
    const parent = items[items.length - 2];
    if (!parent) return null;
    return (
      <nav
        aria-label={t.breadcrumb}
        className={classNames('breadcrumbs', className)}
        data-variant="back"
      >
        <a
          className="breadcrumbLink"
          href={parent.href}
          onClick={parent.onClick}
        >
          {backChevron}
          {parent.label}
        </a>
      </nav>
    );
  }

  const sep =
    typeof separator === 'string' && separator in separators
      ? separators[separator as BreadcrumbSeparator]
      : separator;
  let shown: (BreadcrumbItem | 'ellipsis')[] = items;
  let hidden: BreadcrumbItem[] = [];
  if (maxItems && maxItems >= 2 && items.length > maxItems) {
    const tail = items.slice(items.length - (maxItems - 1));
    hidden = items.slice(1, items.length - (maxItems - 1));
    shown = [items[0], 'ellipsis', ...tail];
  }

  return (
    <nav
      aria-label={t.breadcrumb}
      className={classNames('breadcrumbs', className)}
    >
      <ol>
        {shown.map((item, index) => (
          <li key={item === 'ellipsis' ? '…' : item.key}>
            {index > 0 && (
              <span className="breadcrumbSeparator" aria-hidden="true">
                {sep}
              </span>
            )}
            {item === 'ellipsis' ? (
              <span
                className="breadcrumbEllipsis"
                title={hidden.map((h) => String(h.label)).join(' / ')}
              >
                …
              </span>
            ) : (
              <Crumb item={item} current={index === shown.length - 1} />
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default Breadcrumbs;
