import {
  useCallback,
  useDeferredValue,
  useEffect,
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type {
  CSSProperties,
  KeyboardEvent,
  MouseEvent,
  ReactNode,
  Ref,
} from 'react';
import { AutoSizer, MultiGrid } from 'react-virtualized';
import type { GridCellProps, SectionRenderedParams } from 'react-virtualized';
import type { RowData } from 'types';
import { toText } from 'types';
import classNames from 'utils/classNames';
import Checkbox from '../Checkbox';
import { columnDragProps, moveColumn, syncOrder } from '../columnReorder';
import type { DropSide } from '../columnReorder';
import HeaderCell from './HeaderCell';
import type {
  FilterMap,
  GridColumn,
  GridHandle,
  ResolvedColumn,
  SortState,
} from './types';
import {
  getScrollbarSize,
  getViewIndexes,
  measureColumnWidths,
  measureTextWidth,
  nextSort,
  resolveColumns,
} from './utils';
import { useLocale } from '../locale';
import { useCssLength } from '../useCssLength';
import { filterTiming, useTimedValue } from '../useTimedValue';

export type {
  ColumnAlign,
  FilterMap,
  GridColumn,
  GridHandle,
  SortDirection,
  SortState,
} from './types';

const SELECT_COLUMN_WIDTH = 40;
/** Room beside the row number's digits for borders and rounding, in px. */
const ROW_NUMBER_EXTRA_WIDTH = 4;
const FALLBACK_FONT = '13px sans-serif';
const EMPTY_COLUMNS: string[] = [];

export interface GridProps<T extends RowData = RowData> {
  data?: T[];
  /** Column definitions; plain strings are shorthand for `{ key }`. */
  columns?: (GridColumn<T> | string)[];
  /** Older way to list columns by key; used when `columns` is not given. */
  headerList?: string[];
  /** Height of the scrolling body in px (headers and footer are extra). */
  height?: number;
  /** Row height in px. Defaults to the data-size and data-density row height. */
  rowHeight?: number;
  /** Header row height in px; defaults to rowHeight. */
  headerHeight?: number;
  /** Rows rendered beyond the visible area, for smoother scrolling. */
  overscanRowCount?: number;
  striped?: boolean;
  className?: string;
  /** Shows a filter input under each header. */
  filterable?: boolean;
  /** Shows a checkbox column. Selection is stored in each row's `selectKey` field. */
  selectable?: boolean;
  selectKey?: string;
  /** Called with the whole data set (selection flags updated) and the selected rows. */
  onSelect?: (data: T[], selectedRows: T[]) => void;
  showRowNumber?: boolean;
  /** Data columns pinned on the left while scrolling horizontally. */
  fixedColumnCount?: number;
  /** Shows row counts, the selection count and a clear-filters button. */
  showFooter?: boolean;
  /** Controlled sort; pass null for "no sort". */
  sort?: SortState | null;
  defaultSort?: SortState | null;
  onSortChange?: (sort: SortState | null) => void;
  onFilterChange?: (filters: FilterMap) => void;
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
  onRowClick?: (row: T, index: number) => void;
  /** Also called when Enter is pressed on the active row. */
  onRowDoubleClick?: (row: T, index: number) => void;
  /** Infinite loading: more rows can be fetched. */
  hasMore?: boolean;
  loading?: boolean;
  /** Called when the user scrolls within `loadMoreThreshold` rows of the end. */
  onLoadMore?: () => void;
  loadMoreThreshold?: number;
  emptyText?: ReactNode;
  /** Drag a header onto another to move the column. */
  reorderable?: boolean;
  /** Called with the column keys in their new order after a header is dropped. */
  onColumnOrderChange?: (keys: string[]) => void;
  ref?: Ref<GridHandle<T>>;
}

interface LeadingColumn {
  kind: 'select' | 'rowNumber';
  width: number;
}

function Grid<T extends RowData = RowData>({
  data: dataProp,
  columns,
  headerList,
  height = 300,
  rowHeight: rowHeightProp,
  headerHeight: headerHeightProp,
  overscanRowCount = 10,
  striped = true,
  className,
  filterable = false,
  selectable = false,
  selectKey = 'select',
  onSelect,
  showRowNumber = false,
  fixedColumnCount = 0,
  showFooter = false,
  sort: sortProp,
  defaultSort = null,
  onSortChange,
  onFilterChange,
  filterDebounce,
  filterThrottle,
  filterPlaceholder = true,
  onRowClick,
  onRowDoubleClick,
  hasMore = false,
  loading = false,
  onLoadMore,
  loadMoreThreshold = 10,
  emptyText,
  reorderable = false,
  onColumnOrderChange,
  ref,
}: GridProps<T>) {
  const { t } = useLocale();
  const filterHint =
    filterPlaceholder === true ? t.filter : filterPlaceholder || undefined;
  const data = useMemo(() => dataProp ?? [], [dataProp]);
  const containerRef = useRef<HTMLDivElement>(null);
  // Without a rowHeight prop, rows follow data-size and data-density.
  const densityRowHeight = useCssLength(containerRef, 'var(--row-height)', 26);
  const rowHeight = rowHeightProp ?? densityRowHeight;
  const headerHeight = headerHeightProp ?? rowHeight;
  const multiGridRef = useRef<MultiGrid>(null);

  // ---- Columns -------------------------------------------------------------
  const columnInput = columns ?? headerList ?? EMPTY_COLUMNS;
  const baseColumns: ResolvedColumn<T>[] = useMemo(
    () => resolveColumns(columnInput, filterable),
    [columnInput, filterable],
  );
  // Order set by dragging headers, by column key; empty until the first move.
  const [savedOrder, setSavedOrder] = useState<string[]>([]);
  const resolvedColumns: ResolvedColumn<T>[] = useMemo(() => {
    if (savedOrder.length === 0) return baseColumns;
    const byKey = new Map(baseColumns.map((column) => [column.key, column]));
    return syncOrder(
      savedOrder,
      baseColumns.map((column) => column.key),
    ).flatMap((key) => byKey.get(key) ?? []);
  }, [baseColumns, savedOrder]);
  function moveDataColumn(from: string, to: string, side: DropSide) {
    const keys = resolvedColumns.map((column) => column.key);
    const next = moveColumn(keys, from, to, side);
    if (next === keys) return;
    setSavedOrder(next);
    onColumnOrderChange?.(next);
  }
  // ---- Cell font, for measuring text widths ------------------------------------
  const [font, setFont] = useState(FALLBACK_FONT);
  // No dependency list on purpose: the font comes from CSS (theme and font size
  // classes), which React can't track, so check after every render.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useLayoutEffect(() => {
    // Measure with the font the cells really use; it follows the font size setting.
    const sample =
      containerRef.current?.querySelector('.vGridBodyCell') ??
      containerRef.current;
    if (!sample) return;
    const style = window.getComputedStyle(sample);
    const nextFont = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    if (nextFont !== font) setFont(nextFont);
  });
  // The row number column fits the widest number: 1,000,000 needs 7 digits.
  const cellPaddingX = useCssLength(containerRef, 'var(--cell-padding-x)', 6);
  const rowNumberWidth = useMemo(() => {
    const digits = Math.max(2, String(data.length).length);
    const text = measureTextWidth('0'.repeat(digits), font);
    return Math.ceil(text + 2 * cellPaddingX + ROW_NUMBER_EXTRA_WIDTH);
  }, [data.length, font, cellPaddingX]);
  const leadingColumns = useMemo(() => {
    const list: LeadingColumn[] = [];
    if (selectable) list.push({ kind: 'select', width: SELECT_COLUMN_WIDTH });
    if (showRowNumber) list.push({ kind: 'rowNumber', width: rowNumberWidth });
    return list;
  }, [selectable, showRowNumber, rowNumberWidth]);
  const leadingCount = leadingColumns.length;
  const pinnedCount =
    leadingCount + Math.min(fixedColumnCount, resolvedColumns.length);

  // ---- Sorting and filtering ---------------------------------------------
  const [innerSort, setInnerSort] = useState<SortState | null>(defaultSort);
  const sort = sortProp === undefined ? innerSort : sortProp;
  const [filterMap, setFilterMap] = useState<FilterMap>({});
  // Typing stays responsive on large data sets: filter text is debounced (or
  // throttled), then applied in a low-priority render.
  const deferredFilterMap = useDeferredValue(
    useTimedValue(
      filterMap,
      filterTiming(data.length, filterDebounce, filterThrottle),
    ),
  );
  const hasFilters = Object.values(filterMap).some(Boolean);

  const viewIndexes = useMemo(
    () => getViewIndexes(data, resolvedColumns, deferredFilterMap, sort),
    [data, resolvedColumns, deferredFilterMap, sort],
  );
  // Position of each original row in the view, or -1 when filtered out.
  const viewPositions = useMemo(() => {
    const positions = new Int32Array(data.length).fill(-1);
    viewIndexes.forEach((dataIndex, position) => {
      positions[dataIndex] = position;
    });
    return positions;
  }, [data.length, viewIndexes]);
  const viewCount = viewIndexes.length;

  function applySort(next: SortState | null) {
    if (sortProp === undefined) setInnerSort(next);
    onSortChange?.(next);
  }
  function applyFilters(next: FilterMap) {
    setFilterMap(next);
    onFilterChange?.(next);
  }

  // ---- Active row, hover and scrolling -----------------------------------
  // Kept as an original data index so it survives sorting and filtering.
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activePosition =
    activeIndex !== null && activeIndex < data.length
      ? viewPositions[activeIndex]
      : -1;
  // Hovering a row writes one CSS rule instead of setting state: a row's cells
  // live in up to four inner grids, and re-rendering all of them on every mouse
  // move is the most expensive thing this grid could do.
  const gridId = useId();
  const hoverStyleRef = useRef<HTMLStyleElement>(null);
  const hoverPositionRef = useRef(-1);
  function setHoverPosition(position: number) {
    if (hoverPositionRef.current === position) return;
    hoverPositionRef.current = position;
    const style = hoverStyleRef.current;
    if (!style) return;
    style.textContent =
      position < 0
        ? ''
        : `[data-vgrid="${CSS.escape(gridId)}"] .vGridRow[data-row="${position}"]:not(.selected):not(.active){background:var(--border-color)}`;
  }
  // A new object per request, so asking for the same row twice still scrolls.
  const [scrollRequest, setScrollRequest] = useState<{
    position: number;
  } | null>(null);
  function scrollToPosition(position: number) {
    setScrollRequest({ position });
  }

  function activatePosition(position: number) {
    if (!viewCount) return;
    const clamped = Math.min(Math.max(position, 0), viewCount - 1);
    setActiveIndex(viewIndexes[clamped]);
    scrollToPosition(clamped);
  }

  // ---- Selection ----------------------------------------------------------
  const isSelected = useCallback(
    (row: T | undefined) => !!row && row[selectKey] === true,
    [selectKey],
  );
  const selectedVisibleCount = useMemo(
    () =>
      selectable
        ? viewIndexes.reduce(
            (count, index) => count + Number(isSelected(data[index])),
            0,
          )
        : 0,
    [selectable, viewIndexes, data, isSelected],
  );
  const selectedTotalCount = useMemo(
    () =>
      selectable
        ? data.reduce((count, row) => count + Number(isSelected(row)), 0)
        : 0,
    [selectable, data, isSelected],
  );
  const anchorRef = useRef<number | null>(null);

  function emitSelection(changes: Map<number, boolean>) {
    if (!onSelect || !changes.size) return;
    const nextData = data.map((row, index) =>
      changes.has(index) && isSelected(row) !== changes.get(index)
        ? { ...row, [selectKey]: changes.get(index) }
        : row,
    );
    onSelect(
      nextData,
      nextData.filter((row) => isSelected(row)),
    );
  }

  function toggleRow(dataIndex: number, checked: boolean, shiftKey: boolean) {
    const changes = new Map<number, boolean>();
    const anchorPosition =
      anchorRef.current === null ? -1 : viewPositions[anchorRef.current];
    const position = viewPositions[dataIndex];
    if (shiftKey && anchorPosition >= 0 && position >= 0) {
      // Shift+click sets every row between the last clicked row and this one.
      const start = Math.min(anchorPosition, position);
      const end = Math.max(anchorPosition, position);
      for (let p = start; p <= end; p += 1)
        changes.set(viewIndexes[p], checked);
    } else {
      changes.set(dataIndex, checked);
    }
    anchorRef.current = dataIndex;
    emitSelection(changes);
  }

  function toggleAllVisible() {
    const checked = selectedVisibleCount < viewCount;
    emitSelection(new Map(viewIndexes.map((index) => [index, checked])));
  }

  // ---- Column widths --------------------------------------------------------
  const autoWidths = useMemo(
    () => measureColumnWidths(data, resolvedColumns, font),
    [data, resolvedColumns, font],
  );
  const [resizedWidths, setResizedWidths] = useState<Record<string, number>>(
    {},
  );
  const dataWidths = useMemo(
    () =>
      resolvedColumns.map(
        (column, index) => resizedWidths[column.key] ?? autoWidths[index],
      ),
    [resolvedColumns, resizedWidths, autoWidths],
  );

  function resizeColumn(column: ResolvedColumn<T>, width: number) {
    const clamped = Math.round(
      Math.min(
        Math.max(width, column.minWidth),
        Math.max(column.maxWidth, 1000),
      ),
    );
    setResizedWidths((current) =>
      current[column.key] === clamped
        ? current
        : { ...current, [column.key]: clamped },
    );
  }

  // ---- Infinite loading -----------------------------------------------------
  const showLoaderRow = hasMore || loading;
  const requestedForLength = useRef(-1);
  const onSectionRendered = useCallback(
    ({ rowStopIndex }: SectionRenderedParams) => {
      if (!hasMore || loading || !onLoadMore) return;
      if (rowStopIndex < viewCount - loadMoreThreshold) return;
      // Ask once per data length so fast scrolling doesn't fire repeated requests.
      if (requestedForLength.current === data.length) return;
      requestedForLength.current = data.length;
      onLoadMore();
    },
    [hasMore, loading, onLoadMore, viewCount, loadMoreThreshold, data.length],
  );
  useEffect(() => {
    // If a request finished without adding rows, allow asking again.
    if (!loading) requestedForLength.current = -1;
  }, [loading]);

  // ---- Imperative API -------------------------------------------------------
  useImperativeHandle(ref, () => ({
    scrollToRow: scrollToPosition,
    scrollToTop: () => scrollToPosition(0),
    clearFilters: () => applyFilters({}),
    clearSort: () => applySort(null),
    getVisibleRows: () => viewIndexes.map((index) => data[index]),
    getSelectedRows: () => data.filter((row) => isSelected(row)),
    focus: () => containerRef.current?.focus(),
  }));

  // ---- Keyboard -------------------------------------------------------------
  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    // Leave typing in the filter inputs alone.
    if ((e.target as HTMLElement).closest('input, textarea, button')) return;
    const page = Math.max(Math.floor(height / rowHeight) - 1, 1);
    const current = activePosition;
    switch (e.key) {
      case 'ArrowDown':
        activatePosition(current < 0 ? 0 : current + 1);
        break;
      case 'ArrowUp':
        activatePosition(current < 0 ? 0 : current - 1);
        break;
      case 'PageDown':
        activatePosition(current + page);
        break;
      case 'PageUp':
        activatePosition(current - page);
        break;
      case 'Home':
        activatePosition(0);
        break;
      case 'End':
        activatePosition(viewCount - 1);
        break;
      case ' ':
        if (!selectable || activeIndex === null || current < 0) return;
        toggleRow(activeIndex, !isSelected(data[activeIndex]), e.shiftKey);
        break;
      case 'a':
        if (!selectable || !(e.ctrlKey || e.metaKey)) return;
        emitSelection(new Map(viewIndexes.map((index) => [index, true])));
        break;
      case 'Enter':
        if (activeIndex === null || current < 0) return;
        onRowDoubleClick?.(data[activeIndex], activeIndex);
        break;
      case 'Escape':
        setActiveIndex(null);
        break;
      default:
        return;
    }
    e.preventDefault();
  }

  // ---- Rendering ------------------------------------------------------------
  const fixedRowCount = filterable ? 2 : 1;
  const headerRowsHeight = headerHeight * fixedRowCount;
  const bodyRowCount = viewCount + Number(showLoaderRow);
  // Read through a ref: more rows (infinite loading) or a filter must not run
  // the effect again and pull the view back to the last requested row.
  const bodyRowCountRef = useRef(bodyRowCount);
  bodyRowCountRef.current = bodyRowCount;
  useLayoutEffect(() => {
    if (!scrollRequest) return;
    // MultiGrid keeps its own scroll state and ignores a reset scrollToRow, so
    // scroll the body grid's DOM node; its scroll event syncs the other grids.
    const body =
      containerRef.current?.querySelector<HTMLElement>('.vGridBottomRight');
    if (!body) return;
    // Past the browser's element-height limit react-virtualized scales the
    // real scroll range down, so row offsets and scrollTop differ by a factor.
    const { clientHeight, scrollHeight } = body;
    const virtualHeight = bodyRowCountRef.current * rowHeight;
    const scale =
      virtualHeight > scrollHeight + 1 && virtualHeight > clientHeight
        ? (scrollHeight - clientHeight) / (virtualHeight - clientHeight)
        : 1;
    const viewTop = body.scrollTop / scale;
    const top = scrollRequest.position * rowHeight;
    let next = viewTop;
    if (top < viewTop) {
      next = top;
    } else if (top + rowHeight > viewTop + clientHeight) {
      next = top + rowHeight - clientHeight;
    }
    if (next !== viewTop) body.scrollTop = next * scale;
  }, [scrollRequest, rowHeight]);
  const totalColumnCount = leadingCount + resolvedColumns.length;

  function renderLeadingCell(
    column: LeadingColumn,
    rowIndex: number,
    rowClassName: string,
    { key, style }: GridCellProps,
  ) {
    const cellClassName = classNames(
      'vGridCell vGridLeadingCell',
      rowClassName,
      leadingColumns[leadingColumns.length - 1] === column &&
        pinnedCount === leadingCount &&
        'fixedEdge',
    );
    if (rowIndex === 0) {
      return (
        <div
          key={key}
          style={style}
          role="columnheader"
          className={classNames(cellClassName, 'vGridHeaderCell')}
        >
          {column.kind === 'select' ? (
            <Checkbox
              checked={viewCount > 0 && selectedVisibleCount === viewCount}
              indeterminate={
                selectedVisibleCount > 0 && selectedVisibleCount < viewCount
              }
              disabled={!viewCount || !onSelect}
              onChange={toggleAllVisible}
            />
          ) : (
            '#'
          )}
        </div>
      );
    }
    if (rowIndex < fixedRowCount) {
      return (
        <div
          key={key}
          style={style}
          className={classNames(cellClassName, 'vGridFilterCell')}
        />
      );
    }
    const position = rowIndex - fixedRowCount;
    const dataIndex = viewIndexes[position];
    if (dataIndex === undefined) {
      return <div key={key} style={style} className={cellClassName} />;
    }
    return (
      <div
        key={key}
        style={style}
        role="gridcell"
        className={cellClassName}
        data-row={position}
      >
        {column.kind === 'select' ? (
          <Checkbox
            checked={isSelected(data[dataIndex])}
            disabled={!onSelect}
            onChange={(checked, shiftKey) =>
              toggleRow(dataIndex, checked, shiftKey)
            }
          />
        ) : (
          position + 1
        )}
      </div>
    );
  }

  function renderDataCell(
    column: ResolvedColumn<T>,
    columnIndex: number,
    rowIndex: number,
    rowClassName: string,
    { key, style }: GridCellProps,
  ) {
    const isFixedEdge =
      pinnedCount > leadingCount && columnIndex === pinnedCount - 1;
    const dataColumnIndex = columnIndex - leadingCount;
    if (rowIndex === 0) {
      return (
        <HeaderCell
          key={key}
          style={
            column.headerStyle ? { ...style, ...column.headerStyle } : style
          }
          title={column.title}
          align={column.align}
          sortable={column.sortable}
          resizable={column.resizable}
          isFixedEdge={isFixedEdge}
          width={dataWidths[dataColumnIndex]}
          sortDirection={sort?.key === column.key ? sort.direction : null}
          onSort={() => applySort(nextSort(sort, column.key))}
          onResize={(width) => resizeColumn(column, width)}
          onResizeEnd={() => containerRef.current?.focus()}
          dragProps={
            reorderable
              ? columnDragProps(column.key, moveDataColumn)
              : undefined
          }
        />
      );
    }
    if (rowIndex < fixedRowCount) {
      return (
        <div
          key={key}
          style={style}
          className={classNames(
            'vGridCell vGridFilterCell',
            isFixedEdge && 'fixedEdge',
          )}
        >
          {column.filterable && (
            <input
              aria-label={t.filterColumn(toText(column.title) || column.key)}
              value={filterMap[column.key] ?? ''}
              placeholder={filterHint}
              onChange={(e) =>
                applyFilters({ ...filterMap, [column.key]: e.target.value })
              }
              onKeyDown={(e) => {
                if (e.key === 'Escape')
                  applyFilters({ ...filterMap, [column.key]: '' });
              }}
            />
          )}
        </div>
      );
    }
    const position = rowIndex - fixedRowCount;
    const dataIndex = viewIndexes[position];
    const cellClassName = classNames(
      'vGridCell vGridBodyCell',
      `align-${column.align}`,
      rowClassName,
      isFixedEdge && 'fixedEdge',
    );
    if (dataIndex === undefined) {
      // The blank row at the end while more rows can be loaded; the
      // "Loading more" strip below spans the whole body instead of one cell.
      return (
        <div
          key={key}
          style={style}
          className={classNames(cellClassName, 'vGridLoaderCell')}
        />
      );
    }
    const row = data[dataIndex];
    const value = column.getValue(row);
    const ownStyle =
      typeof column.cellStyle === 'function'
        ? column.cellStyle(value, row)
        : column.cellStyle;
    return (
      <div
        key={key}
        style={ownStyle ? { ...style, ...ownStyle } : style}
        role="gridcell"
        className={cellClassName}
        title={column.render ? undefined : toText(value)}
        data-row={position}
      >
        {column.render ? column.render(value, row, dataIndex) : toText(value)}
      </div>
    );
  }

  function cellRenderer(props: GridCellProps) {
    const { columnIndex, rowIndex } = props;
    let rowClassName = '';
    const position = rowIndex - fixedRowCount;
    const dataIndex = position >= 0 ? viewIndexes[position] : undefined;
    if (dataIndex !== undefined) {
      rowClassName = classNames(
        'vGridRow',
        striped && position % 2 === 1 && 'striped',
        position === activePosition && 'active',
        selectable && isSelected(data[dataIndex]) && 'selected',
      );
    }
    return columnIndex < leadingCount
      ? renderLeadingCell(
          leadingColumns[columnIndex],
          rowIndex,
          rowClassName,
          props,
        )
      : renderDataCell(
          resolvedColumns[columnIndex - leadingCount],
          columnIndex,
          rowIndex,
          rowClassName,
          props,
        );
  }

  // Row mouse events are delegated to the container: cells carry `data-row`, so
  // no cell needs handlers of its own. Keyboard support is in onKeyDown.
  function rowPositionOf(e: MouseEvent) {
    const cell = (e.target as Element).closest<HTMLElement>('[data-row]');
    return cell ? Number(cell.dataset.row) : -1;
  }
  function onRowMouseOver(e: MouseEvent) {
    setHoverPosition(rowPositionOf(e));
  }
  function onRowClickDelegated(e: MouseEvent) {
    const dataIndex = viewIndexes[rowPositionOf(e)];
    if (dataIndex === undefined) return;
    setActiveIndex(dataIndex);
    onRowClick?.(data[dataIndex], dataIndex);
  }
  function onRowDoubleClickDelegated(e: MouseEvent) {
    const dataIndex = viewIndexes[rowPositionOf(e)];
    if (dataIndex === undefined) return;
    onRowDoubleClick?.(data[dataIndex], dataIndex);
  }

  return (
    <div
      className={classNames('vGrid', className)}
      data-vgrid={gridId}
      style={{ '--vgrid-row-height': `${rowHeight}px` } as CSSProperties}
    >
      <style ref={hoverStyleRef} />
      {/* The container takes keyboard focus; cells are virtualized and come and go. */}
      <div
        ref={containerRef}
        role="grid"
        aria-rowcount={viewCount + fixedRowCount}
        aria-colcount={totalColumnCount}
        tabIndex={0}
        className="vGridViewport"
        onKeyDown={onKeyDown}
        // Hover is only a visual highlight; the keyboard has its own active row.
        // eslint-disable-next-line jsx-a11y/mouse-events-have-key-events
        onMouseOver={onRowMouseOver}
        onMouseLeave={() => setHoverPosition(-1)}
        onClick={onRowClickDelegated}
        onDoubleClick={onRowDoubleClickDelegated}
      >
        <AutoSizer disableHeight>
          {({ width }) => {
            const leadingWidth = leadingColumns.reduce(
              (sum, column) => sum + column.width,
              0,
            );
            const contentWidth =
              leadingWidth + dataWidths.reduce((sum, w) => sum + w, 0);
            const hasVerticalScrollbar = bodyRowCount * rowHeight > height;
            const available =
              width - (hasVerticalScrollbar ? getScrollbarSize() : 0) - 2;
            // Fill the available width by giving the last column the leftover space.
            const extra = Math.max(available - contentWidth, 0);
            const widths = [
              ...leadingColumns.map((column) => column.width),
              ...dataWidths.map((w, index) =>
                index === dataWidths.length - 1 ? w + extra : w,
              ),
            ];
            return (
              <GridSurface
                multiGridRef={multiGridRef}
                width={width}
                height={headerRowsHeight + height}
                widths={widths}
                rowCount={fixedRowCount + bodyRowCount}
                columnCount={totalColumnCount}
                fixedRowCount={fixedRowCount}
                fixedColumnCount={pinnedCount}
                headerHeight={headerHeight}
                rowHeight={rowHeight}
                overscanRowCount={overscanRowCount}
                cellRenderer={cellRenderer}
                onSectionRendered={onSectionRendered}
                renderState={[
                  data,
                  viewIndexes,
                  activePosition,
                  filterMap,
                  sort,
                  selectable,
                  t,
                ]}
              />
            );
          }}
        </AutoSizer>
        {viewCount === 0 && (!showLoaderRow || loading) && (
          <div
            className="vGridEmpty"
            role="status"
            style={{ top: headerRowsHeight, height }}
          >
            {loading
              ? t.loading
              : (emptyText ?? (hasFilters ? t.noMatchingRows : t.noData))}
          </div>
        )}
        {viewCount > 0 && loading && (
          <div className="vGridLoadingBar" role="status">
            {t.loadingMore}
          </div>
        )}
      </div>
      {showFooter && (
        <div className="vGridFooter">
          <span>
            {viewCount === data.length
              ? t.rows(data.length)
              : t.rowsOf(viewCount, data.length)}
            {hasMore && t.moreAvailable}
          </span>
          {selectable && <span>{t.selected(selectedTotalCount)}</span>}
          {loading && <span>{t.loading}</span>}
          <span className="flex1" />
          {sort && (
            <button
              type="button"
              className="vGridLink"
              onClick={() => applySort(null)}
            >
              {t.clearSort}
            </button>
          )}
          {hasFilters && (
            <button
              type="button"
              className="vGridLink"
              onClick={() => applyFilters({})}
            >
              {t.clearFilters}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

interface GridSurfaceProps {
  multiGridRef: Ref<MultiGrid>;
  width: number;
  height: number;
  widths: number[];
  rowCount: number;
  columnCount: number;
  fixedRowCount: number;
  fixedColumnCount: number;
  headerHeight: number;
  rowHeight: number;
  overscanRowCount: number;
  cellRenderer: (props: GridCellProps) => ReactNode;
  onSectionRendered: (params: SectionRenderedParams) => void;
  /** Anything the cells read; a change re-renders the visible cells. */
  renderState: unknown[];
}

/** The MultiGrid, re-measured whenever column widths change. */
function GridSurface({
  multiGridRef,
  width,
  height,
  widths,
  rowCount,
  columnCount,
  fixedRowCount,
  fixedColumnCount,
  headerHeight,
  rowHeight,
  overscanRowCount,
  cellRenderer,
  onSectionRendered,
  renderState,
}: GridSurfaceProps) {
  const widthsKey = widths.join(',');
  const columnWidth = useCallback(
    ({ index }: { index: number }) => widths[index] ?? 0,
    // Only a real width change should invalidate the grid's size cache.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [widthsKey],
  );
  const getRowHeight = useCallback(
    ({ index }: { index: number }) =>
      index < fixedRowCount ? headerHeight : rowHeight,
    [fixedRowCount, headerHeight, rowHeight],
  );
  const localRef = useRef<MultiGrid>(null);
  useImperativeHandle(multiGridRef, () => localRef.current as MultiGrid);
  useLayoutEffect(() => {
    localRef.current?.recomputeGridSize();
  }, [columnWidth, getRowHeight]);

  return (
    <MultiGrid
      ref={localRef}
      width={width}
      height={height}
      rowCount={rowCount}
      columnCount={columnCount}
      fixedRowCount={fixedRowCount}
      fixedColumnCount={fixedColumnCount}
      columnWidth={columnWidth}
      rowHeight={getRowHeight}
      estimatedRowSize={rowHeight}
      overscanRowCount={overscanRowCount}
      overscanColumnCount={2}
      scrollToAlignment="auto"
      cellRenderer={cellRenderer}
      onSectionRendered={onSectionRendered}
      enableFixedColumnScroll
      enableFixedRowScroll
      hideTopRightGridScrollbar
      hideBottomLeftGridScrollbar
      classNameTopLeftGrid="vGridTopLeft"
      classNameTopRightGrid="vGridTopRight"
      classNameBottomLeftGrid="vGridBottomLeft"
      classNameBottomRightGrid="vGridBottomRight"
      tabIndex={null}
      // Passed through to the inner grids so visible cells re-render on state changes.
      renderState={renderState}
    />
  );
}

export default Grid;
