import { useEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import classNames from 'utils/classNames';
import { useLocale } from './locale';

export type DateRange = [Date | null, Date | null];

interface CalendarBaseProps {
  /** The first day of the week: 0 Sunday, 1 Monday. */
  weekStartsOn?: 0 | 1;
  /** Earliest and latest selectable days. */
  min?: Date;
  max?: Date;
  /** Days that cannot be picked, e.g. weekends. */
  isDateDisabled?: (date: Date) => boolean;
  /** Month shown first when there is no value. Defaults to today. */
  defaultMonth?: Date;
  /**
   * BCP 47 locale for month and weekday names. Defaults to the
   * LocaleProvider's locale.
   */
  locale?: string;
  /** Move focus to the selected (or today's) day when mounted, e.g. in a popover. */
  autoFocus?: boolean;
  /** Content under the grid, e.g. Today and Clear buttons. */
  footer?: ReactNode;
  className?: string;
}

export interface CalendarSingleProps extends CalendarBaseProps {
  mode?: 'single';
  value?: Date | null;
  defaultValue?: Date | null;
  onChange?: (date: Date) => void;
}

export interface CalendarRangeProps extends CalendarBaseProps {
  mode: 'range';
  value?: DateRange;
  defaultValue?: DateRange;
  onChange?: (range: DateRange) => void;
}

export type CalendarProps = CalendarSingleProps | CalendarRangeProps;

type View = 'days' | 'months' | 'years';

// ---- Date helpers (local time, day precision) ---------------------------------

export function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}
function addDays(date: Date, days: number) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}
function addMonths(date: Date, months: number) {
  const target = new Date(date.getFullYear(), date.getMonth() + months, 1);
  // Keep the day, clamped to the length of the target month.
  const lastDay = new Date(
    target.getFullYear(),
    target.getMonth() + 1,
    0,
  ).getDate();
  return new Date(
    target.getFullYear(),
    target.getMonth(),
    Math.min(date.getDate(), lastDay),
  );
}
export function sameDay(
  a: Date | null | undefined,
  b: Date | null | undefined,
) {
  return (
    !!a &&
    !!b &&
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}
function dayKey(date: Date) {
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

/** 6 weeks × 7 days, so the grid never changes height between months. */
function monthGrid(month: Date, weekStartsOn: number) {
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const offset = (first.getDay() - weekStartsOn + 7) % 7;
  const start = addDays(first, -offset);
  return Array.from({ length: 42 }, (_, index) => addDays(start, index));
}

const YEARS_PER_PAGE = 12;

function Chevron({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path
        d={
          direction === 'left'
            ? 'M10 3.5L5.5 8l4.5 4.5'
            : 'M6 3.5L10.5 8 6 12.5'
        }
      />
    </svg>
  );
}

/**
 * Arrow keys over a 3-column grid of buttons (months, years): moves DOM focus
 * only, no state, so nothing re-renders until a choice is made.
 */
function onPickerKeyDown(e: KeyboardEvent<HTMLDivElement>) {
  const delta: Record<string, number> = {
    ArrowLeft: -1,
    ArrowRight: 1,
    ArrowUp: -3,
    ArrowDown: 3,
  };
  const buttons = Array.from(
    e.currentTarget.querySelectorAll<HTMLButtonElement>(
      'button:not(:disabled)',
    ),
  );
  const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
  let next = -1;
  if (e.key in delta) next = index + delta[e.key];
  else if (e.key === 'Home') next = 0;
  else if (e.key === 'End') next = buttons.length - 1;
  else return;
  e.preventDefault();
  buttons[Math.min(Math.max(next, 0), buttons.length - 1)]?.focus();
}

/** Both modes' props in one shape; the mode says which value type is used. */
type AnyCalendarProps = CalendarBaseProps & {
  mode?: 'single' | 'range';
  value?: Date | null | DateRange;
  defaultValue?: Date | null | DateRange;
  onChange?: ((date: Date) => void) | ((range: DateRange) => void);
};

/**
 * A month calendar for one date or a range. Days are native buttons in a
 * grid; one is in the tab order and the arrow keys move between days
 * (Page Up/Down: month, Shift + Page Up/Down: year, Home/End: week).
 * The title opens a month picker, and its year a year picker.
 */
function Calendar(props: CalendarProps) {
  const {
    mode,
    value: valueProp,
    defaultValue,
    onChange,
    weekStartsOn = 0,
    min,
    max,
    isDateDisabled,
    defaultMonth,
    locale: localeProp,
    autoFocus = false,
    footer,
    className,
  } = props as AnyCalendarProps;
  const { locale: contextLocale, t } = useLocale();
  const locale = localeProp ?? contextLocale;
  const isRange = mode === 'range';
  const controlled = valueProp !== undefined;

  const [ownValue, setOwnValue] = useState<Date | null | DateRange>(
    () => defaultValue ?? (isRange ? [null, null] : null),
  );
  const value = controlled ? valueProp : ownValue;
  const [rangeStart, rangeEnd]: DateRange = isRange
    ? ((value as DateRange) ?? [null, null])
    : [value as Date | null, null];

  const today = useMemo(() => startOfDay(new Date()), []);
  const [focused, setFocused] = useState<Date>(() =>
    startOfDay(rangeStart ?? defaultMonth ?? today),
  );
  const [month, setMonth] = useState<Date>(
    () => new Date(focused.getFullYear(), focused.getMonth(), 1),
  );
  const [view, setView] = useState<View>('days');
  const rootRef = useRef<HTMLDivElement>(null);
  // Set before a state change that should move DOM focus after rendering.
  const focusAfterRenderRef = useRef<string | null>(
    autoFocus ? '.calendarDay[tabindex="0"]' : null,
  );

  useEffect(() => {
    const selector = focusAfterRenderRef.current;
    if (!selector) return;
    focusAfterRenderRef.current = null;
    rootRef.current?.querySelector<HTMLElement>(selector)?.focus();
  });

  const formatters = useMemo(
    () => ({
      month: new Intl.DateTimeFormat(locale, {
        year: 'numeric',
        month: 'long',
      }),
      monthShort: new Intl.DateTimeFormat(locale, { month: 'short' }),
      year: new Intl.DateTimeFormat(locale, { year: 'numeric' }),
      weekday: new Intl.DateTimeFormat(locale, { weekday: 'narrow' }),
      weekdayLong: new Intl.DateTimeFormat(locale, { weekday: 'long' }),
      full: new Intl.DateTimeFormat(locale, { dateStyle: 'full' }),
    }),
    [locale],
  );
  const days = monthGrid(month, weekStartsOn);
  const weekdays = days.slice(0, 7);
  const year = month.getFullYear();
  const firstYear =
    year - (((year % YEARS_PER_PAGE) + YEARS_PER_PAGE) % YEARS_PER_PAGE);

  function isDisabled(date: Date) {
    if (min && date < startOfDay(min)) return true;
    if (max && date > startOfDay(max)) return true;
    return isDateDisabled?.(date) ?? false;
  }
  function isMonthOutOfBounds(y: number, m: number) {
    if (min && new Date(y, m + 1, 0) < startOfDay(min)) return true;
    if (max && new Date(y, m, 1) > startOfDay(max)) return true;
    return false;
  }
  function isYearOutOfBounds(y: number) {
    if (min && y < min.getFullYear()) return true;
    if (max && y > max.getFullYear()) return true;
    return false;
  }

  function showMonthOf(date: Date) {
    if (
      date.getFullYear() !== month.getFullYear() ||
      date.getMonth() !== month.getMonth()
    ) {
      setMonth(new Date(date.getFullYear(), date.getMonth(), 1));
    }
  }

  function select(date: Date) {
    if (isDisabled(date)) return;
    setFocused(date);
    showMonthOf(date);
    if (!isRange) {
      if (!controlled) setOwnValue(date);
      (onChange as CalendarSingleProps['onChange'])?.(date);
      return;
    }
    // First click starts a range; the second ends it (either order).
    let next: DateRange;
    if (!rangeStart || rangeEnd) next = [date, null];
    else if (date < rangeStart) next = [date, rangeStart];
    else next = [rangeStart, date];
    if (!controlled) setOwnValue(next);
    (onChange as CalendarRangeProps['onChange'])?.(next);
  }

  function onDaysKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const moves: Record<string, () => Date> = {
      ArrowLeft: () => addDays(focused, -1),
      ArrowRight: () => addDays(focused, 1),
      ArrowUp: () => addDays(focused, -7),
      ArrowDown: () => addDays(focused, 7),
      PageUp: () => addMonths(focused, e.shiftKey ? -12 : -1),
      PageDown: () => addMonths(focused, e.shiftKey ? 12 : 1),
      Home: () =>
        addDays(focused, -((focused.getDay() - weekStartsOn + 7) % 7)),
      End: () =>
        addDays(focused, 6 - ((focused.getDay() - weekStartsOn + 7) % 7)),
    };
    const move = moves[e.key];
    if (!move) return;
    e.preventDefault();
    const next = move();
    focusAfterRenderRef.current = `[data-day="${dayKey(next)}"]`;
    setFocused(next);
    showMonthOf(next);
  }

  /** Header arrows: a month, a year or a page of years, by view. */
  function step(direction: -1 | 1) {
    if (view === 'days') {
      setMonth(addMonths(month, direction));
      setFocused(addMonths(focused, direction));
    } else {
      const months = (view === 'months' ? 12 : 12 * YEARS_PER_PAGE) * direction;
      setMonth(addMonths(month, months));
    }
  }

  function openView(next: View) {
    focusAfterRenderRef.current = '.calendarPickerCell[tabindex="0"]';
    setView(next);
  }

  function chooseMonth(m: number) {
    const next = new Date(year, m, 1);
    setMonth(next);
    // Keep the focused day of month, clamped into the chosen month.
    const lastDay = new Date(year, m + 1, 0).getDate();
    setFocused(new Date(year, m, Math.min(focused.getDate(), lastDay)));
    focusAfterRenderRef.current = '.calendarDay[tabindex="0"]';
    setView('days');
  }

  function chooseYear(y: number) {
    setMonth(new Date(y, month.getMonth(), 1));
    openView('months');
  }

  const labels = {
    days: [t.previousMonth, t.nextMonth],
    months: [t.previousYear, t.nextYear],
    years: [t.previousYears, t.nextYears],
  }[view];

  let title: ReactNode;
  if (view === 'days') {
    title = (
      <button
        type="button"
        className="calendarTitle"
        aria-label={`${formatters.month.format(month)}, ${t.chooseMonth}`}
        onClick={() => openView('months')}
      >
        {formatters.month.format(month)}
      </button>
    );
  } else if (view === 'months') {
    title = (
      <button
        type="button"
        className="calendarTitle"
        aria-label={`${formatters.year.format(month)}, ${t.chooseYear}`}
        onClick={() => openView('years')}
      >
        {formatters.year.format(month)}
      </button>
    );
  } else {
    title = (
      <span className="calendarTitle" data-static>
        {formatters.year.format(new Date(firstYear, 0, 1))} –{' '}
        {formatters.year.format(new Date(firstYear + YEARS_PER_PAGE - 1, 0, 1))}
      </span>
    );
  }

  let body: ReactNode;
  if (view === 'months') {
    const current = focused.getFullYear() === year ? focused.getMonth() : 0;
    body = (
      // eslint-disable-next-line jsx-a11y/no-static-element-interactions
      <div className="calendarPicker" onKeyDown={onPickerKeyDown}>
        {Array.from({ length: 12 }, (_, m) => {
          const date = new Date(year, m, 1);
          return (
            <button
              key={m}
              type="button"
              className="calendarPickerCell"
              tabIndex={m === current ? 0 : -1}
              disabled={isMonthOutOfBounds(year, m)}
              data-selected={
                (rangeStart?.getFullYear() === year &&
                  rangeStart.getMonth() === m) ||
                undefined
              }
              data-today={
                (today.getFullYear() === year && today.getMonth() === m) ||
                undefined
              }
              aria-label={formatters.month.format(date)}
              onClick={() => chooseMonth(m)}
            >
              {formatters.monthShort.format(date)}
            </button>
          );
        })}
      </div>
    );
  } else if (view === 'years') {
    body = (
      // eslint-disable-next-line jsx-a11y/no-static-element-interactions
      <div className="calendarPicker" onKeyDown={onPickerKeyDown}>
        {Array.from({ length: YEARS_PER_PAGE }, (_, index) => {
          const y = firstYear + index;
          return (
            <button
              key={y}
              type="button"
              className="calendarPickerCell"
              tabIndex={y === year ? 0 : -1}
              disabled={isYearOutOfBounds(y)}
              data-selected={rangeStart?.getFullYear() === y || undefined}
              data-today={today.getFullYear() === y || undefined}
              onClick={() => chooseYear(y)}
            >
              {formatters.year.format(new Date(y, 0, 1))}
            </button>
          );
        })}
      </div>
    );
  } else {
    body = (
      <div
        className="calendarGrid"
        role="grid"
        // Focus lives on one day button; the grid itself is reachable from script only.
        tabIndex={-1}
        aria-label={formatters.month.format(month)}
        onKeyDown={onDaysKeyDown}
      >
        <div className="calendarRow" role="row">
          {weekdays.map((day) => (
            <div
              key={day.getDay()}
              className="calendarWeekday"
              role="columnheader"
              aria-label={formatters.weekdayLong.format(day)}
            >
              {formatters.weekday.format(day)}
            </div>
          ))}
        </div>
        {Array.from({ length: 6 }, (_, week) => (
          <div key={week} className="calendarRow" role="row">
            {days.slice(week * 7, week * 7 + 7).map((day) => {
              const outside = day.getMonth() !== month.getMonth();
              const start = sameDay(day, rangeStart);
              const end = sameDay(day, rangeEnd);
              const inRange =
                isRange &&
                !!rangeStart &&
                !!rangeEnd &&
                day > rangeStart &&
                day < rangeEnd;
              const selected = start || end;
              return (
                <div key={dayKey(day)} role="gridcell" aria-selected={selected}>
                  <button
                    type="button"
                    className="calendarDay"
                    data-day={dayKey(day)}
                    data-outside={outside || undefined}
                    data-today={sameDay(day, today) || undefined}
                    data-selected={selected || undefined}
                    data-range-start={
                      (isRange && start && !!rangeEnd) || undefined
                    }
                    data-range-end={(isRange && end) || undefined}
                    data-in-range={inRange || undefined}
                    tabIndex={sameDay(day, focused) ? 0 : -1}
                    disabled={isDisabled(day)}
                    aria-label={formatters.full.format(day)}
                    aria-current={sameDay(day, today) ? 'date' : undefined}
                    onClick={() => select(day)}
                    onFocus={() => {
                      if (!sameDay(day, focused)) setFocused(day);
                    }}
                  >
                    {day.getDate()}
                  </button>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={rootRef}
      className={classNames('calendar', className)}
      data-view={view}
    >
      <div className="calendarHeader">
        <button
          type="button"
          className="calendarNav"
          aria-label={labels[0]}
          onClick={() => step(-1)}
        >
          <Chevron direction="left" />
        </button>
        <div className="calendarTitleWrap" aria-live="polite">
          {title}
        </div>
        <button
          type="button"
          className="calendarNav"
          aria-label={labels[1]}
          onClick={() => step(1)}
        >
          <Chevron direction="right" />
        </button>
      </div>
      {body}
      {footer && <div className="calendarFooter">{footer}</div>}
    </div>
  );
}

export default Calendar;
