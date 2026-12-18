import { useEffect, useRef, useState } from 'react';
import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from 'react';
import classNames from 'utils/classNames';
import { useLocale } from './locale';

export type ButtonColor =
  'tint' | 'blue' | 'red' | 'orange' | 'yellow' | 'green' | 'purple' | 'pink';

export interface ButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'color' | 'onClick'
> {
  outline?: boolean;
  color?: ButtonColor;
  label?: ReactNode;
  icon?: ReactNode;
  /** Fully rounded ends (pill). */
  rounded?: boolean;
  /**
   * Busy state: a spinner (and loadingLabel), aria-busy, and the button acts
   * disabled. It keeps focus, so keyboard users are not dropped mid-request.
   */
  loading?: boolean;
  /**
   * Text shown beside the spinner while busy, e.g. "Saving…"; true shows the
   * localized "Processing…". Without it the spinner alone replaces the label.
   * The button is sized for both, so its width never jumps.
   */
  loadingLabel?: ReactNode | true;
  /**
   * When onClick returns a Promise (an async handler, an API call) the button
   * is busy until it settles, resolved or rejected. Default true.
   */
  autoLoading?: boolean;
  /** May return a Promise: see autoLoading. */
  onClick?: (event: MouseEvent<HTMLButtonElement>) => unknown;
}

function isThenable(value: unknown): value is PromiseLike<unknown> {
  return (
    typeof value === 'object' &&
    value !== null &&
    typeof (value as PromiseLike<unknown>).then === 'function'
  );
}

/**
 * A native button. The press feedback is a CSS `transform: scale` on the content
 * (see `.button:active`), so pressing never re-renders the component and the
 * browser only re-composites, without layout or paint.
 *
 * Busy state: the label and the busy content share one grid cell, so switching
 * between them changes visibility only, never the button's size.
 */
function Button({
  className,
  outline = false,
  color = 'tint',
  label,
  icon,
  rounded = false,
  loading = false,
  loadingLabel,
  autoLoading = true,
  onClick,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  const { t } = useLocale();
  const [pending, setPending] = useState(false);
  const mountedRef = useRef(false);
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const busy = loading || pending;
  // The busy layer is kept (hidden) whenever it has text, so the width is
  // reserved for the longer of the two from the start.
  const showBusyLayer = busy || loadingLabel !== undefined;
  const busyText = loadingLabel === true ? t.processing : loadingLabel;

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (busy) {
      // Acts disabled: no second request, no form submit.
      event.preventDefault();
      return;
    }
    const result = onClick?.(event);
    if (!autoLoading || !isThenable(result)) return;
    setPending(true);
    const done = () => {
      if (mountedRef.current) setPending(false);
    };
    // Both outcomes end the busy state; the caller still sees the rejection.
    result.then(done, done);
  }

  return (
    <button
      // The type is a prop with a default, so it is always set.
      // eslint-disable-next-line react/button-has-type
      type={type}
      className={classNames('button', color, className)}
      data-outline={outline}
      data-rounded={rounded || undefined}
      data-busy={showBusyLayer ? busy : undefined}
      aria-busy={busy || undefined}
      aria-disabled={busy || undefined}
      onClick={handleClick}
      {...rest}
    >
      <span className="buttonContent">
        {icon}
        {label}
        {children}
      </span>
      {showBusyLayer && (
        <span className="buttonBusy" aria-hidden={!busy}>
          <span className="buttonSpinner" />
          {busyText}
        </span>
      )}
    </button>
  );
}

export default Button;
