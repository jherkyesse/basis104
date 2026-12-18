import type { ReactNode } from 'react';
import classNames from 'utils/classNames';

export type MessageType = 'info' | 'success' | 'warning' | 'error';

export interface MessageProps {
  /** Colour: info follows the theme tint; the others use the status colours. */
  type?: MessageType;
  /** A small label on the left, e.g. "Virtualized" or "Beta". */
  tag?: ReactNode;
  /** An icon on the left (instead of, or with, the tag). */
  icon?: ReactNode;
  /** Bold first line. */
  title?: ReactNode;
  children?: ReactNode;
  /** Shown on the right, e.g. a link or a small Button. */
  action?: ReactNode;
  className?: string;
}

/**
 * A static message in the page flow: a note, a hint or a warning that stays
 * where it is (for messages that come and go, use notice). Plain markup and
 * CSS: no state, no effects.
 */
function Message({
  type = 'info',
  tag,
  icon,
  title,
  children,
  action,
  className,
}: MessageProps) {
  return (
    <div className={classNames('message', className)} data-type={type}>
      {icon !== undefined && <span className="messageIcon">{icon}</span>}
      {tag !== undefined && <span className="messageTag">{tag}</span>}
      <div className="messageBody">
        {title !== undefined && <div className="messageTitle">{title}</div>}
        {children}
      </div>
      {action !== undefined && <div className="messageAction">{action}</div>}
    </div>
  );
}

export default Message;
