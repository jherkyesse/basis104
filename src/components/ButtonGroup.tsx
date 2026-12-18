import type { ReactNode } from 'react';
import classNames from 'utils/classNames';

export interface ButtonGroupProps {
  /** Buttons (or a Menu whose trigger is a Button). */
  children: ReactNode;
  /** Pill-shaped ends on the first and last button. */
  rounded?: boolean;
  /** Accessible name of the group. */
  'aria-label'?: string;
  className?: string;
}

/**
 * Buttons joined into one control: inner corners are squared and the 1px
 * borders overlap. Pure CSS on a wrapper; the buttons stay native and keep
 * their own keyboard focus.
 */
function ButtonGroup({
  children,
  rounded = false,
  'aria-label': ariaLabel,
  className,
}: ButtonGroupProps) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={classNames('buttonGroup', className)}
      data-rounded={rounded || undefined}
    >
      {children}
    </div>
  );
}

export default ButtonGroup;
