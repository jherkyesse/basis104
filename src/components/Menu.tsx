import { cloneElement, useEffect, useId, useRef } from 'react';
import type { KeyboardEvent, ReactElement, ReactNode } from 'react';
import classNames from 'utils/classNames';
import { placeFloating } from 'utils/floating';
import type { Placement } from 'utils/floating';

export type MenuItem =
  | {
      key: string;
      label: ReactNode;
      icon?: ReactNode;
      /** Shown on the right, e.g. a keyboard shortcut. */
      extra?: ReactNode;
      disabled?: boolean;
      /** Red text, for destructive actions. */
      danger?: boolean;
      onClick?: () => void;
    }
  | { type: 'divider'; key: string }
  | { type: 'group'; key: string; label: ReactNode };

export interface MenuProps {
  /** The element that opens the menu, usually a Button. */
  trigger: ReactElement<Record<string, unknown>>;
  items: MenuItem[];
  /** Called with the key of the chosen item (after its own onClick). */
  onSelect?: (key: string) => void;
  placement?: Placement;
  className?: string;
}

function focusableItems(menu: HTMLElement) {
  return [
    ...menu.querySelectorAll<HTMLButtonElement>('.menuItem:not(:disabled)'),
  ];
}

/**
 * A menu of actions on a native `popover="auto"`: the browser opens it from the
 * trigger (popovertarget), puts it in the top layer and closes it on Escape or
 * a click outside. Opening and closing never re-render React; the menu is only
 * positioned once when it opens.
 */
function Menu({
  trigger,
  items,
  onSelect,
  placement = 'bottom-start',
  className,
}: MenuProps) {
  const menuId = useId();
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<Element | null>(null);

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return undefined;
    function close() {
      if (menu?.matches(':popover-open')) menu.hidePopover();
    }
    function onToggle(e: Event) {
      const { newState } = e as ToggleEvent;
      const anchor = document.querySelector(
        `[popovertarget="${CSS.escape(menuId)}"]`,
      );
      triggerRef.current = anchor;
      anchor?.setAttribute('aria-expanded', String(newState === 'open'));
      if (newState !== 'open' || !menu) return;
      if (anchor) placeFloating(anchor, menu, placement);
      focusableItems(menu)[0]?.focus();
      // A fixed menu would drift from its trigger; close it instead.
      window.addEventListener('scroll', close, { capture: true, once: true });
      window.addEventListener('resize', close, { once: true });
    }
    menu.addEventListener('toggle', onToggle);
    return () => {
      menu.removeEventListener('toggle', onToggle);
      window.removeEventListener('scroll', close, { capture: true });
      window.removeEventListener('resize', close);
    };
  }, [menuId, placement]);

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const menu = menuRef.current;
    if (!menu) return;
    const list = focusableItems(menu);
    const index = list.indexOf(document.activeElement as HTMLButtonElement);
    let next = -1;
    if (e.key === 'ArrowDown') next = (index + 1) % list.length;
    else if (e.key === 'ArrowUp')
      next = (index - 1 + list.length) % list.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = list.length - 1;
    else if (e.key === 'Tab') {
      menu.hidePopover();
      return;
    }
    if (next < 0) return;
    e.preventDefault();
    list[next]?.focus();
  }

  function choose(item: Extract<MenuItem, { onClick?: () => void }>) {
    menuRef.current?.hidePopover();
    (triggerRef.current as HTMLElement | null)?.focus();
    item.onClick?.();
    onSelect?.(item.key);
  }

  return (
    <>
      {cloneElement(trigger, {
        popoverTarget: menuId,
        'aria-haspopup': 'menu',
        'aria-expanded': false,
        'aria-controls': menuId,
      })}
      <div
        ref={menuRef}
        id={menuId}
        popover="auto"
        role="menu"
        // Focus goes to the items; -1 only makes the menu itself focusable from script.
        tabIndex={-1}
        className={classNames('menu', className)}
        onKeyDown={onKeyDown}
      >
        {items.map((item) => {
          if ('type' in item && item.type === 'divider') {
            return (
              <div key={item.key} role="separator" className="menuDivider" />
            );
          }
          if ('type' in item && item.type === 'group') {
            return (
              <div key={item.key} role="presentation" className="menuGroup">
                {item.label}
              </div>
            );
          }
          const action = item as Extract<MenuItem, { onClick?: () => void }>;
          return (
            <button
              key={action.key}
              type="button"
              role="menuitem"
              className={classNames('menuItem', action.danger && 'danger')}
              disabled={action.disabled}
              tabIndex={-1}
              onClick={() => choose(action)}
            >
              <span className="menuIcon">{action.icon}</span>
              <span className="menuLabel">{action.label}</span>
              {action.extra && (
                <span className="menuExtra">{action.extra}</span>
              )}
            </button>
          );
        })}
      </div>
    </>
  );
}

export default Menu;
