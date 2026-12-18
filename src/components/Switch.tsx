import { useId } from 'react';
import type { ChangeEvent } from 'react';
import classNames from 'utils/classNames';

export interface SwitchProps {
  checked?: boolean;
  /** Initial state when uncontrolled (no `checked`). */
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  /** Accessible name when there is no visible label. */
  'aria-label'?: string;
  disabled?: boolean;
  name?: string;
  className?: string;
}

/**
 * An on/off switch: a native checkbox with role="switch", drawn in CSS. The
 * browser handles the keyboard (Space) and forms; the thumb moves with a
 * transform, without a transition.
 */
function Switch({
  checked,
  defaultChecked,
  onChange,
  label,
  'aria-label': ariaLabel,
  disabled = false,
  name,
  className,
}: SwitchProps) {
  const id = useId();
  const controlled = checked !== undefined;
  return (
    <label
      htmlFor={id}
      className={classNames('switch', className)}
      aria-disabled={disabled || undefined}
    >
      <input
        id={id}
        name={name}
        type="checkbox"
        role="switch"
        className="switchInput"
        {...(controlled ? { checked } : { defaultChecked })}
        readOnly={controlled && !onChange}
        disabled={disabled}
        aria-label={label ? undefined : ariaLabel}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          onChange?.(e.target.checked)
        }
      />
      {!!label && <span>{label}</span>}
    </label>
  );
}

export default Switch;
