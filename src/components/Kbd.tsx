import { Fragment } from 'react';
import classNames from 'utils/classNames';

export interface KbdProps {
  /** One key per item, e.g. ['Ctrl', 'K']. */
  keys: string[];
  className?: string;
  /**
   * Keep the keys on touch devices (phones, tablets: no hover, a coarse
   * pointer). By default a shortcut hint is hidden there, because there is no
   * keyboard to press it on; an Input suffix holding only the keys goes too.
   * Pass true where the keys are content, e.g. a table of shortcuts.
   */
  showOnTouch?: boolean;
}

/**
 * A keyboard shortcut, e.g. Ctrl K. Native <kbd> elements, so screen readers
 * and copy/paste treat it as keys. Fits in an Input suffix or a Menu item.
 * Hidden on touch devices unless showOnTouch is set (one CSS media query, no
 * JavaScript).
 */
function Kbd({ keys, className, showOnTouch = false }: KbdProps) {
  return (
    <kbd
      className={classNames('kbdGroup', className)}
      data-touch={showOnTouch ? 'show' : undefined}
    >
      {keys.map((key, index) => (
        // Keys can repeat (Ctrl Ctrl); their order never changes.
        // eslint-disable-next-line react/no-array-index-key
        <Fragment key={index}>
          <kbd className="kbd">{key}</kbd>
        </Fragment>
      ))}
    </kbd>
  );
}

export default Kbd;
