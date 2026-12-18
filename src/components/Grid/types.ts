import type { CSSProperties, ReactNode } from 'react';
import type { RowData } from 'types';

export type SortDirection = 'ascend' | 'descend';

export interface SortState {
  key: string;
  direction: SortDirection;
}

export type FilterMap = Record<string, string>;

export type ColumnAlign = 'left' | 'center' | 'right';

export interface GridColumn<T extends RowData = RowData> {
  /** Field of the row shown in this column. */
  key: string;
  /** Header content; defaults to `key`. */
  title?: ReactNode;
  /** Fixed starting width in px; measured from the content when left out. */
  width?: number;
  minWidth?: number;
  maxWidth?: number;
  align?: ColumnAlign;
  /** Defaults to true. */
  sortable?: boolean;
  /** Defaults to true when the grid is filterable. */
  filterable?: boolean;
  /** Defaults to true. */
  resizable?: boolean;
  /** Value used for display, sorting and filtering; defaults to `row[key]`. */
  getValue?: (row: T) => unknown;
  /** Custom cell content. */
  render?: (value: unknown, row: T, rowIndex: number) => ReactNode;
  /** Header cell style: background, color, fontWeight… */
  headerStyle?: CSSProperties;
  /** Body cell style, fixed or per cell (e.g. a colour by value). */
  cellStyle?:
    CSSProperties | ((value: unknown, row: T) => CSSProperties | undefined);
  /** Custom sort order for this column; return < 0 when `a` comes first. */
  compare?: (a: unknown, b: unknown) => number;
  /** Custom filter; defaults to a case-insensitive "contains" match. */
  filter?: (value: unknown, filterText: string, row: T) => boolean;
}

/** Column definitions with every default filled in. */
export interface ResolvedColumn<T extends RowData = RowData> extends Required<
  Pick<
    GridColumn<T>,
    | 'key'
    | 'minWidth'
    | 'maxWidth'
    | 'align'
    | 'sortable'
    | 'filterable'
    | 'resizable'
  >
> {
  title: ReactNode;
  width?: number;
  getValue: (row: T) => unknown;
  render?: GridColumn<T>['render'];
  headerStyle?: CSSProperties;
  cellStyle?: GridColumn<T>['cellStyle'];
  compare: (a: unknown, b: unknown) => number;
  filter: (value: unknown, filterText: string, row: T) => boolean;
}

/** Methods available through the Grid's `ref`. */
export interface GridHandle<T extends RowData = RowData> {
  /** Scrolls so the row at this position in the current (filtered and sorted) view is visible. */
  scrollToRow: (viewIndex: number) => void;
  scrollToTop: () => void;
  clearFilters: () => void;
  clearSort: () => void;
  /** Rows currently shown, after filtering and sorting. */
  getVisibleRows: () => T[];
  getSelectedRows: () => T[];
  focus: () => void;
}
