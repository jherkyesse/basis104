import { useLayoutEffect, useState, useSyncExternalStore } from 'react';
import type { RefObject } from 'react';

// One observer for the whole page: it bumps a version whenever a data-size or
// data-density attribute changes anywhere, and the hooks below measure again.
let version = 0;
const listeners = new Set<() => void>();
let observer: MutationObserver | null = null;

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!observer) {
    observer = new MutationObserver(() => {
      version += 1;
      listeners.forEach((notify) => notify());
    });
    observer.observe(document.documentElement, {
      attributes: true,
      subtree: true,
      attributeFilter: ['data-size', 'data-density'],
    });
  }
  return () => {
    listeners.delete(listener);
    if (!listeners.size) {
      observer?.disconnect();
      observer = null;
    }
  };
}

function getVersion() {
  return version;
}

/**
 * A CSS length (e.g. `var(--row-height)`) in px, as it resolves inside
 * `element`. Custom properties holding calc() are not computed by
 * getComputedStyle, so a hidden probe takes the length as its height.
 */
export function measureCssLength(element: HTMLElement, length: string) {
  const probe = document.createElement('div');
  probe.style.cssText = `position:absolute;visibility:hidden;pointer-events:none;width:0;height:${length}`;
  element.appendChild(probe);
  const { height } = probe.getBoundingClientRect();
  probe.remove();
  return height;
}

/**
 * A CSS length in px where `ref` sits, measured again when data-size or
 * data-density changes. Returns `fallback` until the element is mounted.
 * Virtualized components use it for their row height, which react-virtualized
 * needs as a number.
 */
export function useCssLength(
  ref: RefObject<HTMLElement | null>,
  length: string,
  fallback: number,
) {
  const current = useSyncExternalStore(subscribe, getVersion, getVersion);
  const [value, setValue] = useState(fallback);
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const measured = Math.round(measureCssLength(element, length));
    if (measured > 0) setValue(measured);
  }, [current, ref, length]);
  return value;
}
