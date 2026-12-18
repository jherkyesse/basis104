import classNames from 'utils/classNames';

export interface HrProps {
  className?: string;
}

/** A divider that runs edge to edge across its segment. */
function Hr({ className }: HrProps) {
  return <hr className={classNames('hr', className)} />;
}

export default Hr;
