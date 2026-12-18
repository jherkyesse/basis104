import { useLayoutEffect, useRef, useSyncExternalStore } from 'react';
import {
  IoMdAlert,
  IoMdCheckmarkCircle,
  IoMdClose,
  IoMdCloseCircle,
  IoMdInformationCircle,
} from 'react-icons/io';
import { closeNotice, getNotices, subscribe } from './store';
import type { NoticeType } from './store';
import { useLocale } from '../locale';

export { notice } from './store';
export type { NoticeOptions, NoticeType, NoticeUpdate } from './store';

const icons: Record<Exclude<NoticeType, 'loading'>, typeof IoMdAlert> = {
  info: IoMdInformationCircle,
  success: IoMdCheckmarkCircle,
  warning: IoMdAlert,
  error: IoMdCloseCircle,
};

/**
 * Renders the notices shown with `notice.*()`. Mount it once, near the root.
 * The stack is a manual popover, so it sits in the top layer: above modals too,
 * and clickable while a modal makes the rest of the page inert.
 */
function NoticeHost() {
  const { t } = useLocale();
  const notices = useSyncExternalStore(subscribe, getNotices, getNotices);
  const hostRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const host = hostRef.current;
    if (!host?.showPopover) return;
    if (host.matches(':popover-open')) host.hidePopover();
    // Showing again after each change keeps the stack above a dialog opened later.
    if (notices.length) host.showPopover();
  }, [notices]);

  return (
    <div
      ref={hostRef}
      popover="manual"
      className="noticeHost"
      role="region"
      aria-label={t.notifications}
    >
      {notices.map(({ id, type, title, message }) => {
        const Icon = type === 'loading' ? null : icons[type];
        return (
          <div
            key={id}
            className="notice"
            data-type={type}
            role={type === 'error' ? 'alert' : 'status'}
            aria-busy={type === 'loading' || undefined}
          >
            {Icon ? (
              <Icon className="noticeIcon" aria-hidden />
            ) : (
              <span className="noticeIcon noticeSpinner" aria-hidden />
            )}
            <div className="noticeText">
              {title && <div className="noticeTitle">{title}</div>}
              <div>{message}</div>
            </div>
            <button
              type="button"
              className="noticeClose"
              aria-label={t.close}
              onClick={() => closeNotice(id)}
            >
              <IoMdClose />
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default NoticeHost;
