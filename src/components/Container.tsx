import type { ReactNode } from 'react';
import classNames from 'utils/classNames';

export interface ContainerProps {
  className?: string;
  children?: ReactNode;
}

function Container({ className, children }: ContainerProps) {
  return (
    <div
      className={classNames('relative flexColumn w100 container', className)}
    >
      {children}
    </div>
  );
}

export default Container;
