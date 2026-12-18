import type { CSSProperties } from 'react';
import type { ColumnSpan } from 'types';
import RenderRequired from './RenderRequired';

export interface FieldLabelProps {
  label?: string | null;
  required?: boolean;
  htmlFor?: string;
}

/** Label row shared by Input, Textarea and Dropdown. */
function FieldLabel({ label, required = false, htmlFor }: FieldLabelProps) {
  return (
    <label className="label" htmlFor={htmlFor}>
      {label}
      <RenderRequired required={required} />
    </label>
  );
}

export type LabelPosition = 'top' | 'left';

/** Layout props shared by every labelled field. */
export interface FieldLayoutProps {
  sm?: ColumnSpan;
  md?: ColumnSpan;
  lg?: ColumnSpan;
  /** top: label above the field. left: on the same line, for dense forms. */
  labelPosition?: LabelPosition;
  /** Label column width when labelPosition is left, so fields line up. */
  labelWidth?: number | string;
  /** Fully rounded (pill) field and addons. */
  rounded?: boolean;
}

/** Attributes for a field's `.inputContainer`. */
export function fieldContainerProps({
  sm = 12,
  md,
  lg,
  labelPosition = 'top',
  labelWidth,
  rounded = false,
}: FieldLayoutProps) {
  return {
    'data-rounded': rounded || undefined,
    'data-sm': sm,
    'data-md': md ?? sm,
    'data-lg': lg ?? md ?? sm,
    'data-label': labelPosition,
    style:
      labelWidth === undefined
        ? undefined
        : ({
            '--label-width':
              typeof labelWidth === 'number' ? `${labelWidth}px` : labelWidth,
          } as CSSProperties),
  };
}

export default FieldLabel;
