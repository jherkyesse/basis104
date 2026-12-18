import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { AutoSizer, List } from 'react-virtualized';
import type { ListRowProps } from 'react-virtualized';
import { toText } from 'types';
import classNames from 'utils/classNames';
import type { DropdownOption, DropdownRow } from './types';
import { useLocale } from '../locale';
import { measureCssLength } from '../useCssLength';

const VISIBLE_ROWS = 5;
/** Matches `.selection` line-height in custom.scss. */
const LINE_HEIGHT = 1.25;
/** Top and bottom border of the list. */
const LIST_BORDER = 2;

/**
 * Row height for the current size: one line of text plus the input padding,
 * read from the CSS variables, so every data-size gets rows that fit its text.
 */
function measureRowHeight(element: HTMLElement) {
  const style = getComputedStyle(element);
  const fontSize = parseFloat(style.fontSize) || 15;
  // --input-padding is a calc() of the size and the density: measure it.
  const padding =
    measureCssLength(element, 'var(--input-padding)') || fontSize / 2;
  return Math.ceil(fontSize * LINE_HEIGHT + padding * 2);
}

export interface DropdownMenuProps {
  id: string;
  /** Group titles and options, in display order. */
  rows: DropdownRow[];
  placement: 'top100' | 'bottom100';
  itemValue: string;
  itemText: string;
  itemGroup: string;
  activeIndex: number;
  selectedValue: unknown;
  onSelect: (option: DropdownOption) => void;
}

function preventBlur(e: MouseEvent) {
  // Keep focus in the input so the menu does not close before the click lands.
  e.preventDefault();
}

function DropdownMenu({
  id,
  rows,
  placement,
  itemValue,
  itemText,
  itemGroup,
  activeIndex,
  selectedValue,
  onSelect,
}: DropdownMenuProps) {
  const { t } = useLocale();
  const containerRef = useRef<HTMLDivElement>(null);
  const [rowHeight, setRowHeight] = useState(0);
  // Measured before paint, so the first frame already has the right height.
  useLayoutEffect(() => {
    if (containerRef.current) {
      setRowHeight(measureRowHeight(containerRef.current));
    }
  }, []);
  const rowCount = rows.length;
  // Row of each option, to scroll the highlighted option into view.
  const optionRows = useMemo(() => {
    const result: number[] = [];
    rows.forEach((row, rowIndex) => {
      if (row.kind === 'option') result[row.index] = rowIndex;
    });
    return result;
  }, [rows]);
  const height =
    Math.max(Math.min(rowCount, VISIBLE_ROWS), 1) * rowHeight + LIST_BORDER;

  function rowRenderer({ key, index: rowIndex, style }: ListRowProps) {
    const row = rows[rowIndex];
    if (row.kind === 'group') {
      return (
        <div
          key={key}
          style={style}
          role="presentation"
          className="selectionGroup"
        >
          {row.label}
        </div>
      );
    }
    const { option, index } = row;
    return (
      // Keyboard selection is handled by the combobox input (aria-activedescendant).
      // eslint-disable-next-line jsx-a11y/click-events-have-key-events
      <div
        role="option"
        id={`${id}-option-${index}`}
        aria-selected={option[itemValue] === selectedValue}
        // Focus stays in the combobox input; options are reached with the arrow keys.
        tabIndex={-1}
        key={key}
        style={style}
        className={classNames(
          'selection',
          activeIndex === index && 'active',
          option[itemGroup] != null && 'inGroup',
        )}
        onClick={() => onSelect(option)}
      >
        {toText(option[itemText])}
      </div>
    );
  }

  function noRowsRenderer() {
    return <div className="selection">{t.noOptions}</div>;
  }

  return (
    // ARIA combobox pattern: focus stays in the input (aria-activedescendant points
    // at the highlighted option), so the listbox itself must not be focusable.
    // eslint-disable-next-line jsx-a11y/interactive-supports-focus
    <div
      ref={containerRef}
      id={`${id}-listbox`}
      role="listbox"
      // Any press inside the menu (an option or the scrollbar) keeps focus in the
      // input; otherwise the input blurs and the menu closes before the click lands.
      onMouseDown={preventBlur}
      className={classNames('selectionContainer absolute', placement)}
      style={{ height }}
    >
      <AutoSizer disableHeight>
        {({ width }) =>
          rowHeight > 0 && (
            <List
              width={width}
              height={height}
              rowCount={rowCount}
              rowHeight={rowHeight}
              rowRenderer={rowRenderer}
              // The list never takes focus; the combobox input keeps it.
              tabIndex={null}
              noRowsRenderer={noRowsRenderer}
              scrollToIndex={
                activeIndex >= 0 ? optionRows[activeIndex] : undefined
              }
              // Re-render rows when the highlighted item changes.
              activeIndex={activeIndex}
              rows={rows}
            />
          )
        }
      </AutoSizer>
    </div>
  );
}

export default DropdownMenu;
