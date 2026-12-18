import type { RowData } from 'types';
import { toText } from 'types';
import type { FilterMap, GridColumn, ResolvedColumn, SortState } from './types';

export const DEFAULT_MIN_WIDTH = 60;
export const DEFAULT_MAX_WIDTH = 400;

const collator = new Intl.Collator(undefined, {
  numeric: true,
  sensitivity: 'base',
});

function isEmpty(value: unknown) {
  return value === null || value === undefined || value === '';
}

function toNumber(value: unknown): number | null {
  if (typeof value === 'number') return Number.isNaN(value) ? null : value;
  if (typeof value === 'string' && value.trim() !== '') {
    const number = Number(value);
    return Number.isNaN(number) ? null : number;
  }
  return null;
}

/**
 * Default sort order: numbers (or numeric strings) by value, dates by time,
 * everything else as text with natural ordering ("row2" before "row10").
 * Empty values always go last.
 */
export function compareValues(a: unknown, b: unknown): number {
  if (isEmpty(a) || isEmpty(b)) return Number(isEmpty(a)) - Number(isEmpty(b));
  const numberA = toNumber(a);
  const numberB = toNumber(b);
  if (numberA !== null && numberB !== null) return numberA - numberB;
  if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime();
  return collator.compare(toText(a), toText(b));
}

export function containsText(value: unknown, filterText: string): boolean {
  return toText(value).toLowerCase().includes(filterText.toLowerCase());
}

export function resolveColumns<T extends RowData>(
  columns: (GridColumn<T> | string)[],
  filterable: boolean,
): ResolvedColumn<T>[] {
  return columns.map((column) => {
    const definition: GridColumn<T> =
      typeof column === 'string' ? { key: column } : column;
    const { key } = definition;
    return {
      key,
      title: definition.title ?? key,
      width: definition.width,
      minWidth: definition.minWidth ?? DEFAULT_MIN_WIDTH,
      maxWidth: definition.maxWidth ?? DEFAULT_MAX_WIDTH,
      align: definition.align ?? 'left',
      sortable: definition.sortable ?? true,
      filterable: filterable && (definition.filterable ?? true),
      resizable: definition.resizable ?? true,
      getValue: definition.getValue ?? ((row: T) => row[key]),
      render: definition.render,
      headerStyle: definition.headerStyle,
      cellStyle: definition.cellStyle,
      compare: definition.compare ?? compareValues,
      filter: definition.filter ?? containsText,
    };
  });
}

/** Original indexes of the rows to show, in display order. */
export function getViewIndexes<T extends RowData>(
  data: T[],
  columns: ResolvedColumn<T>[],
  filterMap: FilterMap,
  sort: SortState | null,
): number[] {
  const activeFilters = columns.filter(
    (column) => column.filterable && filterMap[column.key],
  );
  const indexes: number[] = [];
  data.forEach((row, index) => {
    const matches = activeFilters.every((column) =>
      column.filter(column.getValue(row), filterMap[column.key], row),
    );
    if (matches) indexes.push(index);
  });
  const sortColumn = sort && columns.find((column) => column.key === sort.key);
  if (sort && sortColumn) {
    const sign = sort.direction === 'ascend' ? 1 : -1;
    return sortIndexes(indexes, data, sortColumn, sign);
  }
  return indexes;
}

/**
 * Sorts row positions by one column. Each value is read once and turned into
 * a sort key first (a sort compares about n·log n times: 20 million times for
 * a million rows). With the default compare, numbers and dates key by value,
 * and text keys by its rank among the distinct texts, so the rows are sorted
 * by a number with a radix sort and never compared one by one. The sort is
 * stable, so equal rows keep their original order.
 */
function sortIndexes<T extends RowData>(
  indexes: number[],
  data: T[],
  column: ResolvedColumn<T>,
  sign: number,
): number[] {
  const count = indexes.length;

  if (column.compare !== compareValues) {
    const order = Array.from({ length: count }, (_, position) => position);
    const values = indexes.map((index) => column.getValue(data[index]));
    order.sort((a, b) => sign * column.compare(values[a], values[b]));
    return order.map((position) => indexes[position]);
  }

  const values = indexes.map((index) => column.getValue(data[index]));
  const empty = new Uint8Array(count);
  const keys = new Float64Array(count);
  let numeric = true;
  let dates = true;
  for (let position = 0; position < count; position += 1) {
    const value = values[position];
    if (isEmpty(value)) {
      empty[position] = 1;
    } else {
      if (!(value instanceof Date)) dates = false;
      const number = toNumber(value);
      if (number === null) numeric = false;
      // `|| 0` turns -0 into 0, so the two sort as equal.
      else keys[position] = number || 0;
    }
  }
  if (dates) {
    values.forEach((value, position) => {
      if (!empty[position]) keys[position] = (value as Date).getTime();
    });
  } else if (!numeric) {
    // Mixed or text values: rank the distinct texts once with the
    // natural-order collator, then sort by rank.
    const texts = values.map((value) => (isEmpty(value) ? '' : toText(value)));
    const distinct = [...new Set(texts)].sort(collator.compare);
    const rank = new Map(distinct.map((text, index) => [text, index]));
    texts.forEach((text, position) => {
      keys[position] = rank.get(text) ?? 0;
    });
  }
  const filled: number[] = [];
  const blanks: number[] = [];
  for (let position = 0; position < count; position += 1) {
    (empty[position] ? blanks : filled).push(position);
  }
  const sorted = radixOrder(keys, filled, sign < 0);
  const result = new Array<number>(count);
  sorted.forEach((position, i) => {
    result[i] = indexes[position];
  });
  // Empty values go last in both directions, in their original order.
  blanks.forEach((position, i) => {
    result[sorted.length + i] = indexes[position];
  });
  return result;
}

const RADIX = 0x10000;

/**
 * Stable LSD radix sort of positions by their float key: four passes of 16
 * bits over the key's bits, so the cost grows linearly with the row count
 * (a million rows in tens of ms, where a comparison sort takes about a
 * second). The bits are flipped so that unsigned order equals numeric order;
 * flipping all of them again gives descending order, still stable.
 */
/* eslint-disable no-bitwise -- the radix sort works on the bits of the keys */
function radixOrder(
  keys: Float64Array,
  positions: number[],
  descending: boolean,
): Uint32Array {
  const count = positions.length;
  const words = new Uint32Array(keys.buffer);
  // Little-endian: word 2i is the low half of key i, 2i + 1 the high half.
  const low = new Uint32Array(count);
  const high = new Uint32Array(count);
  for (let i = 0; i < count; i += 1) {
    const position = positions[i];
    let hi = words[position * 2 + 1];
    let lo = words[position * 2];
    if (hi & 0x80000000) {
      hi = ~hi;
      lo = ~lo;
    } else {
      hi |= 0x80000000;
    }
    if (descending) {
      hi = ~hi;
      lo = ~lo;
    }
    high[i] = hi >>> 0;
    low[i] = lo >>> 0;
  }
  let order = new Uint32Array(count);
  for (let i = 0; i < count; i += 1) order[i] = i;
  let next = new Uint32Array(count);
  const counts = new Uint32Array(RADIX);
  const passes: [Uint32Array, number][] = [
    [low, 0],
    [low, 16],
    [high, 0],
    [high, 16],
  ];
  passes.forEach(([digits, shift]) => {
    counts.fill(0);
    for (let i = 0; i < count; i += 1) {
      counts[(digits[i] >>> shift) & 0xffff] += 1;
    }
    // A pass where every key has the same digit changes nothing.
    if (counts[(digits[0] >>> shift) & 0xffff] === count) return;
    let total = 0;
    for (let digit = 0; digit < RADIX; digit += 1) {
      const size = counts[digit];
      counts[digit] = total;
      total += size;
    }
    for (let i = 0; i < count; i += 1) {
      const item = order[i];
      const digit = (digits[item] >>> shift) & 0xffff;
      next[counts[digit]] = item;
      counts[digit] += 1;
    }
    [order, next] = [next, order];
  });
  for (let i = 0; i < count; i += 1) order[i] = positions[order[i]];
  return order;
}
/* eslint-enable no-bitwise */

/** Cycles a header click through ascend → descend → no sort. */
export function nextSort(
  current: SortState | null,
  key: string,
): SortState | null {
  if (!current || current.key !== key) return { key, direction: 'ascend' };
  if (current.direction === 'ascend') return { key, direction: 'descend' };
  return null;
}

let measureContext: CanvasRenderingContext2D | null | undefined;

/** Text width in px for a CSS font, measured on a shared canvas. */
export function measureTextWidth(text: string, font: string): number {
  if (measureContext === undefined) {
    measureContext = document.createElement('canvas').getContext('2d');
  }
  if (!measureContext) return text.length * 8;
  measureContext.font = font;
  return measureContext.measureText(text).width;
}

/** How many rows are sampled when measuring a column's content. */
const WIDTH_SAMPLE_SIZE = 500;
/** Cell padding plus room for the sort icon and resize handle. */
const CELL_EXTRA_WIDTH = 34;

export function measureColumnWidths<T extends RowData>(
  data: T[],
  columns: ResolvedColumn<T>[],
  font: string,
): number[] {
  const step = Math.max(1, Math.floor(data.length / WIDTH_SAMPLE_SIZE));
  return columns.map((column) => {
    if (column.width !== undefined) return column.width;
    let widest =
      typeof column.title === 'string' || typeof column.title === 'number'
        ? measureTextWidth(String(column.title), font)
        : 0;
    for (let index = 0; index < data.length; index += step) {
      const text = toText(column.getValue(data[index]));
      if (text) widest = Math.max(widest, measureTextWidth(text, font));
    }
    return Math.min(
      Math.max(Math.ceil(widest + CELL_EXTRA_WIDTH), column.minWidth),
      column.maxWidth,
    );
  });
}

let scrollbarSize: number | undefined;

/** Width of the browser's native scrollbar (0 for overlay scrollbars). */
export function getScrollbarSize(): number {
  if (scrollbarSize === undefined) {
    const outer = document.createElement('div');
    outer.style.cssText =
      'position:absolute;top:-9999px;width:100px;height:100px;overflow:scroll;';
    document.body.appendChild(outer);
    scrollbarSize = outer.offsetWidth - outer.clientWidth;
    document.body.removeChild(outer);
  }
  return scrollbarSize;
}
