import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { useLocale } from 'components';
import { T, translate } from './localize';
import { cardGrid } from './cardGrid';

export interface VirtualInspectorProps {
  /** Rows in the data. */
  total: number;
  /** Columns per row (1 for a list). */
  columns: number;
  /** Row height in px; measured from a rendered cell when left out. */
  rowHeight?: number;
  /** Matches one rendered cell (or option) of the component. */
  cellSelector: string;
  /** Matches the element that scrolls vertically. */
  scrollerSelector: string;
  /**
   * The row a cell belongs to. Needed when columns are virtualized too, so
   * cells / columns is not the row count.
   */
  rowKey?: (cell: Element) => string | null | undefined;
  children: ReactNode;
}

type Field = 'rows' | 'cells' | 'nodes' | 'first' | 'saved' | 'ms';

const labels: Record<Field, string> = {
  first: 'First row in view',
  rows: 'Rows in the DOM',
  cells: 'Cells in the DOM',
  nodes: 'DOM nodes (whole component)',
  saved: 'Cells not rendered',
  ms: 'Last count took',
};
const order: Field[] = ['first', 'rows', 'cells', 'nodes', 'saved', 'ms'];

/**
 * Live numbers for a virtualized component: how much of it is in the DOM right
 * now. Counts after each scroll and DOM change (at most once per frame) and
 * writes the numbers straight into the page, so the inspector itself never
 * re-renders and does not slow the component down.
 */
export default function VirtualInspector({
  total,
  columns,
  rowHeight,
  cellSelector,
  scrollerSelector,
  rowKey,
  children,
}: VirtualInspectorProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const fieldRefs = useRef<Partial<Record<Field, HTMLElement | null>>>({});

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;
    let frame = 0;
    function write(field: Field, value: string) {
      const element = fieldRefs.current[field];
      if (element && element.textContent !== value) element.textContent = value;
    }
    function count() {
      frame = 0;
      if (!host) return;
      const start = performance.now();
      const cellList = host.querySelectorAll(cellSelector);
      const cells = cellList.length;
      const nodes = host.getElementsByTagName('*').length;
      // The tallest matching scroller is the body (not a header grid).
      let scroller: HTMLElement | null = null;
      host
        .querySelectorAll<HTMLElement>(scrollerSelector)
        .forEach((element) => {
          if (!scroller || element.scrollHeight > scroller.scrollHeight) {
            scroller = element;
          }
        });
      const scrollTop = (scroller as HTMLElement | null)?.scrollTop ?? 0;
      let rows = Math.round(cells / Math.max(columns, 1));
      if (rowKey) {
        const keys = new Set<string>();
        cellList.forEach((cell) => {
          const key = rowKey(cell);
          if (key != null) keys.add(key);
        });
        rows = keys.size;
      }
      // Rows follow data-size and data-density unless the component fixes them.
      const height =
        rowHeight ??
        (cellList[0] as HTMLElement | undefined)?.offsetHeight ??
        0;
      write(
        'first',
        (height > 0 ? Math.floor(scrollTop / height) : 0).toLocaleString(),
      );
      write('rows', `${rows.toLocaleString()} / ${total.toLocaleString()}`);
      write('cells', cells.toLocaleString());
      write('nodes', nodes.toLocaleString());
      write(
        'saved',
        `${Math.max(total * columns - cells, 0).toLocaleString()} (${(
          (1 - cells / Math.max(total * columns, 1)) *
          100
        ).toFixed(2)}%)`,
      );
      write('ms', `${(performance.now() - start).toFixed(2)} ms`);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(count);
    }
    host.addEventListener('scroll', schedule, { capture: true, passive: true });
    const observer = new MutationObserver(schedule);
    observer.observe(host, { childList: true, subtree: true });
    schedule();
    return () => {
      host.removeEventListener('scroll', schedule, { capture: true });
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [total, columns, rowHeight, cellSelector, scrollerSelector, rowKey]);

  return (
    <div className="docsInspector">
      <dl
        className="docsInspectorStats docsCols"
        style={cardGrid(order.length, true)}
        aria-live="off"
      >
        {order.map((field) => (
          <div key={field} className="docsInspectorStat">
            <dt>
              <T>{labels[field]}</T>
            </dt>
            <dd
              ref={(element) => {
                fieldRefs.current[field] = element;
              }}
            >
              –
            </dd>
          </div>
        ))}
      </dl>
      <div ref={hostRef}>{children}</div>
    </div>
  );
}

/** Key facts and notes about how a component is virtualized. */
export function UnderTheHood({
  facts,
  notes,
  children,
}: {
  facts: { label: string; value: ReactNode }[];
  notes: ReactNode[];
  children?: ReactNode;
}) {
  const { locale } = useLocale();
  return (
    <section>
      <h2 className="docsSectionTitle">
        <T>Under the hood</T>
      </h2>
      <p className="docsText">
        <T>
          Scroll the demo: the counters show what is in the DOM at this moment.
          The number of rendered rows stays the same wherever you scroll; only
          which rows they are changes.
        </T>
      </p>
      {children}
      <div className="docsFacts docsCols" style={cardGrid(facts.length)}>
        {facts.map(({ label, value }) => (
          <div key={label} className="docsFact">
            <div className="docsFactLabel">{translate(label, locale)}</div>
            <div className="docsFactValue">{translate(value, locale)}</div>
          </div>
        ))}
      </div>
      <ul className="docsList">
        {notes.map((note, index) => (
          // Notes are static and never reorder.
          // eslint-disable-next-line react/no-array-index-key
          <li key={index}>{translate(note, locale)}</li>
        ))}
      </ul>
    </section>
  );
}
