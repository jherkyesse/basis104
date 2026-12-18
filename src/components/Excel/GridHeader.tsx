import { useContext, useLayoutEffect, useRef } from 'react';
import type { CSSProperties, PointerEvent } from 'react';
import { Grid } from 'react-virtualized';
import type { GridCellProps } from 'react-virtualized';
import { getScrollbarSize } from '../Grid/utils';
import { RowHeightContext } from './config';
import { useLocale } from '../locale';
import { columnDragProps } from '../columnReorder';
import type { DropSide } from '../columnReorder';

export interface HeaderStyle {
  background?: CSSProperties['background'];
  color?: CSSProperties['color'];
  fontWeight?: CSSProperties['fontWeight'];
  fontStyle?: CSSProperties['fontStyle'];
  fontSize?: CSSProperties['fontSize'];
  textDecoration?: CSSProperties['textDecoration'];
  /** Header text in place of the field name. */
  title?: string;
  /** A number fixes the column width in px; otherwise it fits the text. */
  width?: number;
}

/** Narrowest a column can be dragged to, in px. */
export const MIN_COLUMN_WIDTH = 40;

interface ResizeHandleProps {
  width: number;
  onResize: (width: number) => void;
  onReset: () => void;
}

/** Drag the right edge of a header cell to set the column width. */
function ResizeHandle({ width, onResize, onReset }: ResizeHandleProps) {
  const dragRef = useRef<{ startX: number; startWidth: number } | null>(null);
  const frameRef = useRef(0);

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { startX: e.clientX, startWidth: width };
  }
  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag) return;
    const next = Math.max(
      MIN_COLUMN_WIDTH,
      Math.round(drag.startWidth + e.clientX - drag.startX),
    );
    // At most one width update per frame, however fast the pointer moves.
    cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => onResize(next));
  }
  function onPointerUp(e: PointerEvent<HTMLDivElement>) {
    if (!dragRef.current) return;
    dragRef.current = null;
    e.currentTarget.releasePointerCapture(e.pointerId);
  }

  return (
    // Pointer-only affordance; column widths are not keyboard adjustable.
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions, jsx-a11y/click-events-have-key-events
    <div
      className="gridResizeHandle"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onClick={(e) => e.stopPropagation()}
      // Double-click fits the column to its text again.
      onDoubleClick={(e) => {
        e.stopPropagation();
        onReset();
      }}
    />
  );
}

export interface GridHeaderProps {
  headerList: string[];
  headerStyleList?: HeaderStyle[];
  columnWidths: number[];
  scrollLeft: number;
  width: number;
  filterable: boolean;
  filterMap: Record<string, string>;
  filterPlaceholder?: boolean | string;
  onFilterChange: (header: string, value: string) => void;
  resizable?: boolean;
  onColumnResize?: (header: string, width: number) => void;
  onColumnReset?: (header: string) => void;
  onMoveColumn?: (from: string, to: string, side: DropSide) => void;
}

function GridHeader({
  headerList,
  headerStyleList = [],
  columnWidths,
  scrollLeft,
  width,
  filterable,
  filterMap,
  filterPlaceholder = true,
  onFilterChange,
  resizable = false,
  onColumnResize,
  onColumnReset,
  onMoveColumn,
}: GridHeaderProps) {
  const { t } = useLocale();
  const rowHeight = useContext(RowHeightContext);
  const height = (filterable ? 2 : 1) * rowHeight;
  const columnCount = headerList.length;
  const gridRef = useRef<Grid>(null);
  // Widths come from a function, which Grid caches: re-read them when they change.
  useLayoutEffect(() => {
    gridRef.current?.recomputeGridSize();
  }, [columnWidths]);

  function renderHeaderCell({ columnIndex, key, style }: GridCellProps) {
    if (columnIndex === columnCount) return <div key={key} style={style} />;
    const header = headerList[columnIndex];
    const headerStyle = headerStyleList[columnIndex] ?? {};
    return (
      <div
        key={key}
        role="columnheader"
        style={{
          ...style,
          background: headerStyle.background,
          color: headerStyle.color,
          fontWeight: headerStyle.fontWeight,
          fontStyle: headerStyle.fontStyle,
          fontSize: headerStyle.fontSize,
          textDecoration: headerStyle.textDecoration,
        }}
        className="gridHeaderCell"
      >
        <div
          className="gridHeaderLabel"
          {...(onMoveColumn &&
            columnDragProps(header, onMoveColumn, '.gridHeaderCell'))}
        >
          {headerStyle.title ?? header}
        </div>
        {resizable && (
          <ResizeHandle
            width={columnWidths[columnIndex] ?? 0}
            onResize={(next) => onColumnResize?.(header, next)}
            onReset={() => onColumnReset?.(header)}
          />
        )}
        {filterable && (
          <input
            aria-label={t.filterColumn(String(header))}
            value={filterMap[header] ?? ''}
            placeholder={
              filterPlaceholder === true
                ? t.filter
                : filterPlaceholder || undefined
            }
            onChange={(e) => onFilterChange(header, e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') onFilterChange(header, '');
            }}
          />
        )}
      </div>
    );
  }

  return (
    <Grid
      ref={gridRef}
      cellRenderer={renderHeaderCell}
      className="gridHeader"
      width={width}
      height={height}
      rowHeight={height}
      // A last column as wide as the body's vertical scrollbar, so the header can
      // scroll as far as the body does.
      columnWidth={({ index }) =>
        index === columnCount ? getScrollbarSize() : (columnWidths[index] ?? 0)
      }
      rowCount={1}
      columnCount={columnCount + 1}
      scrollLeft={scrollLeft}
      tabIndex={null}
      // Re-render cells when filters change.
      filterMap={filterMap}
    />
  );
}

export default GridHeader;
