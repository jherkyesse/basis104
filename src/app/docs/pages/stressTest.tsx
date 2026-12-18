import { useEffect, useRef, useState } from 'react';
import { Button, Grid, useLocale } from 'components';
import type { GridColumn, SortState } from 'components';
import { cardGrid } from '../cardGrid';
import { tr } from '../localize';

/** A lean row: numbers and shared strings, so millions fit in memory. */
interface LargeRow {
  [key: string]: unknown;
  id: number;
  name: string;
  status: string;
  qty: number;
  price: number;
  date: string;
}

const names = [
  'Amy Lin',
  'Ken Wu',
  'Tom Chen',
  'Mia Hsu',
  'Leo Wang',
  'Ivy Kao',
];
const statuses = ['Open', 'Running', 'Done', 'Hold'];
const dates = Array.from({ length: 365 }, (_, day) => {
  const date = new Date(Date.UTC(2026, 0, 1 + day));
  return date.toISOString().slice(0, 10);
});

function createLargeRows(count: number): LargeRow[] {
  const rows = new Array<LargeRow>(count);
  for (let i = 0; i < count; i += 1) {
    rows[i] = {
      id: i + 1,
      name: names[i % names.length],
      status: statuses[(i * 7) % statuses.length],
      qty: (i * 37) % 1000,
      price: ((i * 7919) % 100_000) / 100,
      date: dates[(i * 13) % dates.length],
    };
  }
  return rows;
}

const columns: GridColumn<LargeRow>[] = [
  { key: 'id', title: 'ID', align: 'right' },
  { key: 'name', title: 'Name' },
  { key: 'status', title: 'Status' },
  { key: 'qty', title: 'Qty', align: 'right' },
  { key: 'price', title: 'Price', align: 'right' },
  { key: 'date', title: 'Date' },
];

const SIZES = [100_000, 1_000_000, 3_000_000];
const SCROLL_FRAMES = 240;

interface ScrollResult {
  fps: number;
  p95: number;
  worst: number;
  cells: number;
}

const stressText = {
  en: {
    rows: (count: string) => `${count} rows`,
    sort: 'Sort by price',
    scroll: 'Scroll top to bottom',
    rowsLabel: 'Rows',
    generate: 'Generate data',
    render: 'First render',
    sortLabel: 'Sort',
    scrollLabel: 'Scroll (avg / p95 / worst frame)',
    cells: 'Cells in the DOM',
    cellsOf: (cells: string, all: string) => `${cells} of ${all}`,
  },
  'zh-TW': {
    rows: (count: string) => `${count} 筆`,
    sort: '依價格排序',
    scroll: '從頭捲到尾',
    rowsLabel: '資料筆數',
    generate: '產生資料',
    render: '首次渲染',
    sortLabel: '排序',
    scrollLabel: '捲動（平均 / p95 / 最慢的一格）',
    cells: 'DOM 中的儲存格',
    cellsOf: (cells: string, all: string) => `${cells} / ${all}`,
  },
  ja: {
    rows: (count: string) => `${count} 行`,
    sort: '価格で並べ替え',
    scroll: '先頭から末尾までスクロール',
    rowsLabel: '行数',
    generate: 'データ生成',
    render: '最初の描画',
    sortLabel: '並べ替え',
    scrollLabel: 'スクロール（平均 / p95 / 最も遅いフレーム）',
    cells: 'DOM 内のセル',
    cellsOf: (cells: string, all: string) => `${cells} / ${all}`,
  },
};

export interface StressResults {
  rows: number;
  generate?: number;
  render?: number;
  sort?: number;
  scroll?: ScrollResult;
  heapMb?: number;
}

function heapMb(): number | undefined {
  const { memory } = performance as {
    memory?: { usedJSHeapSize: number };
  };
  return memory ? Math.round(memory.usedJSHeapSize / 1_048_576) : undefined;
}

const ms = (value?: number) =>
  value === undefined ? '…' : `${value.toFixed(value < 10 ? 1 : 0)} ms`;

/**
 * Runs only when a button is pressed: generates the rows, then times the
 * first render, a sort and a scroll through the whole list frame by frame.
 */
export function GridStressTest() {
  const { locale } = useLocale();
  const [data, setData] = useState<LargeRow[]>([]);
  const [sort, setSort] = useState<SortState | null>(null);
  const [results, setResults] = useState<StressResults | null>(null);
  const [busy, setBusy] = useState(false);
  const pendingRef = useRef<{ label: 'render' | 'sort'; start: number } | null>(
    null,
  );
  const boxRef = useRef<HTMLDivElement>(null);

  // After the commit, wait for the frame to be painted, then stop the clock.
  useEffect(() => {
    const pending = pendingRef.current;
    if (!pending) return;
    pendingRef.current = null;
    requestAnimationFrame(() =>
      setTimeout(() => {
        const elapsed = performance.now() - pending.start;
        setResults((current) =>
          current
            ? { ...current, [pending.label]: elapsed, heapMb: heapMb() }
            : current,
        );
        setBusy(false);
      }),
    );
  });

  function load(count: number) {
    setBusy(true);
    setData([]);
    setResults({ rows: count });
    // Let the "working" state paint before the long synchronous work.
    setTimeout(() => {
      const start = performance.now();
      const rows = createLargeRows(count);
      const generate = performance.now() - start;
      setResults({ rows: count, generate });
      pendingRef.current = { label: 'render', start: performance.now() };
      setSort(null);
      setData(rows);
    }, 30);
  }

  function runSort() {
    setBusy(true);
    pendingRef.current = { label: 'sort', start: performance.now() };
    setSort((current) => ({
      key: 'price',
      direction: current?.direction === 'descend' ? 'ascend' : 'descend',
    }));
  }

  function runScroll() {
    const scroller =
      boxRef.current?.querySelector<HTMLElement>('.vGridBottomRight');
    if (!scroller) return;
    setBusy(true);
    const max = scroller.scrollHeight - scroller.clientHeight;
    const deltas: number[] = [];
    let cells = 0;
    let frame = 0;
    let last = performance.now();
    scroller.scrollTop = 0;
    const step = (now: number) => {
      deltas.push(now - last);
      last = now;
      cells = Math.max(
        cells,
        boxRef.current?.querySelectorAll('.vGridBodyCell').length ?? 0,
      );
      frame += 1;
      if (frame <= SCROLL_FRAMES) {
        scroller.scrollTop = (frame / SCROLL_FRAMES) * max;
        requestAnimationFrame(step);
        return;
      }
      const measured = deltas.slice(1).sort((a, b) => a - b);
      const average =
        measured.reduce((sum, value) => sum + value, 0) / measured.length;
      setResults((current) =>
        current
          ? {
              ...current,
              scroll: {
                fps: Math.round(1000 / average),
                p95: measured[Math.floor(measured.length * 0.95)],
                worst: measured[measured.length - 1],
                cells,
              },
              heapMb: heapMb(),
            }
          : current,
      );
      setBusy(false);
    };
    requestAnimationFrame(step);
  }

  const loaded = data.length > 0;
  const text = stressText[locale];
  return (
    <div ref={boxRef} className="docsStress">
      <div className="docsInline">
        {SIZES.map((count) => (
          <Button
            key={count}
            outline={results?.rows !== count}
            disabled={busy}
            label={text.rows(count.toLocaleString())}
            onClick={() => load(count)}
          />
        ))}
        <Button
          outline
          disabled={busy || !loaded}
          label={text.sort}
          onClick={runSort}
        />
        <Button
          outline
          disabled={busy || !loaded}
          label={text.scroll}
          onClick={runScroll}
        />
      </div>
      {results && (
        // Six metrics, always: 3 x 2, the same cards as the counters under
        // "Under the hood". The row count is on the chosen button above.
        <dl
          className="docsInspectorStats docsCols"
          style={cardGrid(6)}
          aria-live="polite"
        >
          <div className="docsInspectorStat">
            <dt>{text.generate}</dt>
            <dd>{ms(results.generate)}</dd>
          </div>
          <div className="docsInspectorStat">
            <dt>{text.render}</dt>
            <dd>{ms(results.render)}</dd>
          </div>
          <div className="docsInspectorStat">
            <dt>{text.sortLabel}</dt>
            <dd>{results.sort === undefined ? '–' : ms(results.sort)}</dd>
          </div>
          <div className="docsInspectorStat">
            <dt>{text.scrollLabel}</dt>
            <dd>
              {results.scroll
                ? `${results.scroll.fps} fps / ${ms(results.scroll.p95)} / ${ms(results.scroll.worst)}`
                : '–'}
            </dd>
          </div>
          <div className="docsInspectorStat">
            <dt>{text.cells}</dt>
            <dd>
              {results.scroll
                ? text.cellsOf(
                    results.scroll.cells.toLocaleString(),
                    (results.rows * columns.length).toLocaleString(),
                  )
                : '–'}
            </dd>
          </div>
          <div className="docsInspectorStat">
            <dt>{tr('JS heap')}</dt>
            <dd>
              {results.heapMb === undefined
                ? '–'
                : `${results.heapMb.toLocaleString()} MB`}
            </dd>
          </div>
        </dl>
      )}
      {loaded && (
        <Grid<LargeRow>
          data={data}
          columns={columns}
          height={320}
          sort={sort}
          onSortChange={setSort}
          showFooter
        />
      )}
    </div>
  );
}
