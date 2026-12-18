export interface CellPosition {
  /** Column index. */
  x: number;
  /** Row index in the filtered rows. */
  y: number;
}

export interface CellRange {
  /** Where the selection started. */
  anchor: CellPosition;
  /** The opposite corner, moved by dragging or Shift+arrows. */
  focus: CellPosition;
}

export interface NormalizedRange {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

export function normalizeRange({ anchor, focus }: CellRange): NormalizedRange {
  return {
    left: Math.min(anchor.x, focus.x),
    right: Math.max(anchor.x, focus.x),
    top: Math.min(anchor.y, focus.y),
    bottom: Math.max(anchor.y, focus.y),
  };
}

export function isInRange(range: CellRange | null, x: number, y: number) {
  if (!range) return false;
  const { left, right, top, bottom } = normalizeRange(range);
  return x >= left && x <= right && y >= top && y <= bottom;
}

export function clampPosition(
  { x, y }: CellPosition,
  columnCount: number,
  rowCount: number,
): CellPosition {
  return {
    x: Math.min(Math.max(x, 0), Math.max(columnCount - 1, 0)),
    y: Math.min(Math.max(y, 0), Math.max(rowCount - 1, 0)),
  };
}
