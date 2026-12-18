import type { ReactNode } from 'react';
import classNames from 'utils/classNames';

export interface SegmentProps {
  className?: string;
  children?: ReactNode;
}

/** A flat card: hairline border and rounded corners, no shadow. */
function Segment({ className, children }: SegmentProps) {
  return (
    <section className={classNames('relative segment', className)}>
      {children}
    </section>
  );
}

export default Segment;
