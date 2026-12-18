import type { MouseEvent, ReactNode } from 'react';
import { IoMdClose } from 'react-icons/io';
import classNames from 'utils/classNames';
import type { ButtonColor } from './Button';
import { useLocale } from './locale';

export type TagColor = ButtonColor | 'neutral';
export type TagSize = 'sm' | 'md' | 'lg';

export interface TagProps {
  /** The text of the tag. */
  children?: ReactNode;
  /** Border, tint and text colour; neutral follows the text colour. */
  color?: TagColor;
  /** Relative to the surrounding text, so it also follows data-size. */
  size?: TagSize;
  /** An icon before the text. */
  icon?: ReactNode;
  /** A number after the text, such as how many items it stands for. */
  count?: number;
  /**
   * Shows a close button at the end. The tag does nothing on its own: remove
   * it, ask first, or do anything else here.
   */
  onClose?: (e: MouseEvent<HTMLButtonElement>) => void;
  /** Fully rounded ends (pill). */
  rounded?: boolean;
  className?: string;
  /** Accessible name of the close button when children is not plain text. */
  closeLabel?: string;
}

/**
 * A short label with a border: a status, a category, a filter in use. Colour,
 * size and corners are CSS only; a tag with onClose gets a close button at
 * its end, and one with count shows the number there.
 */
function Tag({
  children,
  color = 'neutral',
  size = 'md',
  icon,
  count,
  onClose,
  rounded = false,
  className,
  closeLabel,
}: TagProps) {
  const { t } = useLocale();
  const label =
    closeLabel ??
    (typeof children === 'string' || typeof children === 'number'
      ? String(children)
      : '');
  return (
    <span
      className={classNames('tag', className)}
      data-color={color}
      // Not data-size: that attribute sets the text size of a whole region.
      data-tag-size={size}
      data-rounded={rounded || undefined}
    >
      {icon && (
        <span className="tagIcon" aria-hidden="true">
          {icon}
        </span>
      )}
      {children != null && <span className="tagLabel">{children}</span>}
      {count != null && <span className="tagCount">{count}</span>}
      {onClose && (
        <button
          type="button"
          className="tagClose"
          aria-label={label ? t.removeTag(label) : t.close}
          onClick={onClose}
        >
          <IoMdClose aria-hidden />
        </button>
      )}
    </span>
  );
}

export default Tag;
