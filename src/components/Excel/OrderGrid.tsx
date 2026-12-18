import { useContext } from 'react';
import { Grid } from 'react-virtualized';
import type { GridCellProps } from 'react-virtualized';
import { getScrollbarSize } from '../Grid/utils';
import { OrderColumnWidthContext, RowHeightContext } from './config';

export function OrderGridHeader({ filterable }: { filterable: boolean }) {
  const rowHeight = useContext(RowHeightContext);
  const orderColumnWidth = useContext(OrderColumnWidthContext);
  const height = (filterable ? 2 : 1) * rowHeight;
  function renderHeaderCell({ key, style }: GridCellProps) {
    return (
      <div key={key} style={style} className="orderGridHeaderCell">
        #
      </div>
    );
  }
  return (
    <Grid
      cellRenderer={renderHeaderCell}
      className="orderGridHeader"
      width={orderColumnWidth}
      height={height}
      rowHeight={height}
      columnWidth={orderColumnWidth}
      rowCount={1}
      columnCount={1}
      tabIndex={null}
    />
  );
}

export interface OrderGridBodyProps {
  /** Original (1-based) row numbers of the rows being shown. */
  rowNumbers: number[];
  scrollTop: number;
  height: number;
}

export function OrderGridBody({
  rowNumbers,
  scrollTop,
  height,
}: OrderGridBodyProps) {
  const rowHeight = useContext(RowHeightContext);
  const orderColumnWidth = useContext(OrderColumnWidthContext);
  const rowCount = rowNumbers.length;
  function renderBodyCell({ key, rowIndex, style }: GridCellProps) {
    if (rowIndex === rowCount) return <div key={key} style={style} />;
    return (
      <div key={key} style={style} className="orderGridBodyCell">
        <div>{rowNumbers[rowIndex]}</div>
      </div>
    );
  }
  return (
    <Grid
      // rowHeight is a function here, and the grid caches its results: start
      // over when the density or size changes the row height.
      key={rowHeight}
      className="orderGridBody"
      cellRenderer={renderBodyCell}
      width={orderColumnWidth}
      height={height}
      // A last row as tall as the body's horizontal scrollbar, so this column can
      // scroll as far as the body does.
      rowHeight={({ index }) =>
        index === rowCount ? getScrollbarSize() : rowHeight
      }
      columnWidth={orderColumnWidth}
      scrollTop={scrollTop}
      rowCount={rowCount + 1}
      columnCount={1}
      tabIndex={null}
      rowNumbers={rowNumbers}
    />
  );
}
