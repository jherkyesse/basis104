import { useEffect, useLayoutEffect, useRef } from 'react';
import type { MouseEvent, RefObject } from 'react';

/**
 * Opens and closes a native `<dialog>` as a modal, for Modal and Drawer. The
 * browser puts it in the top layer, makes the page behind it inert, keeps
 * focus inside and turns Escape into `cancel`, which goes to `onClose` so the
 * parent decides through `open`.
 *
 * @param bodySelector The body, whose first field gets focus on open.
 * @returns A click handler for the dialog: a click on its backdrop closes it.
 */
export function useModalDialog(
  dialogRef: RefObject<HTMLDialogElement | null>,
  open: boolean,
  onClose: () => void,
  bodySelector: string,
  closeOnBackdrop: boolean,
) {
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
          `${bodySelector} :is(input, textarea, select):not(:disabled)`,
        )
        ?.focus();
    }
    if (!open && dialog.open) dialog.close();
  }, [dialogRef, open, bodySelector]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    function onCancel(e: Event) {
      e.preventDefault();
      onCloseRef.current();
    }
    dialog.addEventListener('cancel', onCancel);
    return () => dialog.removeEventListener('cancel', onCancel);
  }, [dialogRef]);

  return function onBackdropClick(e: MouseEvent<HTMLDialogElement>) {
    // A click on ::backdrop targets the dialog itself; the content fills the
    // dialog, so clicks inside land on its children.
    if (closeOnBackdrop && e.target === e.currentTarget) onCloseRef.current();
  };
}
