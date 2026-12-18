import { useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import classNames from 'utils/classNames';

export interface TabItem {
  key: string;
  label: ReactNode;
  icon?: ReactNode;
  /** A count or short text after the label, e.g. unread items. */
  badge?: ReactNode;
  disabled?: boolean;
}

/**
 * line: underline (the default). pills: filled rounded tabs. segmented: a
 * single control, like a segmented switch. card: folder tabs joined to the
 * content. navbar: a floating rounded bar, for app navigation. sidebar: a
 * list of links for a side column (vertical by default).
 */
export type TabBarVariant =
  'line' | 'pills' | 'segmented' | 'card' | 'navbar' | 'sidebar';

export interface TabBarProps {
  data?: TabItem[];
  /** Controlled active tab. */
  activeTab?: string;
  /** Initial active tab when uncontrolled; the first enabled tab by default. */
  defaultActiveTab?: string;
  onTabClick?: (tabKey: string) => void;
  variant?: TabBarVariant;
  orientation?: 'horizontal' | 'vertical';
  /** Tabs share the full width equally (horizontal only). */
  fullWidth?: boolean;
  /** Icons above the labels (navbar style on phones). */
  stacked?: boolean;
  'aria-label'?: string;
  className?: string;
}

/**
 * Tabs as native buttons in a tablist. The arrow keys move between tabs and
 * select them (Left/Right, or Up/Down when vertical), Home/End go to the ends.
 * The active tab is drawn by CSS from aria-selected: no indicator element is
 * moved or animated.
 */
function TabBar({
  data = [],
  activeTab,
  defaultActiveTab,
  onTabClick,
  variant = 'line',
  orientation = variant === 'sidebar' ? 'vertical' : 'horizontal',
  fullWidth = false,
  stacked = false,
  'aria-label': ariaLabel,
  className,
}: TabBarProps) {
  const [ownActive, setOwnActive] = useState(
    () => defaultActiveTab ?? data.find((item) => !item.disabled)?.key,
  );
  const active = activeTab ?? ownActive;
  const vertical = orientation === 'vertical';

  function select(key: string) {
    if (activeTab === undefined) setOwnActive(key);
    onTabClick?.(key);
  }

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const prevKey = vertical ? 'ArrowUp' : 'ArrowLeft';
    const nextKey = vertical ? 'ArrowDown' : 'ArrowRight';
    const tabs = Array.from(
      e.currentTarget.querySelectorAll<HTMLButtonElement>(
        '[role="tab"]:not(:disabled)',
      ),
    );
    const index = tabs.indexOf(document.activeElement as HTMLButtonElement);
    let next = -1;
    if (e.key === nextKey) next = (index + 1) % tabs.length;
    else if (e.key === prevKey) next = (index - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = tabs.length - 1;
    if (next < 0 || !tabs[next]) return;
    e.preventDefault();
    tabs[next].focus();
    const { key } = tabs[next].dataset;
    if (key) select(key);
  }

  // The tab in the tab order: the active one, or the first enabled one.
  const focusKey =
    data.find((item) => item.key === active && !item.disabled)?.key ??
    data.find((item) => !item.disabled)?.key;

  return (
    <div
      className={classNames('tabBar', className)}
      role="tablist"
      // Focus goes to the tabs; -1 only lets script focus the list itself.
      tabIndex={-1}
      aria-label={ariaLabel}
      aria-orientation={orientation}
      data-variant={variant}
      data-full={fullWidth || undefined}
      data-stacked={stacked || undefined}
      onKeyDown={onKeyDown}
    >
      {data.map((item) => (
        <button
          key={item.key}
          type="button"
          role="tab"
          className="tab"
          data-key={item.key}
          aria-selected={item.key === active}
          disabled={item.disabled}
          tabIndex={item.key === focusKey ? 0 : -1}
          onClick={() => select(item.key)}
        >
          {item.icon && (
            <span className="tabIcon" aria-hidden="true">
              {item.icon}
            </span>
          )}
          {/* data-text: a hidden bold copy (::after) reserves the bold width,
              so selecting a tab never changes its width. */}
          <span
            className="tabLabel"
            data-text={typeof item.label === 'string' ? item.label : undefined}
          >
            {item.label}
          </span>
          {item.badge !== undefined && (
            <span className="tabBadge">{item.badge}</span>
          )}
        </button>
      ))}
    </div>
  );
}

export default TabBar;
