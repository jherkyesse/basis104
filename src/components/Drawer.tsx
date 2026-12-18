import { useId, useRef } from 'react';
import type { ReactNode } from 'react';
import { IoMdClose } from 'react-icons/io';
import classNames from 'utils/classNames';
import { useLocale } from './locale';
import { useModalDialog } from './useModalDialog';

export type DrawerPlacement = 'right' | 'left' | 'top' | 'bottom';

export interface DrawerProps {
  open: boolean;
  /** Called on Escape, the close button and (unless disabled) a backdrop click. */
  onClose: () => void;
  title?: ReactNode;
  children?: ReactNode;
  /** Buttons or other actions, kept at the bottom of the panel. */
  footer?: ReactNode;
  /** The edge it opens from. */
  placement?: DrawerPlacement;
  /**
   * Width for left and right, height for top and bottom; it never exceeds
   * the viewport.
   */
  size?: number | string;
  closeOnBackdrop?: boolean;
  className?: string;
}

/**
 * A panel along one edge of the screen: a native modal `<dialog>`, like Modal.
 * The browser puts it in the top layer, makes the page behind it inert, keeps
 * focus inside and handles Escape. The header and footer stay in place while
 * the body scrolls. The body only renders while the drawer is open.
 */
function Drawer({
  open,
  onClose,
  title,
  children,
  footer,
  placement = 'right',
  size = 400,
  closeOnBackdrop = true,
  className,
}: DrawerProps) {
  const { t } = useLocale();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const onBackdropClick = useModalDialog(
    dialogRef,
    open,
    onClose,
    '.drawerBody',
    closeOnBackdrop,
  );
  const vertical = placement === 'top' || placement === 'bottom';

  return (
    // The dialog handles the keyboard natively (Escape → cancel).
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={dialogRef}
      className={classNames('drawer', className)}
      data-placement={placement}
      style={vertical ? { height: size } : { width: size }}
      aria-labelledby={title ? titleId : undefined}
      onClick={onBackdropClick}
    >
      {open && (
        <div className="drawerContent">
          <div className="drawerHeader">
            <div id={titleId} className="drawerTitle">
              {title}
            </div>
            <button
              type="button"
              className="modalClose"
              aria-label={t.close}
              onClick={onClose}
            >
              <IoMdClose />
            </button>
          </div>
          <div className="drawerBody">{children}</div>
          {footer && <div className="drawerFooter">{footer}</div>}
        </div>
      )}
    </dialog>
  );
}

export default Drawer;
