import type { DragEvent } from 'react';

const MIME = 'application/x-basis104-column';

export type DropSide = 'before' | 'after';

/** Moves `from` next to `to`, on the given side. */
export function moveColumn<T extends string>(
  order: T[],
  from: T,
  to: T,
  side: DropSide,
): T[] {
  if (from === to) return order;
  const without = order.filter((key) => key !== from);
  const index = without.indexOf(to);
  if (index < 0 || !order.includes(from)) return order;
  without.splice(side === 'before' ? index : index + 1, 0, from);
  return without;
}

/** Keeps a saved order in step with the columns: drops removed keys, appends new ones. */
export function syncOrder<T extends string>(order: T[], keys: T[]): T[] {
  const present = new Set(keys);
  const kept = order.filter((key) => present.has(key));
  const keptSet = new Set(kept);
  const added = keys.filter((key) => !keptSet.has(key));
  const next = [...kept, ...added];
  return next.length === order.length && next.every((k, i) => k === order[i])
    ? order
    : next;
}

/**
 * Drag-and-drop props for one header. While dragging, the drop position is
 * shown with a data-drop attribute on the header cell (CSS draws the line), so
 * nothing re-renders until the drop, which calls onMove once.
 */
export function columnDragProps(
  key: string,
  onMove: (from: string, to: string, side: DropSide) => void,
  /** The element that shows the drop line; the dragged element by default. */
  cellSelector?: string,
) {
  const cellOf = (el: HTMLElement) =>
    (cellSelector ? el.closest<HTMLElement>(cellSelector) : null) ?? el;
  return {
    draggable: true,
    onDragStart(e: DragEvent<HTMLElement>) {
      // A drag that starts on a resize handle resizes; it never moves the column.
      if (
        (e.target as HTMLElement).closest(
          '.DragHandle, .gridResizeHandle, .vGridResizeHandle',
        )
      ) {
        e.preventDefault();
        return;
      }
      e.dataTransfer.setData(MIME, key);
      e.dataTransfer.effectAllowed = 'move';
      cellOf(e.currentTarget).dataset.dragging = 'true';
      clearMarksWhenDragEnds();
    },
    onDragOver(e: DragEvent<HTMLElement>) {
      if (!e.dataTransfer.types.includes(MIME)) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      const cell = cellOf(e.currentTarget);
      const rect = cell.getBoundingClientRect();
      const side: DropSide =
        e.clientX < rect.left + rect.width / 2 ? 'before' : 'after';
      if (cell.dataset.drop === side) return;
      // Only one drop line at a time, whatever events were missed.
      clearDropLines(cell);
      cell.dataset.drop = side;
    },
    onDragLeave(e: DragEvent<HTMLElement>) {
      const cell = cellOf(e.currentTarget);
      if (!cell.contains(e.relatedTarget as Node | null)) {
        delete cell.dataset.drop;
      }
    },
    onDrop(e: DragEvent<HTMLElement>) {
      const from = e.dataTransfer.getData(MIME);
      if (!from) return;
      e.preventDefault();
      const side = (cellOf(e.currentTarget).dataset.drop ??
        'before') as DropSide;
      clearAllMarks();
      if (from !== key) onMove(from, key, side);
    },
    onDragEnd() {
      clearAllMarks();
    },
  };
}

/** Removes every drop line except the one on `keep`. */
function clearDropLines(keep?: HTMLElement) {
  document.querySelectorAll<HTMLElement>('[data-drop]').forEach((el) => {
    if (el !== keep) el.removeAttribute('data-drop');
  });
}

function clearAllMarks() {
  clearDropLines();
  document.querySelectorAll<HTMLElement>('[data-dragging]').forEach((el) => {
    el.removeAttribute('data-dragging');
  });
}

/**
 * The marks are DOM attributes, not React state, so they must not outlive the
 * drag. A drop re-renders the header (cells can be reused for other columns or
 * unmounted), and a drag can end outside any header, so element events alone
 * can miss the clean-up. One listener on the window catches every ending.
 */
function clearMarksWhenDragEnds() {
  const end = () => {
    window.removeEventListener('dragend', end, true);
    window.removeEventListener('drop', end, true);
    // After the drop handlers have read the side.
    setTimeout(clearAllMarks);
  };
  window.addEventListener('dragend', end, true);
  window.addEventListener('drop', end, true);
}
