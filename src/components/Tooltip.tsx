import { useEffect, useId, useRef } from 'react';
import type { ReactNode } from 'react';
import classNames from 'utils/classNames';
import { placeFloating } from 'utils/floating';
import type { Placement } from 'utils/floating';

export type TooltipTrigger = 'hover' | 'active' | 'click';

export interface TooltipProps {
  /** The tooltip text or content. */
  content: ReactNode;
  children: ReactNode;
  /**
   * hover: while the pointer is over (or keyboard focus is in) the children.
   * active: while the pointer is pressed on them.
   * click: toggled by a click; closed by Escape or a click outside.
   */
  trigger?: TooltipTrigger;
  placement?: Placement;
  /** Delay before showing on hover, in ms. */
  delay?: number;
  disabled?: boolean;
  className?: string;
}

/**
 * A tooltip on a native popover, so it is never clipped by a scrolling or
 * overflow-hidden parent. Showing and hiding call showPopover()/hidePopover()
 * directly: no React state, so hovering re-renders nothing.
 */
function Tooltip({
  content,
  children,
  trigger = 'hover',
  placement = 'top',
  delay = 150,
  disabled = false,
  className,
}: TooltipProps) {
  const tipId = useId();
  const anchorRef = useRef<HTMLSpanElement>(null);
  const tipRef = useRef<HTMLSpanElement>(null);
  const timerRef = useRef(0);
  const wasOpenRef = useRef(false);

  function isOpen() {
    return !!tipRef.current?.matches(':popover-open');
  }
  function show() {
    const tip = tipRef.current;
    const anchor = anchorRef.current;
    if (disabled || !tip || !anchor || isOpen()) return;
    tip.showPopover();
    tip.dataset.side = placeFloating(anchor, tip, placement, 8);
  }
  function hide() {
    window.clearTimeout(timerRef.current);
    if (isOpen()) tipRef.current?.hidePopover();
  }
  function showLater() {
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(show, delay);
  }

  useEffect(() => {
    if (trigger !== 'active') return undefined;
    // Release anywhere ends an "active" tooltip.
    document.addEventListener('pointerup', hide);
    document.addEventListener('pointercancel', hide);
    return () => {
      document.removeEventListener('pointerup', hide);
      document.removeEventListener('pointercancel', hide);
    };
  });
  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const handlers = {
    hover: {
      onPointerEnter: showLater,
      onPointerLeave: hide,
      onFocus: show,
      onBlur: hide,
    },
    active: { onPointerDown: show },
    click: {
      // The browser light-dismisses an auto popover on pointerup, before the
      // click, so remember whether it was open when the press began.
      onPointerDown: () => {
        wasOpenRef.current = isOpen();
      },
      onClick: (e: { target: EventTarget }) => {
        if (tipRef.current?.contains(e.target as Node)) return;
        if (wasOpenRef.current) hide();
        else show();
        wasOpenRef.current = false;
      },
    },
  }[trigger];

  return (
    <span
      ref={anchorRef}
      className={classNames('tooltipAnchor', className)}
      aria-describedby={tipId}
      {...handlers}
    >
      {children}
      <span
        ref={tipRef}
        id={tipId}
        role="tooltip"
        // click: the browser closes it on Escape or a click outside (auto).
        // hover/active: shown and hidden by the handlers only (manual).
        popover={trigger === 'click' ? 'auto' : 'manual'}
        className="tooltip"
      >
        {content}
      </span>
    </span>
  );
}

export default Tooltip;
