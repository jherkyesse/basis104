import type { BenchResult } from './pressFeedback';

export interface PressBenchResults {
  /** Milliseconds per press and release, averaged over the runs. */
  ms: BenchResult;
  runs: number;
  buttons: number;
  presses: number;
  rounds: number;
  /** Where it was measured. */
  environment: string;
  date: string;
}

/**
 * Results of the Button page benchmark, measured beforehand and averaged, so
 * the Overview shows them without running anything on the reader's device.
 */
export const pressBenchResults: PressBenchResults = {
  ms: { react: 25.589, layout: 1.332, fromNone: 1.234, transform: 0.063 },
  runs: 5,
  buttons: 300,
  presses: 60,
  rounds: 5,
  environment: 'Chrome, Windows 10, React development build',
  date: '2026-12-17',
};

export interface StressRow {
  rows: number;
  /** ms to the first rendered frame after the data is set. */
  render: number;
  /** ms for a sort over every row, until it is on screen. */
  sort: number;
  /** Average fps while jumping one full screen per frame, first row to last. */
  fps: number;
  cells: number;
}

/**
 * Results of the Grid stress test (Grid page), production build: six columns,
 * one numeric sort, then a scroll from the first row to the last in 240
 * frames.
 */
export const gridStressResults: { rows: StressRow[]; date: string } = {
  rows: [
    { rows: 100_000, render: 83, sort: 57, fps: 54, cells: 132 },
    { rows: 1_000_000, render: 114, sort: 283, fps: 53, cells: 132 },
    { rows: 3_000_000, render: 239, sort: 1325, fps: 48, cells: 132 },
  ],
  date: '2026-12-17',
};
