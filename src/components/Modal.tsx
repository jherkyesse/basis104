import { useEffect, useId, useLayoutEffect, useRef } from 'react';
import type { MouseEvent, ReactNode } from 'react';
import { IoMdClose } from 'react-icons/io';
import classNames from 'utils/classNames';
import { useLocale } from './locale';

export interface ModalProps {
  open: boolean;
  /** Called on Escape, the close button and (unless disabled) a backdrop click. */
  onClose: () => void;
  title?: ReactNode;
  children?: ReactNode;
  /** Buttons or other actions, right-aligned below the body. */
  footer?: ReactNode;
  /** Width of the dialog; it never exceeds the viewport. */
  width?: number | string;
  closeOnBackdrop?: boolean;
  className?: string;
}

/**
 * A native modal `<dialog>`. The browser puts it in the top layer, makes the
 * page behind it inert, keeps focus inside and handles Escape, so there is no
 * portal, focus trap or scroll lock in JavaScript. The body only renders while
 * the dialog is open.
 */
function Modal({
  open,
  onClose,
  title,
  children,
  footer,
  width = 520,
  closeOnBackdrop = true,
  className,
}: ModalProps) {
  const { t } = useLocale();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      // The body mounts before the dialog opens, so a field's autoFocus has no
      // effect; focus the first field ourselves (otherwise the browser picks the
      // first focusable element, the close button).
      dialog
        .querySelector<HTMLElement>(
          '.modalBody :is(input, textarea, select):not(:disabled)',
        )
        ?.focus();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // Escape fires `cancel`; let the parent decide by closing through `open`.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    function onCancel(e: Event) {
      e.preventDefault();
      onCloseRef.current();
    }
    dialog.addEventListener('cancel', onCancel);
    return () => dialog.removeEventListener('cancel', onCancel);
  }, []);

  function onBackdropClick(e: MouseEvent<HTMLDialogElement>) {
    // A click on ::backdrop targets the dialog itself; the content fills the
    // dialog, so clicks inside land on its children.
    if (closeOnBackdrop && e.target === e.currentTarget) onClose();
  }

  return (
    // The dialog handles the keyboard natively (Escape → cancel).
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={dialogRef}
      className={classNames('modal', className)}
      style={{ width }}
      aria-labelledby={title ? titleId : undefined}
      onClick={onBackdropClick}
    >
      {open && (
        <div className="modalContent">
          <div className="modalHeader">
            <div id={titleId} className="modalTitle">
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
          <div className="modalBody">{children}</div>
          {footer && <div className="modalFooter">{footer}</div>}
        </div>
      )}
    </dialog>
  );
}

export default Modal;
