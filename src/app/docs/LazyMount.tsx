import { startTransition, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

// ---- One mount at a time ------------------------------------------------------
// Demos that come into view together are built one per task, so no single task
// builds two 100,000-row grids and the browser can paint and take input between
// them.
const queue: (() => void)[] = [];
let running: (() => void) | null = null;

function pump() {
  if (running) return;
  const next = queue.shift();
  if (!next) return;
  running = next;
  next();
}
function enqueue(run: () => void) {
  queue.push(run);
  pump();
}
/** The running mount committed (or was dropped): start the next one. */
function release(run: () => void) {
  const index = queue.indexOf(run);
  if (index >= 0) queue.splice(index, 1);
  if (running === run) {
    running = null;
    window.setTimeout(pump, 0);
  }
}

/**
 * Mounts its children only after the page's first paint, and only once they
 * come near the viewport. Heavy demos (100,000-row grids) then never hold up
 * switching pages: the page shell (titles, text, code, API tables) paints at
 * once, and each demo is built when it is about to be seen, one at a time.
 * Until then a box of `minHeight` keeps the layout from jumping.
 */
function LazyMount({
  children,
  minHeight,
}: {
  children: ReactNode;
  minHeight: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const runRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || shown) return undefined;
    let observer: IntersectionObserver | undefined;
    let timer = 0;
    // Two steps past the first frame: the shell has been painted by then.
    const frame = requestAnimationFrame(() => {
      timer = window.setTimeout(() => {
        observer = new IntersectionObserver(
          (entries) => {
            if (!entries.some((entry) => entry.isIntersecting)) return;
            observer?.disconnect();
            const run = () => {
              // Low priority: scrolling and input stay responsive.
              startTransition(() => setShown(true));
            };
            runRef.current = run;
            enqueue(run);
          },
          { rootMargin: '300px 0px' },
        );
        observer.observe(element);
      }, 0);
    });
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      observer?.disconnect();
    };
  }, [shown]);

  // After the demo commits, let the next one start. Leaving the page before
  // that drops this one from the queue.
  useEffect(() => {
    const run = runRef.current;
    if (shown && run) release(run);
    return () => {
      if (run) release(run);
    };
  }, [shown]);

  if (shown) return children;
  return (
    <div
      ref={ref}
      className="docsLazy"
      style={{ minHeight }}
      aria-busy="true"
    />
  );
}

export default LazyMount;
