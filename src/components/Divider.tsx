import type { ReactNode } from 'react';
import classNames from 'utils/classNames';

export interface DividerProps {
  /** Text in the line. Without it the divider is a plain line. */
  children?: ReactNode;
  /** Where the text sits on the line. */
  align?: 'left' | 'center' | 'right';
  dashed?: boolean;
  className?: string;
}

/**
 * A horizontal line between sections, with or without a short text in it.
 * The lines are CSS pseudo-elements; the text keeps its own width.
 */
function Divider({
  children,
  align = 'center',
  dashed = false,
  className,
}: DividerProps) {
  if (children === undefined || children === null || children === '') {
    return (
      <hr
        className={classNames('divider', className)}
        data-dashed={dashed || undefined}
      />
    );
  }
  return (
    <div
      role="separator"
      className={classNames('divider dividerText', className)}
      data-align={align}
      data-dashed={dashed || undefined}
    >
      <span>{children}</span>
    </div>
  );
}

export default Divider;
