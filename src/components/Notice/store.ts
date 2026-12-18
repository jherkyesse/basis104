import type { ReactNode } from 'react';

export type NoticeType = 'info' | 'success' | 'warning' | 'error' | 'loading';

export interface NoticeOptions {
  title?: ReactNode;
  /**
   * Milliseconds before it closes itself; 0 keeps it until closed.
   * Defaults to 4000, and to 0 for loading notices.
   */
  duration?: number;
}

export interface NoticeEntry extends NoticeOptions {
  id: number;
  type: NoticeType;
  message: ReactNode;
}

export interface NoticeUpdate extends NoticeOptions {
  type?: NoticeType;
  message?: ReactNode;
}

const DEFAULT_DURATION = 4000;
const MAX_NOTICES = 5;

// A tiny external store: only <NoticeHost> subscribes, so showing a notice
// re-renders the host and nothing else in the app.
let notices: NoticeEntry[] = [];
let nextId = 1;
const listeners = new Set<() => void>();
const timers = new Map<number, number>();

function emit() {
  listeners.forEach((listener) => listener());
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getNotices() {
  return notices;
}

function clearTimer(id: number) {
  window.clearTimeout(timers.get(id));
  timers.delete(id);
}

export function closeNotice(id: number) {
  clearTimer(id);
  const next = notices.filter((entry) => entry.id !== id);
  if (next.length === notices.length) return;
  notices = next;
  emit();
}

function startTimer(entry: NoticeEntry) {
  clearTimer(entry.id);
  const duration =
    entry.duration ?? (entry.type === 'loading' ? 0 : DEFAULT_DURATION);
  if (duration > 0) {
    timers.set(
      entry.id,
      window.setTimeout(() => closeNotice(entry.id), duration),
    );
  }
}

function show(
  type: NoticeType,
  message: ReactNode,
  options: NoticeOptions = {},
): number {
  const id = nextId;
  nextId += 1;
  const entry: NoticeEntry = { ...options, id, type, message };
  notices = [...notices, entry];
  // Drop the oldest when too many pile up.
  notices
    .slice(0, Math.max(notices.length - MAX_NOTICES, 0))
    .forEach((old) => clearTimer(old.id));
  notices = notices.slice(-MAX_NOTICES);
  startTimer(entry);
  emit();
  return id;
}

/**
 * Changes a notice in place, e.g. a loading notice into success. Its timer
 * restarts from the new type and duration.
 */
function update(id: number, patch: NoticeUpdate) {
  const current = notices.find((entry) => entry.id === id);
  if (!current) return;
  // A new type without a duration gets that type's default duration.
  const duration =
    patch.duration ?? (patch.type ? undefined : current.duration);
  const next: NoticeEntry = { ...current, ...patch, duration, id };
  notices = notices.map((entry) => (entry.id === id ? next : entry));
  startTimer(next);
  emit();
}

interface PromiseMessages<T> {
  loading: ReactNode;
  success: ReactNode | ((value: T) => ReactNode);
  error: ReactNode | ((reason: unknown) => ReactNode);
}

/** Show a notice from anywhere; returns its id for `notice.close(id)`. */
export const notice = {
  info: (message: ReactNode, options?: NoticeOptions) =>
    show('info', message, options),
  success: (message: ReactNode, options?: NoticeOptions) =>
    show('success', message, options),
  warning: (message: ReactNode, options?: NoticeOptions) =>
    show('warning', message, options),
  error: (message: ReactNode, options?: NoticeOptions) =>
    show('error', message, options),
  /** Stays until updated or closed (duration 0 by default). */
  loading: (message: ReactNode, options?: NoticeOptions) =>
    show('loading', message, options),
  update,
  /**
   * Loading while the promise runs, then success or error in the same place.
   * Returns the promise, so it can be awaited.
   */
  promise<T>(promise: Promise<T>, messages: PromiseMessages<T>) {
    const id = show('loading', messages.loading);
    promise.then(
      (value) =>
        update(id, {
          type: 'success',
          message:
            typeof messages.success === 'function'
              ? messages.success(value)
              : messages.success,
        }),
      (reason: unknown) =>
        update(id, {
          type: 'error',
          message:
            typeof messages.error === 'function'
              ? messages.error(reason)
              : messages.error,
        }),
    );
    return promise;
  },
  close: closeNotice,
  clear() {
    timers.forEach((timer) => window.clearTimeout(timer));
    timers.clear();
    notices = [];
    emit();
  },
};
