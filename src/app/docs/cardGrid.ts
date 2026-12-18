import type { CSSProperties } from 'react';

/** Columns for `count` cards so the last row is full, or has at least two. */
function wideColumns(count: number): number {
  if (count <= 4) return count;
  if (count % 4 === 0) return 4;
  if (count % 3 === 0) return 3;
  if (count % 4 >= 2) return 4;
  if (count % 3 >= 2) return 3;
  return 4;
}

/**
 * Inline style for a `.docsCols` grid of `count` cards: 4×2, 3×2, 3×3 and so
 * on on wide screens, two columns (three for an odd multiple of three) on
 * medium ones, one on phones. No card is left alone on its last row.
 */
export function cardGrid(count: number, oneRow = false): CSSProperties {
  if (oneRow)
    return {
      '--cols': count,
      '--cols-md': wideColumns(count),
    } as CSSProperties;
  const wide = wideColumns(count);
  let medium = Math.min(wide, 2);
  if (count % 2 !== 0) medium = count % 3 === 0 ? 3 : 1;
  return {
    '--cols': wide,
    '--cols-md': Math.min(medium, wide),
  } as CSSProperties;
}
