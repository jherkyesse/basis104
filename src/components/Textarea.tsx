import { useId } from 'react';
import FieldLabel, { fieldContainerProps } from './FieldLabel';
import type { FieldLayoutProps } from './FieldLabel';

export interface TextareaProps extends FieldLayoutProps {
  id?: string;
  name?: string;
  label?: string;
  required?: boolean;
  disabled?: boolean;
  /**
   * Controlled value. Leave it undefined to let the textarea keep its own text
   * in the DOM, so typing does not re-render.
   */
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  rows?: number;
  onChange?: (value: string) => void;
}

export default function Textarea({
  id,
  name,
  sm,
  md,
  lg,
  labelPosition,
  labelWidth,
  rounded,
  label = '',
  required = false,
  disabled = false,
  value,
  defaultValue = '',
  placeholder = '',
  rows = 3,
  onChange,
}: TextareaProps) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  return (
    <div
      className="inputContainer"
      {...fieldContainerProps({
        sm,
        md,
        lg,
        labelPosition,
        labelWidth,
        rounded,
      })}
    >
      <FieldLabel label={label} required={required} htmlFor={textareaId} />
      <div className="textarea">
        <textarea
          id={textareaId}
          name={name}
          rows={rows}
          {...(value === undefined ? { defaultValue } : { value })}
          required={required}
          disabled={disabled}
          placeholder={placeholder}
          onChange={(e) => onChange?.(e.target.value)}
        />
      </div>
    </div>
  );
}
