import {
  useDeferredValue,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import { AutoSizer, ScrollSync } from 'react-virtualized';
import { IoArrowRedo, IoArrowUndo } from 'react-icons/io5';
import type { RowData } from 'types';
import { toText } from 'types';
import Button from '../Button';
import { useLocale } from '../locale';
import {
  FALLBACK_FONT,
  measureExcelColumnWidths,
  OrderColumnWidthContext,
  RowHeightContext,
} from './config';
import { useCssLength } from '../useCssLength';
import { filterTiming, useTimedValue } from '../useTimedValue';
import { OrderGridBody, OrderGridHeader } from './OrderGrid';
import { moveColumn, syncOrder } from '../columnReorder';
import type { DropSide } from '../columnReorder';
import GridHeader from './GridHeader';
import type { HeaderStyle } from './GridHeader';
import GridBody from './GridBody';
import type { CellEdit } from './GridBody';
import { measureTextWidth } from '../Grid/utils';
import type { ContextMenuAction } from './ContextMenu';
import { normalizeRange } from './selection';
import type { CellRange } from './selection';

export type { HeaderStyle } from './GridHeader';

export interface ExcelProps {
  data?: RowData[];
  headerList?: string[];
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
  height?: number;
  headerStyleList?: HeaderStyle[];
  /** Drag a header's right edge to resize the column; double-click it to fit the text again. */
  resizable?: boolean;
  /** Called while a column is dragged, with its new width in px. */
  onColumnResize?: (header: string, width: number) => void;
  /** Receives the whole data set after an edit. Without it the sheet is read-only. */
  onChangeValue?: (data: RowData[]) => void;
  /** A row above the sheet with Undo and Redo buttons. */
  toolbar?: boolean;
  /** More controls at the end of the toolbar. */
  toolbarExtra?: ReactNode;
  /**
   * How many edits Undo can step back through. Ctrl+Z / Ctrl+Y work with or
   * without the toolbar; 0 turns history off.
   */
  historyLimit?: number;
  /** Drag a header onto another to move the column. */
  reorderable?: boolean;
  /** Called with the new column order after a header is dropped. */
  onColumnOrderChange?: (headerList: string[]) => void;
}

const NO_HEADERS: string[] = [];
const NO_STYLES: HeaderStyle[] = [];
/** Room beside the row number's digits for the cell border, in px. */
const ORDER_EXTRA_WIDTH = 2;

function Excel({
  data = [],
  headerList: headerListProp = NO_HEADERS,
  filterable = true,
  filterDebounce,
  filterThrottle,
  filterPlaceholder = true,
  height = 300,
  headerStyleList: headerStyleListProp = NO_STYLES,
  resizable = true,
  onColumnResize,
  onChangeValue,
  toolbar = false,
  toolbarExtra,
  historyLimit = 50,
  reorderable = false,
  onColumnOrderChange,
}: ExcelProps) {
  const { t } = useLocale();
  // ---- Column order: kept by field name. Everything below works on the
  // ordered list, so edits, filters and widths follow a moved column.
  const [savedOrder, setSavedOrder] = useState(headerListProp);
  const headerList = useMemo(
    () => syncOrder(savedOrder, headerListProp),
    [savedOrder, headerListProp],
  );
  const headerStyleList = useMemo(
    () =>
      headerStyleListProp.length === 0
        ? headerStyleListProp
        : headerList.map(
            (header) =>
              headerStyleListProp[headerListProp.indexOf(header)] ?? {},
          ),
    [headerList, headerListProp, headerStyleListProp],
  );
  function onMoveColumn(from: string, to: string, side: DropSide) {
    const next = moveColumn(headerList, from, to, side);
    if (next === headerList) return;
    setSavedOrder(next);
    onColumnOrderChange?.(next);
  }
  const containerRef = useRef<HTMLDivElement>(null);
  // Rows follow data-size and data-density.
  const rowHeight = useCssLength(containerRef, 'var(--row-height)', 24);
  const [filterMap, setFilterMap] = useState<Record<string, string>>({});
  // Typing in a filter stays responsive on large data sets; rows catch up.
  const deferredFilterMap = useDeferredValue(
    useTimedValue(
      filterMap,
      filterTiming(data.length, filterDebounce, filterThrottle),
    ),
  );
  const editable = !!onChangeValue;

  // ---- Column widths: measured on a canvas from a sample of the text --------
  const [font, setFont] = useState(FALLBACK_FONT);
  // No dependency list on purpose: the font comes from CSS (the font size
  // classes), which React can't track, so check after every render.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useLayoutEffect(() => {
    const sample =
      containerRef.current?.querySelector('.gridExcelCell') ??
      containerRef.current;
    if (!sample) return;
    const style = window.getComputedStyle(sample);
    const nextFont = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    if (nextFont !== font) setFont(nextFont);
  });
  // The row number column fits the largest row number, with the cell padding.
  const orderPadding = useCssLength(containerRef, 'var(--space-5)', 4);
  const orderColumnWidth = useMemo(() => {
    const digits = Math.max(2, String(data.length).length);
    const text = measureTextWidth('0'.repeat(digits), font);
    return Math.ceil(text + 2 * orderPadding + ORDER_EXTRA_WIDTH);
  }, [data.length, font, orderPadding]);
  const measuredWidths = useMemo(
    () =>
      measureExcelColumnWidths(
        data,
        headerList,
        font,
        headerStyleList.map(({ width }) =>
          typeof width === 'number' ? width : undefined,
        ),
      ),
    [data, headerList, font, headerStyleList],
  );
  // Widths set by dragging a header edge, by field name, so they survive
  // reordering and filtering.
  const [resizedWidths, setResizedWidths] = useState<Record<string, number>>(
    {},
  );
  const columnWidths = useMemo(
    () =>
      measuredWidths.map(
        (width, index) => resizedWidths[headerList[index]] ?? width,
      ),
    [measuredWidths, resizedWidths, headerList],
  );

  // Original indexes of the rows that pass every column filter.
  const visibleIndexes = useMemo(() => {
    const filters = Object.entries(deferredFilterMap)
      .filter(([, value]) => value)
      .map(([header, value]) => [header, value.toLowerCase()] as const);
    const indexes: number[] = [];
    data.forEach((row, index) => {
      const matches = filters.every(([header, value]) =>
        toText(row[header]).toLowerCase().includes(value),
      );
      if (matches) indexes.push(index);
    });
    return indexes;
  }, [data, deferredFilterMap]);
  const rows = useMemo(
    () => visibleIndexes.map((index) => data[index]),
    [data, visibleIndexes],
  );
  const rowNumbers = useMemo(
    () => visibleIndexes.map((index) => index + 1),
    [visibleIndexes],
  );

  // ---- History: whole data sets, by reference ------------------------------
  // Every edit already makes a new array that shares its untouched rows, so a
  // snapshot costs one array of references, never a copy of the rows.
  const [history, setHistory] = useState<{
    past: RowData[][];
    future: RowData[][];
  }>({ past: [], future: [] });
  const limit = Math.max(0, Math.floor(historyLimit));

  function commit(nextData: RowData[]) {
    if (limit > 0) {
      setHistory(({ past }) => ({
        past: [...past, data].slice(-limit),
        future: [],
      }));
    }
    onChangeValue?.(nextData);
  }
  function undo() {
    const previous = history.past[history.past.length - 1];
    if (!previous || !onChangeValue) return;
    setHistory(({ past, future }) => ({
      past: past.slice(0, -1),
      future: [data, ...future].slice(0, limit),
    }));
    onChangeValue(previous);
  }
  function redo() {
    const next = history.future[0];
    if (!next || !onChangeValue) return;
    setHistory(({ past, future }) => ({
      past: [...past, data].slice(-limit),
      future: future.slice(1),
    }));
    onChangeValue(next);
  }
  const canUndo = editable && history.past.length > 0;
  const canRedo = editable && history.future.length > 0;

  function onEditCell(rowIndex: number, columnIndex: number, value: string) {
    const originalIndex = visibleIndexes[rowIndex];
    if (originalIndex === undefined) return;
    const nextData = [...data];
    nextData[originalIndex] = {
      ...nextData[originalIndex],
      [headerList[columnIndex]]: value,
    };
    commit(nextData);
  }

  function onEditCells(edits: CellEdit[]) {
    const nextData = [...data];
    let changed = false;
    edits.forEach(({ rowIndex, columnIndex, value }) => {
      const originalIndex = visibleIndexes[rowIndex];
      const header = headerList[columnIndex];
      if (originalIndex === undefined || header === undefined) return;
      if (toText(nextData[originalIndex][header]) === value) return;
      nextData[originalIndex] = { ...nextData[originalIndex], [header]: value };
      changed = true;
    });
    if (changed) commit(nextData);
  }

  function onAction(action: ContextMenuAction, range: CellRange) {
    const { top, bottom, left, right } = normalizeRange(range);
    const selectedIndexes = visibleIndexes.slice(top, bottom + 1);
    const emptyRow = Object.fromEntries(
      headerList.map((header) => [header, '']),
    );
    const nextData = [...data];
    switch (action) {
      case 'insertRowAbove':
        nextData.splice(selectedIndexes[0] ?? 0, 0, emptyRow);
        break;
      case 'insertRowBelow': {
        const last = selectedIndexes[selectedIndexes.length - 1];
        nextData.splice(
          last === undefined ? data.length : last + 1,
          0,
          emptyRow,
        );
        break;
      }
      case 'deleteRows': {
        const removed = new Set(selectedIndexes);
        commit(nextData.filter((_, index) => !removed.has(index)));
        return;
      }
      case 'clearCells': {
        const cleared = Object.fromEntries(
          headerList.slice(left, right + 1).map((header) => [header, '']),
        );
        selectedIndexes.forEach((index) => {
          nextData[index] = { ...nextData[index], ...cleared };
        });
        break;
      }
      default:
        return;
    }
    commit(nextData);
  }

  const sheet = (
    <RowHeightContext.Provider value={rowHeight}>
      <OrderColumnWidthContext.Provider value={orderColumnWidth}>
        <div className="gridContainer" ref={containerRef}>
          <ScrollSync>
            {({ onScroll, scrollLeft, scrollTop }) => (
              <>
                <div className="orderExcelContainer">
                  <OrderGridHeader filterable={filterable} />
                  <OrderGridBody
                    rowNumbers={rowNumbers}
                    scrollTop={scrollTop}
                    height={height}
                  />
                </div>
                <AutoSizer disableHeight>
                  {({ width }) => {
                    const bodyWidth = width - orderColumnWidth;
                    return (
                      <>
                        <GridHeader
                          width={bodyWidth}
                          headerList={headerList}
                          headerStyleList={headerStyleList}
                          onMoveColumn={reorderable ? onMoveColumn : undefined}
                          columnWidths={columnWidths}
                          filterable={filterable}
                          filterMap={filterMap}
                          filterPlaceholder={filterPlaceholder}
                          onFilterChange={(header, value) =>
                            setFilterMap((current) => ({
                              ...current,
                              [header]: value,
                            }))
                          }
                          scrollLeft={scrollLeft}
                          resizable={resizable}
                          onColumnResize={(header, next) => {
                            setResizedWidths((current) => ({
                              ...current,
                              [header]: next,
                            }));
                            onColumnResize?.(header, next);
                          }}
                          onColumnReset={(header) =>
                            setResizedWidths(
                              ({ [header]: _removed, ...rest }) => rest,
                            )
                          }
                        />
                        <GridBody
                          rows={rows}
                          headerList={headerList}
                          columnWidths={columnWidths}
                          width={bodyWidth}
                          height={height}
                          editable={editable}
                          onScroll={onScroll}
                          onEditCell={onEditCell}
                          onEditCells={onEditCells}
                          onAction={onAction}
                          onUndo={limit > 0 ? undo : undefined}
                          onRedo={limit > 0 ? redo : undefined}
                        />
                      </>
                    );
                  }}
                </AutoSizer>
              </>
            )}
          </ScrollSync>
        </div>
      </OrderColumnWidthContext.Provider>
    </RowHeightContext.Provider>
  );
  if (!toolbar) return sheet;
  return (
    <div className="excel">
      <div className="excelToolbar" role="toolbar" aria-label={t.spreadsheet}>
        <Button
          outline
          className="excelToolbarButton"
          icon={<IoArrowUndo />}
          label={t.undo}
          title={`${t.undo} (Ctrl+Z)`}
          aria-keyshortcuts="Control+Z"
          disabled={!canUndo}
          onClick={undo}
        />
        <Button
          outline
          className="excelToolbarButton"
          icon={<IoArrowRedo />}
          label={t.redo}
          title={`${t.redo} (Ctrl+Y)`}
          aria-keyshortcuts="Control+Y Control+Shift+Z"
          disabled={!canRedo}
          onClick={redo}
        />
        <span className="excelToolbarStatus">
          {history.past.length}/{limit}
        </span>
        {toolbarExtra}
      </div>
      {sheet}
    </div>
  );
}

export default Excel;
