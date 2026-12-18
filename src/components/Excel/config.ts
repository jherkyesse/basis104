import { createContext } from 'react';
import type { RowData } from 'types';
import { toText } from 'types';
import { measureTextWidth } from '../Grid/utils';

/**
 * Row height in px. Excel measures it from data-size and data-density
 * (--row-height) and shares it with its grids.
 */
export const RowHeightContext = createContext(24);
export const minColumnWidth = 60;
export const maxColumnWidth = 500;
/**
 * Width of the row number column in px. Excel sizes it for the largest row
 * number (1,000,000 needs 7 digits) and shares it with its grids.
 */
export const OrderColumnWidthContext = createContext(32);
export const contextMenuIconSize = 18;

/** Used until the cells' real font has been read from CSS. */
export const FALLBACK_FONT = '400 14px sans-serif';

/** How many rows are sampled per column; the cost does not grow with the data. */
const WIDTH_SAMPLE_SIZE = 500;
/** Cell padding (5px each side) plus the border, with a little slack. */
const CELL_EXTRA_WIDTH = 16;

/**
 * Column widths from the header text and a sample of the cell text, measured on
 * a canvas. Nothing is rendered or laid out to find them, unlike CellMeasurer,
 * which has to put every row of an unmeasured column in the DOM.
 */
export function measureExcelColumnWidths(
  data: RowData[],
  headerList: string[],
  font: string,
  fixedWidths: (number | undefined)[] = [],
): number[] {
  const step = Math.max(1, Math.floor(data.length / WIDTH_SAMPLE_SIZE));
  return headerList.map((header, columnIndex) => {
    const fixed = fixedWidths[columnIndex];
    if (fixed !== undefined) return fixed;
    let widest = measureTextWidth(header, font);
    for (let index = 0; index < data.length; index += step) {
      const text = toText(data[index][header]);
      if (text) widest = Math.max(widest, measureTextWidth(text, font));
    }
    return Math.min(
      Math.max(Math.ceil(widest + CELL_EXTRA_WIDTH), minColumnWidth),
      maxColumnWidth,
    );
  });
}
