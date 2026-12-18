import { useId, useLayoutEffect, useRef } from 'react';
import type { ChangeEvent } from 'react';
import classNames from 'utils/classNames';

export interface CheckboxProps {
  className?: string;
  disabled?: boolean;
  label?: string;
  /** Accessible name when there is no visible label. */
  'aria-label'?: string;
  checked?: boolean;
  /** Shows a "partially checked" mark; used by select-all checkboxes. */
  indeterminate?: boolean;
  /** Receives the new checked state and whether Shift was held. */
  onChange?: (checked: boolean, shiftKey: boolean) => void;
}

/**
 * A native checkbox: the browser draws it (tinted with `accent-color`) and
 * handles the keyboard, focus and form behaviour, with no icons to render.
 */
function Checkbox({
  className,
  disabled = false,
  label,
  'aria-label': ariaLabel,
  checked = false,
  indeterminate = false,
  onChange,
}: CheckboxProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();

  // `indeterminate` exists only as a DOM property, not as an attribute.
  useLayoutEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate;
  }, [indeterminate]);

  function onInputChange(e: ChangeEvent<HTMLInputElement>) {
    // React listens to `click` for checkboxes, so the native event carries Shift.
    const { shiftKey = false } = e.nativeEvent as Partial<MouseEvent>;
    onChange?.(e.target.checked, shiftKey);
  }

  return (
    <label
      htmlFor={inputId}
      className={classNames('checkbox', className)}
      aria-disabled={disabled}
    >
      <input
        ref={inputRef}
        id={inputId}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        readOnly={!onChange}
        aria-label={label ? undefined : (ariaLabel ?? 'select')}
        onChange={onInputChange}
      />
      {!!label && <span>{label}</span>}
    </label>
  );
}

export default Checkbox;
