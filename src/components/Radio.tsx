import { useId } from 'react';
import type { ChangeEvent, ReactNode } from 'react';
import classNames from 'utils/classNames';

export interface RadioOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export interface RadioGroupProps {
  options: RadioOption[];
  /** Controlled value. Leave it undefined to let the browser keep the choice. */
  value?: string | null;
  /** Initial value when uncontrolled. */
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Group title, rendered as the fieldset legend. */
  label?: ReactNode;
  /** row: side by side · column: one per line. */
  direction?: 'row' | 'column';
  name?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
}

/**
 * A set of native radio buttons in a fieldset. The browser draws them (tinted
 * with accent-color) and handles the arrow keys, which move and select within
 * the group, and form submission.
 */
function RadioGroup({
  options,
  value,
  defaultValue,
  onChange,
  label,
  direction = 'row',
  name,
  disabled = false,
  required = false,
  className,
}: RadioGroupProps) {
  const generatedName = useId();
  const groupName = name ?? generatedName;
  const controlled = value !== undefined;

  function onInputChange(e: ChangeEvent<HTMLInputElement>) {
    onChange?.(e.target.value);
  }

  return (
    <fieldset
      className={classNames('radioGroup', className)}
      data-direction={direction}
      disabled={disabled}
    >
      {label !== undefined && <legend className="label">{label}</legend>}
      <div className="radioOptions">
        {options.map((option) => (
          <label
            key={option.value}
            htmlFor={`${groupName}-${option.value}`}
            className="radio"
            aria-disabled={disabled || option.disabled || undefined}
          >
            <input
              id={`${groupName}-${option.value}`}
              type="radio"
              name={groupName}
              value={option.value}
              disabled={option.disabled}
              required={required}
              {...(controlled
                ? { checked: value === option.value, readOnly: !onChange }
                : { defaultChecked: defaultValue === option.value })}
              onChange={onInputChange}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default RadioGroup;
