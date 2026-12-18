import { useRef } from 'react';
import type { CSSProperties, PointerEvent, ReactNode } from 'react';
import { AiFillCaretDown, AiFillCaretUp } from 'react-icons/ai';
import classNames from 'utils/classNames';
import type { ColumnAlign, SortDirection } from './types';
import { useLocale } from '../locale';
import type { columnDragProps } from '../columnReorder';

interface ResizeHandleProps {
  width: number;
  onResize: (width: number) => void;
  onResizeEnd: () => void;
}

function ResizeHandle({ width, onResize, onResizeEnd }: ResizeHandleProps) {
  const dragRef = useRef<{ startX: number; startWidth: number } | null>(null);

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
    onResize(drag.startWidth + e.clientX - drag.startX);
  }
  function onPointerUp(e: PointerEvent<HTMLDivElement>) {
    if (!dragRef.current) return;
    dragRef.current = null;
    e.currentTarget.releasePointerCapture(e.pointerId);
    onResizeEnd();
  }

  return (
    // Pointer-only affordance; column widths are not keyboard adjustable.
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions, jsx-a11y/click-events-have-key-events
    <div
      className="vGridResizeHandle"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      // Don't let the drag also sort the column.
      onClick={(e) => e.stopPropagation()}
      onDoubleClick={(e) => e.stopPropagation()}
    />
  );
}

export interface HeaderCellProps {
  style: CSSProperties;
  title: ReactNode;
  align: ColumnAlign;
  sortDirection: SortDirection | null;
  sortable: boolean;
  resizable: boolean;
  width: number;
  isFixedEdge: boolean;
  onSort: () => void;
  onResize: (width: number) => void;
  onResizeEnd: () => void;
  /** Drag-and-drop props when the column can be moved. */
  dragProps?: ReturnType<typeof columnDragProps>;
}

const ariaSortMap = {
  ascend: 'ascending',
  descend: 'descending',
} as const;

function HeaderCell({
  style,
  title,
  align,
  sortDirection,
  sortable,
  resizable,
  width,
  isFixedEdge,
  onSort,
  onResize,
  onResizeEnd,
  dragProps,
}: HeaderCellProps) {
  const { t } = useLocale();
  return (
    <div
      role="columnheader"
      aria-sort={sortDirection ? ariaSortMap[sortDirection] : 'none'}
      style={style}
      className={classNames(
        'vGridCell vGridHeaderCell',
        `align-${align}`,
        sortable && 'sortable',
        isFixedEdge && 'fixedEdge',
      )}
      {...dragProps}
    >
      {sortable ? (
        <button
          type="button"
          className="vGridSortButton"
          onClick={onSort}
          title={t.sort}
        >
          <span className="vGridHeaderText">{title}</span>
          {sortDirection === 'ascend' && <AiFillCaretUp aria-hidden />}
          {sortDirection === 'descend' && <AiFillCaretDown aria-hidden />}
        </button>
      ) : (
        <span className="vGridHeaderText">{title}</span>
      )}
      {resizable && (
        <ResizeHandle
          width={width}
          onResize={onResize}
          onResizeEnd={onResizeEnd}
        />
      )}
    </div>
  );
}

export default HeaderCell;
