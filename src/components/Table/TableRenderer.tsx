import { useEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { Column, Table } from 'react-virtualized';
import type { TableCellProps, TableHeaderProps } from 'react-virtualized';
import type { RowData } from 'types';
import { toText } from 'types';
import classNames from 'utils/classNames';
import type { HeaderStyle } from '../Excel/GridHeader';
import type { ColumnAlign } from '../Grid/types';
import Checkbox from '../Checkbox';
import { columnDragProps } from '../columnReorder';
import type { DropSide } from '../columnReorder';
import { useLocale } from '../locale';

export type ColumnWidthMap = Record<string, number>;
export type TableBorder = 'none' | 'rows' | 'columns' | 'all';

/** Per column: header text and look, plus horizontal alignment. */
export interface TableColumnStyle extends Omit<HeaderStyle, 'width'> {
  /** Overrides the table's `align` for this column's header and cells. */
  align?: ColumnAlign;
}

/** Smallest share of the table width a column can be resized to. */
const MIN_COLUMN_RATIO = 0.03;
/** Width of the row checkbox column, in px. */
export const SELECT_COLUMN_WIDTH = 36;
const SELECT_KEY = '__select';

export interface ColumnResizeHandlers {
  /**
   * A drag started on this column's right edge. `columnsWidth` is the rendered
   * width of the data columns together, in px: the width the shares add up to.
   */
  onResizeStart: (dataKey: string, columnsWidth: number) => void;
  /** Total horizontal distance in px since the drag started. */
  onResize: (dataKey: string, totalDeltaX: number) => void;
  onResizeEnd: () => void;
}

export interface TableRendererProps extends ColumnResizeHandlers {
  columnWidthMap: ColumnWidthMap;
  width: number;
  height: number;
  rows: RowData[];
  headerList: string[];
  headerStyleList?: TableColumnStyle[];
  headerHeight: number;
  rowHeight: number;
  align: ColumnAlign;
  bordered: TableBorder;
  striped: boolean;
  filterable: boolean;
  filterMap: Record<string, string>;
  filterPlaceholder: boolean | string;
  onFilterChange: (header: string, value: string) => void;
  selectable: boolean;
  /** Whether the row at this view index is selected. */
  isRowSelected: (viewIndex: number) => boolean;
  onToggleRow: (viewIndex: number, checked: boolean, shiftKey: boolean) => void;
  /** Select-all state over the rows in view. */
  allSelected: boolean;
  someSelected: boolean;
  onToggleAll: (checked: boolean) => void;
  /** Set when headers can be dragged to reorder the columns. */
  onMoveColumn?: (from: string, to: string, side: DropSide) => void;
}

/**
 * The resize line on a column's right edge. It never moves itself: it sits at the
 * column edge, so it tracks the mouse exactly as the column grows or shrinks
 * and stops where the column stops at its minimum width.
 */
function ResizeHandle({
  dataKey,
  onResizeStart,
  onResize,
  onResizeEnd,
}: ColumnResizeHandlers & { dataKey: string }) {
  const startXRef = useRef<number | null>(null);
  const [dragging, setDragging] = useState(false);

  function onPointerDown(e: PointerEvent<HTMLSpanElement>) {
    if (e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    startXRef.current = e.clientX;
    setDragging(true);
    // Padding and the scrollbar take room, so flexbox renders every column a
    // little narrower than its share of the table width. Their rendered total
    // converts mouse pixels into shares, which keeps the bar under the pointer.
    const headerRow = e.currentTarget.closest(
      '.ReactVirtualized__Table__headerRow',
    );
    const columnsWidth = [
      ...(headerRow?.querySelectorAll(
        '.ReactVirtualized__Table__headerColumn:not(.tableSelectColumn)',
      ) ?? []),
    ].reduce((sum, column) => sum + column.getBoundingClientRect().width, 0);
    onResizeStart(dataKey, columnsWidth);
  }
  function onPointerMove(e: PointerEvent<HTMLSpanElement>) {
    if (startXRef.current === null) return;
    onResize(dataKey, e.clientX - startXRef.current);
  }
  function onPointerUp(e: PointerEvent<HTMLSpanElement>) {
    if (startXRef.current === null) return;
    startXRef.current = null;
    e.currentTarget.releasePointerCapture(e.pointerId);
    setDragging(false);
    onResizeEnd();
  }

  return (
    <span
      aria-hidden
      className={classNames(
        'DragHandle DragHandleIcon',
        dragging && 'DragHandleActive',
      )}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    />
  );
}

export function resizeColumnWidthMap(
  columnWidthMap: ColumnWidthMap,
  headerList: string[],
  dataKey: string,
  deltaRatio: number,
): ColumnWidthMap {
  const index = headerList.indexOf(dataKey);
  const nextKey = headerList[index + 1];
  if (index < 0 || !nextKey || !deltaRatio) return columnWidthMap;
  // The edge between this column and the next one moves. The side it moves into
  // gives up the width, nearest column first: once a column is at its minimum the
  // next one along shrinks, so the drag only stops when that whole side is at
  // its minimum. The column on the other side of the edge takes the width.
  const growing = deltaRatio > 0;
  const donors = growing
    ? headerList.slice(index + 1)
    : headerList.slice(0, index + 1).reverse();
  const next = { ...columnWidthMap };
  let remaining = Math.abs(deltaRatio);
  donors.forEach((key) => {
    if (remaining <= 0) return;
    const taken = Math.min(
      remaining,
      Math.max(next[key] - MIN_COLUMN_RATIO, 0),
    );
    next[key] -= taken;
    remaining -= taken;
  });
  const moved = Math.abs(deltaRatio) - remaining;
  const receiver = growing ? dataKey : nextKey;
  return {
    ...next,
    [receiver]: next[receiver] + moved,
  };
}

function TableRenderer({
  columnWidthMap,
  onResizeStart,
  onResize,
  onResizeEnd,
  width,
  height,
  rows,
  headerList,
  headerStyleList = [],
  headerHeight,
  rowHeight,
  align,
  bordered,
  striped,
  filterable,
  filterMap,
  filterPlaceholder,
  onFilterChange,
  selectable,
  isRowSelected,
  onToggleRow,
  allSelected,
  someSelected,
  onToggleAll,
  onMoveColumn,
}: TableRendererProps) {
  const { t } = useLocale();
  // The body rows are cells of react-virtualized's inner Grid, which keeps the
  // row width it measured first. When the table width changes (the container
  // settles, the window resizes) the header follows the prop at once; the
  // rows must be measured again or they stay narrower than the header.
  const tableRef = useRef<Table>(null);
  useEffect(() => {
    // recomputeGridSize exists on Table (9.22) but is missing from its types.
    (
      tableRef.current as unknown as { recomputeGridSize?: () => void } | null
    )?.recomputeGridSize?.();
  }, [width]);
  const columnsWidth = width - (selectable ? SELECT_COLUMN_WIDTH : 0);

  function headerRenderer({ dataKey, label }: TableHeaderProps) {
    const isLast = dataKey === headerList[headerList.length - 1];
    return (
      <>
        <div className="tableHeaderMain">
          <div
            className="tableHeaderLabel"
            {...(onMoveColumn &&
              columnDragProps(
                dataKey,
                onMoveColumn,
                '.ReactVirtualized__Table__headerColumn',
              ))}
          >
            <span className="ReactVirtualized__Table__headerTruncatedText">
              {label}
            </span>
          </div>
          {filterable && (
            <input
              className="tableHeaderFilter"
              aria-label={t.filterColumn(toText(label) || dataKey)}
              value={filterMap[dataKey] ?? ''}
              placeholder={
                filterPlaceholder === true
                  ? t.filter
                  : filterPlaceholder || undefined
              }
              onChange={(e) => onFilterChange(dataKey, e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') onFilterChange(dataKey, '');
              }}
            />
          )}
        </div>
        {!isLast && (
          <ResizeHandle
            dataKey={dataKey}
            onResizeStart={onResizeStart}
            onResize={onResize}
            onResizeEnd={onResizeEnd}
          />
        )}
      </>
    );
  }
  function selectHeaderRenderer() {
    return (
      <Checkbox
        aria-label={t.selectAll}
        checked={allSelected}
        indeterminate={!allSelected && someSelected}
        onChange={(checked) => onToggleAll(checked)}
      />
    );
  }
  function selectCellRenderer({ rowIndex }: TableCellProps) {
    return (
      <Checkbox
        aria-label={t.selectRow(rowIndex + 1)}
        checked={isRowSelected(rowIndex)}
        onChange={(checked, shiftKey) =>
          onToggleRow(rowIndex, checked, shiftKey)
        }
      />
    );
  }
  function noRowsRenderer() {
    return <div className="ReactVirtualized__Table__noRows">{t.noData}</div>;
  }

  return (
    <div
      className="vTable"
      data-border={bordered}
      data-striped={striped || undefined}
    >
      <Table
        ref={tableRef}
        width={width}
        height={height}
        headerHeight={headerHeight}
        rowHeight={rowHeight}
        rowCount={rows.length}
        rowGetter={({ index }) => rows[index]}
        rowClassName={({ index }) =>
          classNames(
            index >= 0 && index % 2 === 1 && 'odd',
            index >= 0 && selectable && isRowSelected(index) && 'selected',
          )
        }
        noRowsRenderer={noRowsRenderer}
      >
        {selectable && (
          <Column
            {...Column.defaultProps}
            key={SELECT_KEY}
            dataKey={SELECT_KEY}
            className="tableSelectColumn"
            headerClassName="tableSelectColumn"
            width={SELECT_COLUMN_WIDTH}
            flexShrink={0}
            headerRenderer={selectHeaderRenderer}
            cellRenderer={selectCellRenderer}
          />
        )}
        {headerList.map((header, index) => {
          const {
            title,
            align: columnAlign,
            ...headerStyle
          } = headerStyleList[index] ?? {};
          const alignClass = `tableAlign-${columnAlign ?? align}`;
          return (
            <Column
              // Table reads defaults such as cellDataGetter straight from each
              // <Column> element, and React 19's JSX runtime no longer fills them in.
              {...Column.defaultProps}
              key={header}
              headerRenderer={headerRenderer}
              dataKey={header}
              label={title ?? header}
              className={alignClass}
              headerClassName={alignClass}
              headerStyle={headerStyle}
              width={(columnWidthMap[header] ?? 0) * columnsWidth}
            />
          );
        })}
      </Table>
    </div>
  );
}

export default TableRenderer;
