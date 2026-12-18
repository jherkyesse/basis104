import { useLayoutEffect, useRef } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import {
  IoArrowDownOutline,
  IoArrowUpOutline,
  IoBackspaceOutline,
  IoClipboardOutline,
  IoCopyOutline,
  IoCutOutline,
  IoTrashOutline,
} from 'react-icons/io5';
import Kbd from '../Kbd';
import { useLocale } from '../locale';
import type { LocaleMessages } from '../locale';

/** Row actions, handled by the Excel owner through onAction. */
export type ContextMenuAction =
  'insertRowAbove' | 'insertRowBelow' | 'deleteRows' | 'clearCells';

/** Everything the menu offers: clipboard actions are handled by the sheet. */
export type SheetMenuAction = ContextMenuAction | 'copy' | 'cut' | 'paste';

export interface ContextMenuState {
  open: boolean;
  left?: number;
  top?: number;
}

export interface ContextMenuProps extends ContextMenuState {
  /** Without editing, only Copy is enabled. */
  editable: boolean;
  onAction: (action: SheetMenuAction) => void;
  onClose: () => void;
}

interface MenuEntry {
  action: SheetMenuAction;
  label: (t: LocaleMessages) => string;
  icon: ReactNode;
  keys?: string[];
  danger?: boolean;
  /** Needs an editable sheet. */
  edits?: boolean;
  /** A divider before this item. */
  divider?: boolean;
}

const isMac =
  typeof navigator !== 'undefined' && /Mac|iP/.test(navigator.platform);
const mod = isMac ? '⌘' : 'Ctrl';

const entries: MenuEntry[] = [
  {
    action: 'copy',
    label: (t) => t.copy,
    icon: <IoCopyOutline />,
    keys: [mod, 'C'],
  },
  {
    action: 'cut',
    label: (t) => t.cut,
    icon: <IoCutOutline />,
    keys: [mod, 'X'],
    edits: true,
  },
  {
    action: 'paste',
    label: (t) => t.paste,
    icon: <IoClipboardOutline />,
    keys: [mod, 'V'],
    edits: true,
  },
  {
    action: 'insertRowAbove',
    label: (t) => t.insertRowAbove,
    icon: <IoArrowUpOutline />,
    edits: true,
    divider: true,
  },
  {
    action: 'insertRowBelow',
    label: (t) => t.insertRowBelow,
    icon: <IoArrowDownOutline />,
    edits: true,
  },
  {
    action: 'clearCells',
    label: (t) => t.clearCells,
    icon: <IoBackspaceOutline />,
    keys: ['Del'],
    edits: true,
    divider: true,
  },
  {
    action: 'deleteRows',
    label: (t) => t.deleteRows,
    icon: <IoTrashOutline />,
    edits: true,
    danger: true,
  },
];

/**
 * The sheet's right-click menu. Opening it moves focus to the first item;
 * arrows, Home and End move between items, Enter runs one, Escape closes.
 */
function ContextMenu({
  left,
  top,
  open,
  editable,
  onAction,
  onClose,
}: ContextMenuProps) {
  const { t } = useLocale();
  const menuRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const menu = menuRef.current;
    if (!open || !menu) return;
    // The top layer: above everything, never clipped by the sheet.
    if (!menu.matches(':popover-open')) menu.showPopover();
    // Keep the menu inside the viewport: shift it back by what overflows.
    // A menu taller than the viewport scrolls (max-height in CSS).
    menu.style.translate = '';
    const rect = menu.getBoundingClientRect();
    const dx = Math.min(window.innerWidth - 8 - rect.right, 0);
    const dy = Math.min(window.innerHeight - 8 - rect.bottom, 0);
    if (dx || dy) menu.style.translate = `${dx}px ${dy}px`;
    menu
      .querySelector<HTMLElement>('[role="menuitem"]:not([aria-disabled])')
      ?.focus();
  }, [open, left, top]);

  if (!open) return null;

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const items = Array.from(
      menuRef.current?.querySelectorAll<HTMLElement>(
        '[role="menuitem"]:not([aria-disabled])',
      ) ?? [],
    );
    const index = items.indexOf(document.activeElement as HTMLElement);
    let next = -1;
    if (e.key === 'ArrowDown') next = (index + 1) % items.length;
    else if (e.key === 'ArrowUp')
      next = (index - 1 + items.length) % items.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = items.length - 1;
    else if (e.key === 'Escape' || e.key === 'Tab') {
      e.preventDefault();
      e.stopPropagation();
      onClose();
      return;
    }
    if (next >= 0) {
      e.preventDefault();
      e.stopPropagation();
      items[next]?.focus();
    }
  }

  return (
    <div
      ref={menuRef}
      popover="manual"
      role="menu"
      aria-label={t.spreadsheet}
      tabIndex={-1}
      style={{ left, top }}
      className="contextMenu"
      onKeyDown={onKeyDown}
      // Right-clicking the menu itself does nothing.
      onContextMenu={(e) => e.preventDefault()}
    >
      {entries.map(({ action, label, icon, keys, danger, edits, divider }) => {
        const disabled = !!edits && !editable;
        return [
          divider && (
            <div
              key={`${action}-divider`}
              role="separator"
              className="contextMenuDivider"
            />
          ),
          <div
            key={action}
            role="menuitem"
            tabIndex={-1}
            className="contextMenuItem"
            data-danger={danger || undefined}
            aria-disabled={disabled || undefined}
            // Mouse down keeps focus in the sheet, so its blur handler does not close the menu first.
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              if (!disabled) onAction(action);
            }}
            onKeyDown={(e) => {
              if ((e.key === 'Enter' || e.key === ' ') && !disabled) {
                e.preventDefault();
                e.stopPropagation();
                onAction(action);
              }
            }}
          >
            <span className="contextMenuIcon" aria-hidden>
              {icon}
            </span>
            <span className="contextMenuLabel">{label(t)}</span>
            {keys && <Kbd keys={keys} className="contextMenuKeys" />}
          </div>,
        ];
      })}
    </div>
  );
}

export default ContextMenu;
