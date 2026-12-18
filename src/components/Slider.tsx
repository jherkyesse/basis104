import { useId, useLayoutEffect, useRef } from 'react';
import type { ChangeEvent, CSSProperties, ReactNode } from 'react';
import classNames from 'utils/classNames';
import FieldLabel, { fieldContainerProps } from './FieldLabel';
import type { FieldLayoutProps } from './FieldLabel';
import { useLocale } from './locale';

export type SliderValue = number | [number, number];

export interface SliderMark {
  value: number;
  /** Text under the tick; numbers in a plain array are shown with formatValue. */
  label?: ReactNode;
}

export interface SliderProps extends FieldLayoutProps {
  id?: string;
  label?: string;
  min?: number;
  max?: number;
  step?: number;
  /**
   * Controlled value: a number, or [from, to] for a range. Leave it undefined
   * to let the slider keep its own value (dragging then re-renders nothing).
   */
  value?: SliderValue;
  /** Initial value when uncontrolled; an array makes it a range slider. */
  defaultValue?: SliderValue;
  /** Called on every move with the new value (same shape as value). */
  onChange?: (value: SliderValue) => void;
  /** Show the value on the right of the label. */
  showValue?: boolean;
  formatValue?: (value: number) => string;
  /**
   * Ticks along the track. true: one at every step (the thumb already snaps
   * to steps). An array: ticks at those values, with labels.
   */
  marks?: boolean | (number | SliderMark)[];
  disabled?: boolean;
  name?: string;
  className?: string;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

/**
 * A slider for one value or a range. Native <input type="range"> elements, so
 * the browser handles dragging, the keyboard (arrows, Page Up/Down, Home/End)
 * and forms. While dragging, the fill and the value text are updated directly
 * in the DOM (CSS variables and textContent): no React render per move.
 */
function Slider({
  id,
  label,
  min = 0,
  max = 100,
  step = 1,
  value,
  defaultValue,
  onChange,
  showValue = false,
  formatValue = String,
  marks,
  disabled = false,
  name,
  sm,
  md,
  lg,
  labelPosition,
  labelWidth,
  rounded,
  className,
}: SliderProps) {
  const { t } = useLocale();
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const initial = value ?? defaultValue ?? min;
  const isRange = Array.isArray(initial);
  const controlled = value !== undefined;
  const [initialFrom, initialTo] = isRange ? initial : [min, initial];

  const rootRef = useRef<HTMLDivElement>(null);
  const fromRef = useRef<HTMLInputElement>(null);
  const toRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLOutputElement>(null);

  /** Reads the inputs and paints the fill and the value text. */
  function sync() {
    const root = rootRef.current;
    const to = toRef.current;
    if (!root || !to) return;
    const span = max - min || 1;
    const toValue = Number(to.value);
    const fromValue = isRange ? Number(fromRef.current?.value ?? min) : min;
    root.style.setProperty('--slider-from', String((fromValue - min) / span));
    root.style.setProperty('--slider-to', String((toValue - min) / span));
    // When both thumbs meet near the end, keep the "from" thumb on top so it
    // can still be dragged back.
    fromRef.current?.toggleAttribute('data-top', fromValue > min + span / 2);
    if (outputRef.current) {
      outputRef.current.textContent = isRange
        ? `${formatValue(fromValue)} – ${formatValue(toValue)}`
        : formatValue(toValue);
    }
  }

  useLayoutEffect(sync);

  function onInput(which: 'from' | 'to') {
    return (e: ChangeEvent<HTMLInputElement>) => {
      const next = Number(e.target.value);
      if (!isRange) {
        sync();
        onChange?.(next);
        return;
      }
      const from = fromRef.current;
      const to = toRef.current;
      if (!from || !to) return;
      // Thumbs never cross.
      if (which === 'from' && next > Number(to.value)) from.value = to.value;
      if (which === 'to' && next < Number(from.value)) to.value = from.value;
      sync();
      onChange?.([Number(from.value), Number(to.value)]);
    };
  }

  const inputProps = {
    type: 'range',
    min,
    max,
    step,
    disabled,
    className: 'sliderInput',
  } as const;
  const valueProp = (current: number) =>
    controlled
      ? { value: clamp(current, min, max) }
      : { defaultValue: clamp(current, min, max) };
  const span = max - min || 1;
  let markList: SliderMark[] = [];
  if (marks === true) {
    const count = Math.floor((max - min) / step);
    // A tick per step, unless there are too many to tell apart.
    if (count <= 100) {
      markList = Array.from({ length: count + 1 }, (_, i) => ({
        value: min + i * step,
      }));
    }
  } else if (Array.isArray(marks)) {
    markList = marks.map((mark) =>
      typeof mark === 'number'
        ? { value: mark, label: formatValue(mark) }
        : mark,
    );
  }
  const hasMarkLabels = markList.some((mark) => mark.label !== undefined);
  const markStyle = (mark: SliderMark) =>
    ({ '--mark': (clamp(mark.value, min, max) - min) / span }) as CSSProperties;

  let currentFrom = initialFrom;
  let currentTo = initialTo;
  if (Array.isArray(value)) [currentFrom, currentTo] = value;
  else if (value !== undefined) currentTo = value;

  return (
    <div
      className={classNames('inputContainer', className)}
      {...fieldContainerProps({
        sm,
        md,
        lg,
        labelPosition,
        labelWidth,
        rounded,
      })}
    >
      {(label || showValue) && (
        <div className="sliderHeader">
          <FieldLabel label={label} htmlFor={inputId} />
          {showValue && (
            <output ref={outputRef} htmlFor={inputId} className="sliderValue" />
          )}
        </div>
      )}
      <div
        ref={rootRef}
        className="slider"
        data-range={isRange || undefined}
        aria-disabled={disabled || undefined}
        style={{ '--slider-from': 0, '--slider-to': 0 } as CSSProperties}
      >
        <div className="sliderTrack">
          <div className="sliderFill" />
        </div>
        {markList.length > 0 && (
          <div className="sliderMarks" aria-hidden="true">
            {markList.map((mark) => (
              <span
                key={mark.value}
                className="sliderTick"
                style={markStyle(mark)}
              />
            ))}
          </div>
        )}
        {isRange && (
          <input
            {...inputProps}
            {...valueProp(currentFrom)}
            ref={fromRef}
            name={name ? `${name}-from` : undefined}
            aria-label={t.rangeFrom(label ?? t.value)}
            onChange={onInput('from')}
          />
        )}
        <input
          {...inputProps}
          {...valueProp(currentTo)}
          ref={toRef}
          id={inputId}
          name={isRange && name ? `${name}-to` : name}
          aria-label={isRange ? t.rangeTo(label ?? t.value) : undefined}
          onChange={onInput('to')}
        />
      </div>
      {hasMarkLabels && (
        <div className="sliderMarkLabels" aria-hidden="true">
          {markList.map(
            (mark) =>
              mark.label !== undefined && (
                <span
                  key={mark.value}
                  className="sliderMarkLabel"
                  style={markStyle(mark)}
                >
                  {mark.label}
                </span>
              ),
          )}
        </div>
      )}
    </div>
  );
}

export default Slider;
