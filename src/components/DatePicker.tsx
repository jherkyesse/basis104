import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent, MouseEvent as ReactMouseEvent } from 'react';
import { IoCalendarClearOutline } from 'react-icons/io5';
import { IoIosCloseCircleOutline } from 'react-icons/io';
import classNames from 'utils/classNames';
import { placeFloating } from 'utils/floating';
import Button from './Button';
import Calendar, { sameDay, startOfDay } from './Calendar';
import type { DateRange } from './Calendar';
import FieldLabel, { fieldContainerProps } from './FieldLabel';
import type { FieldLayoutProps } from './FieldLabel';
import { useLocale } from './locale';

interface DatePickerBaseProps extends FieldLayoutProps {
  id?: string;
  name?: string;
  label?: string | null;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  /** Show the clear button when there is a value. */
  clearable?: boolean;
  min?: Date;
  max?: Date;
  isDateDisabled?: (date: Date) => boolean;
  weekStartsOn?: 0 | 1;
  /** Month and weekday names; the LocaleProvider's locale by default. */
  locale?: string;
  /** Text of a date in the field. Defaults to YYYY-MM-DD, which can be typed. */
  format?: (date: Date) => string;
  className?: string;
}

export interface DatePickerSingleProps extends DatePickerBaseProps {
  mode?: 'single';
  value?: Date | null;
  defaultValue?: Date | null;
  onChange?: (date: Date | null) => void;
}

export interface DatePickerRangeProps extends DatePickerBaseProps {
  mode: 'range';
  value?: DateRange;
  defaultValue?: DateRange;
  onChange?: (range: DateRange) => void;
}

export type DatePickerProps = DatePickerSingleProps | DatePickerRangeProps;

const pad = (n: number) => String(n).padStart(2, '0');
function isoDate(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Reads year, month and day in that order: 2026-12-17, 2026/12/17, 2026.12.17, 20261217. */
export function parseDate(text: string): Date | null {
  const trimmed = text.trim();
  const match =
    /^(\d{4})[-/.\s年](\d{1,2})[-/.\s月](\d{1,2})日?$/.exec(trimmed) ??
    /^(\d{4})(\d{2})(\d{2})$/.exec(trimmed);
  if (!match) return null;
  const [year, month, day] = match.slice(1).map(Number);
  const date = new Date(year, month - 1, day);
  // Rejects 2026-02-31 and the like instead of rolling over.
  return date.getMonth() === month - 1 && date.getDate() === day ? date : null;
}

function keepFocus(e: ReactMouseEvent) {
  e.preventDefault();
}

type AnyProps = DatePickerBaseProps & {
  mode?: 'single' | 'range';
  value?: Date | null | DateRange;
  defaultValue?: Date | null | DateRange;
  onChange?: ((date: Date | null) => void) | ((range: DateRange) => void);
};

/**
 * A date field with a Calendar in a popover. In single mode the date can also
 * be typed (YYYY-MM-DD); ArrowDown or Alt+ArrowDown opens the calendar, Escape
 * closes it and returns focus to the field. The calendar is only mounted while
 * open.
 */
function DatePicker(props: DatePickerProps) {
  const {
    id,
    name,
    label = null,
    placeholder,
    required = false,
    disabled = false,
    clearable = true,
    min,
    max,
    isDateDisabled,
    weekStartsOn,
    locale,
    format = isoDate,
    sm,
    md,
    lg,
    labelPosition,
    labelWidth,
    rounded,
    className,
    mode,
    value: valueProp,
    defaultValue,
    onChange,
  } = props as AnyProps;
  const { t } = useLocale();
  const isRange = mode === 'range';
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const popoverId = `${inputId}-calendar`;
  const fieldRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  const controlled = valueProp !== undefined;
  const [ownValue, setOwnValue] = useState<Date | null | DateRange>(
    () => defaultValue ?? (isRange ? [null, null] : null),
  );
  const value = controlled ? valueProp : ownValue;
  const range = isRange ? ((value as DateRange) ?? [null, null]) : null;
  const single = isRange ? null : ((value as Date | null) ?? null);

  let display = '';
  if (range) {
    if (range[0])
      display = `${format(range[0])} → ${range[1] ? format(range[1]) : ''}`;
  } else if (single) display = format(single);

  // The typed text, until it is committed; reset whenever the value changes.
  const [text, setText] = useState(display);
  const [shownDisplay, setShownDisplay] = useState(display);
  if (shownDisplay !== display) {
    setShownDisplay(display);
    setText(display);
  }

  function commit(next: Date | null | DateRange) {
    if (!controlled) setOwnValue(next);
    (onChange as ((v: typeof next) => void) | undefined)?.(next);
  }

  function close() {
    const popover = popoverRef.current;
    if (popover?.matches(':popover-open')) popover.hidePopover();
    inputRef.current?.focus();
  }

  useEffect(() => {
    const popover = popoverRef.current;
    if (!popover) return undefined;
    function closeOnScroll(e: Event) {
      if (popover?.contains(e.target as Node)) return;
      if (popover?.matches(':popover-open')) popover.hidePopover();
    }
    function onToggle(e: Event) {
      const isOpen = (e as ToggleEvent).newState === 'open';
      setOpen(isOpen);
      if (isOpen && popover && fieldRef.current) {
        placeFloating(fieldRef.current, popover, 'bottom-start', 4);
        window.addEventListener('scroll', closeOnScroll, {
          capture: true,
          once: true,
        });
        window.addEventListener('resize', closeOnScroll, { once: true });
      }
      if (!isOpen && popover?.contains(document.activeElement)) {
        inputRef.current?.focus();
      }
    }
    popover.addEventListener('toggle', onToggle);
    return () => {
      popover.removeEventListener('toggle', onToggle);
      window.removeEventListener('scroll', closeOnScroll, { capture: true });
      window.removeEventListener('resize', closeOnScroll);
    };
  }, []);

  // Placed again once the calendar has rendered and has its size.
  useEffect(() => {
    if (open && popoverRef.current && fieldRef.current) {
      placeFloating(fieldRef.current, popoverRef.current, 'bottom-start', 4);
    }
  }, [open]);

  function openCalendar() {
    if (disabled) return;
    const popover = popoverRef.current;
    if (popover && !popover.matches(':popover-open')) popover.showPopover();
  }

  function onInputKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      openCalendar();
    } else if (e.key === 'Enter' && !isRange && !e.nativeEvent.isComposing) {
      commitText();
    }
  }

  function commitText() {
    if (isRange) return;
    if (!text.trim()) {
      if (single) commit(null);
      return;
    }
    const parsed = parseDate(text);
    const allowed =
      parsed &&
      !(min && parsed < startOfDay(min)) &&
      !(max && parsed > startOfDay(max)) &&
      !isDateDisabled?.(parsed);
    if (allowed && !sameDay(parsed, single)) commit(parsed);
    else setText(display);
  }

  function clear() {
    commit(isRange ? [null, null] : null);
    setText('');
    inputRef.current?.focus();
  }

  const calendarProps = {
    min,
    max,
    isDateDisabled,
    weekStartsOn,
    locale,
    autoFocus: true,
  };
  const today = startOfDay(new Date());
  const todayAllowed =
    !(min && today < startOfDay(min)) &&
    !(max && today > startOfDay(max)) &&
    !isDateDisabled?.(today);
  const footer = (
    <>
      {!isRange && (
        <Button
          outline
          label={t.today}
          disabled={!todayAllowed}
          onClick={() => {
            commit(today);
            close();
          }}
        />
      )}
      <span className="flex1" />
      <Button
        outline
        label={t.clear}
        onClick={() => {
          commit(isRange ? [null, null] : null);
          close();
        }}
      />
    </>
  );
  const hasValue = isRange ? !!range?.[0] : !!single;

  return (
    <div
      className={classNames('inputContainer datePicker', className)}
      {...fieldContainerProps({
        sm,
        md,
        lg,
        labelPosition,
        labelWidth,
        rounded,
      })}
    >
      <FieldLabel label={label} required={required} htmlFor={inputId} />
      <div ref={fieldRef} className="input">
        <input
          ref={inputRef}
          id={inputId}
          name={name}
          value={text}
          readOnly={isRange}
          required={required}
          disabled={disabled}
          placeholder={placeholder ?? (isRange ? '' : 'YYYY-MM-DD')}
          autoComplete="off"
          inputMode="numeric"
          // ARIA date picker combobox: the field opens a dialog with a calendar.
          role="combobox"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={popoverId}
          onChange={(e) => setText(e.target.value)}
          onBlur={commitText}
          onKeyDown={onInputKeyDown}
          onClick={isRange ? openCalendar : undefined}
        />
        {clearable && hasValue && !disabled && (
          <button
            type="button"
            className="inputIconButton"
            aria-label={t.clear}
            tabIndex={-1}
            onMouseDown={keepFocus}
            onClick={clear}
          >
            <IoIosCloseCircleOutline />
          </button>
        )}
        <button
          type="button"
          className="inputIconButton inputRevealButton"
          aria-label={t.chooseDate}
          popoverTarget={popoverId}
          disabled={disabled}
          onMouseDown={keepFocus}
        >
          <IoCalendarClearOutline />
        </button>
      </div>
      <div
        ref={popoverRef}
        id={popoverId}
        popover="auto"
        role="dialog"
        aria-label={label ?? t.chooseDate}
        className="datePickerPopover"
      >
        {open &&
          (isRange ? (
            <Calendar
              {...calendarProps}
              mode="range"
              value={range ?? [null, null]}
              footer={footer}
              onChange={(next) => {
                commit(next);
                if (next[0] && next[1]) close();
              }}
            />
          ) : (
            <Calendar
              {...calendarProps}
              value={single}
              footer={footer}
              onChange={(next) => {
                commit(next);
                close();
              }}
            />
          ))}
      </div>
    </div>
  );
}

export default DatePicker;
