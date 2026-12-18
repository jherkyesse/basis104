import { useDeferredValue, useMemo, useRef, useState } from 'react';
import { AutoSizer } from 'react-virtualized';
import type { RowData } from 'types';
import { toText } from 'types';
import type { ColumnAlign } from '../Grid/types';
import { moveColumn, syncOrder } from '../columnReorder';
import { useCssLength } from '../useCssLength';
import { filterTiming, useTimedValue } from '../useTimedValue';
import type { DropSide } from '../columnReorder';
import TableRenderer, {
  resizeColumnWidthMap,
  SELECT_COLUMN_WIDTH,
} from './TableRenderer';
import type {
  ColumnWidthMap,
  TableBorder,
  TableColumnStyle,
} from './TableRenderer';

export type { TableBorder, TableColumnStyle } from './TableRenderer';

export interface TableProps {
  data?: RowData[];
  headerList: string[];
  height?: number;
  /** Per column: header text, background, color, fontWeight, fontStyle, align. */
  headerStyleList?: TableColumnStyle[];
  /** Row height in px. Defaults to the data-size and data-density row height. */
  rowHeight?: number;
  /** Header height in px. Defaults to one row, or two with `filterable`. */
  headerHeight?: number;
  /** Horizontal alignment of headers and cells; a column's `align` wins. */
  align?: ColumnAlign;
  /** Which lines to draw between cells. */
  bordered?: TableBorder;
  /** Shade every other row. */
  striped?: boolean;
  /** A filter input under each header: rows that contain the text stay. */
  filterable?: boolean;
  /**
   * Debounce, in ms, before filter text is applied. Defaults to 150 ms from
   * 50,000 rows and 0 below; set 0 to filter on every keystroke.
   */
  filterDebounce?: number;
  /**
   * Hint text in empty filter inputs: true shows the localized "Filter",
   * a string shows that text, false shows none.
   */
  filterPlaceholder?: boolean | string;
  /** Apply filter text at most once per this many ms while typing; wins over filterDebounce. */
  filterThrottle?: number;
  /** A checkbox column; Shift+click selects a range. */
  selectable?: boolean;
  /** Selected rows as indexes into `data`. Leave it out to let the table keep them. */
  selectedRows?: number[];
  onSelectionChange?: (indexes: number[], rows: RowData[]) => void;
  /** Drag a header onto another to move the column. */
  reorderable?: boolean;
  /** Called with the new column order after a header is dropped. */
  onColumnOrderChange?: (headerList: string[]) => void;
}

/**
 * Narrowest a column gets, in px. When the container is narrower than all
 * columns at this width (phones), the table keeps that width and scrolls
 * sideways instead of squeezing every column to a few pixels.
 */
const MIN_COLUMN_WIDTH = 72;

function createEvenWidthMap(headerList: string[]): ColumnWidthMap {
  return Object.fromEntries(
    headerList.map((header) => [header, 1 / headerList.length]),
  );
}

function Table({
  data = [],
  headerList,
  height = 500,
  headerStyleList,
  rowHeight: rowHeightProp,
  headerHeight,
  align = 'left',
  bordered = 'rows',
  striped = false,
  filterable = false,
  filterDebounce,
  filterThrottle,
  filterPlaceholder = true,
  selectable = false,
  selectedRows,
  onSelectionChange,
  reorderable = false,
  onColumnOrderChange,
}: TableProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const densityRowHeight = useCssLength(boxRef, 'var(--row-height)', 26);
  const rowHeight = rowHeightProp ?? densityRowHeight;
  // ---- Column order: kept by field name, in step with headerList -----------
  const [savedOrder, setSavedOrder] = useState(headerList);
  const columnOrder = useMemo(
    () => syncOrder(savedOrder, headerList),
    [savedOrder, headerList],
  );
  const orderedStyles = useMemo(
    () =>
      headerStyleList &&
      columnOrder.map(
        (header) => headerStyleList[headerList.indexOf(header)] ?? {},
      ),
    [columnOrder, headerList, headerStyleList],
  );
  function onMoveColumn(from: string, to: string, side: DropSide) {
    const next = moveColumn(columnOrder, from, to, side);
    if (next === columnOrder) return;
    setSavedOrder(next);
    onColumnOrderChange?.(next);
  }

  const [widthState, setWidthState] = useState(() => ({
    headerList,
    columnWidthMap: createEvenWidthMap(headerList),
  }));
  // Start over with even widths when the columns change.
  let { columnWidthMap } = widthState;
  if (widthState.headerList !== headerList) {
    columnWidthMap = createEvenWidthMap(headerList);
    setWidthState({ headerList, columnWidthMap });
  }
  // Widths when the current drag started. Each move is measured from here, so
  // clamping at the minimum width can't make the column drift from the mouse.
  const dragStartRef = useRef<{
    columnWidthMap: ColumnWidthMap;
    columnsWidth: number;
  } | null>(null);

  // ---- Filtering: typing stays responsive; rows catch up --------------------
  const [filterMap, setFilterMap] = useState<Record<string, string>>({});
  const deferredFilterMap = useDeferredValue(
    useTimedValue(
      filterMap,
      filterTiming(data.length, filterDebounce, filterThrottle),
    ),
  );
  const visibleIndexes = useMemo(() => {
    const filters = Object.entries(deferredFilterMap)
      .filter(([, value]) => value)
      .map(([header, value]) => [header, value.toLowerCase()] as const);
    const indexes: number[] = [];
    data.forEach((row, index) => {
      if (
        filters.every(([header, value]) =>
          toText(row[header]).toLowerCase().includes(value),
        )
      ) {
        indexes.push(index);
      }
    });
    return indexes;
  }, [data, deferredFilterMap]);
  const rows = useMemo(
    () => visibleIndexes.map((index) => data[index]),
    [data, visibleIndexes],
  );

  // ---- Selection, by index into `data` so it survives filtering --------------
  const [ownSelection, setOwnSelection] = useState<number[]>([]);
  const selection = selectedRows ?? ownSelection;
  const selectedSet = useMemo(() => new Set(selection), [selection]);
  const lastToggledRef = useRef<number | null>(null);
  function setSelection(next: Set<number>) {
    const indexes = [...next].sort((a, b) => a - b);
    if (selectedRows === undefined) setOwnSelection(indexes);
    onSelectionChange?.(
      indexes,
      indexes.map((index) => data[index]),
    );
  }
  function onToggleRow(viewIndex: number, checked: boolean, shiftKey: boolean) {
    const next = new Set(selectedSet);
    const last = lastToggledRef.current;
    const [from, to] =
      shiftKey && last !== null
        ? [Math.min(last, viewIndex), Math.max(last, viewIndex)]
        : [viewIndex, viewIndex];
    for (let i = from; i <= to; i += 1) {
      const index = visibleIndexes[i];
      if (index !== undefined) {
        if (checked) next.add(index);
        else next.delete(index);
      }
    }
    lastToggledRef.current = viewIndex;
    setSelection(next);
  }
  const selectedInView = useMemo(
    () => visibleIndexes.filter((index) => selectedSet.has(index)).length,
    [visibleIndexes, selectedSet],
  );
  function onToggleAll(checked: boolean) {
    const next = new Set(selectedSet);
    visibleIndexes.forEach((index) => {
      if (checked) next.add(index);
      else next.delete(index);
    });
    setSelection(next);
  }

  return (
    <div ref={boxRef} className="vTableScroll">
      <AutoSizer disableHeight>
        {({ width: boxWidth }) => {
          const width = Math.max(
            boxWidth,
            columnOrder.length * MIN_COLUMN_WIDTH +
              (selectable ? SELECT_COLUMN_WIDTH : 0),
          );
          return (
            <TableRenderer
              columnWidthMap={columnWidthMap}
              onResizeStart={(_, columnsWidth) => {
                dragStartRef.current = {
                  columnWidthMap,
                  columnsWidth: columnsWidth || width,
                };
              }}
              onResize={(dataKey, totalDeltaX) => {
                const start = dragStartRef.current;
                if (!start?.columnsWidth) return;
                setWidthState((state) => ({
                  ...state,
                  columnWidthMap: resizeColumnWidthMap(
                    start.columnWidthMap,
                    columnOrder,
                    dataKey,
                    totalDeltaX / start.columnsWidth,
                  ),
                }));
              }}
              onResizeEnd={() => {
                dragStartRef.current = null;
              }}
              width={width}
              height={height}
              rows={rows}
              headerList={columnOrder}
              headerStyleList={orderedStyles}
              onMoveColumn={reorderable ? onMoveColumn : undefined}
              rowHeight={rowHeight}
              headerHeight={
                headerHeight ?? (filterable ? rowHeight * 2 : rowHeight)
              }
              align={align}
              bordered={bordered}
              striped={striped}
              filterable={filterable}
              filterMap={filterMap}
              filterPlaceholder={filterPlaceholder}
              onFilterChange={(header, value) =>
                setFilterMap((current) => ({ ...current, [header]: value }))
              }
              selectable={selectable}
              isRowSelected={(viewIndex) =>
                selectedSet.has(visibleIndexes[viewIndex] ?? -1)
              }
              onToggleRow={onToggleRow}
              allSelected={
                visibleIndexes.length > 0 &&
                selectedInView === visibleIndexes.length
              }
              someSelected={selectedInView > 0}
              onToggleAll={onToggleAll}
            />
          );
        }}
      </AutoSizer>
    </div>
  );
}

export default Table;
