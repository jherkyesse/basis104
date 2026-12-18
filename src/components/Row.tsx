import type { ReactNode } from 'react';

export interface RowProps {
  children?: ReactNode;
}

function Row({ children }: RowProps) {
  return <div className="row">{children}</div>;
}

export default Row;
