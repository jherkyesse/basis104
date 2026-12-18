import type { MouseEventHandler, ReactNode } from 'react';
import Button from './Button';
import type { ButtonColor } from './Button';
import ButtonGroup from './ButtonGroup';
import Menu from './Menu';
import type { MenuItem } from './Menu';
import { useLocale } from './locale';

export interface SplitButtonProps {
  /** The main action. */
  label: ReactNode;
  icon?: ReactNode;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /** Other actions, in the menu behind the arrow. */
  items: MenuItem[];
  onSelect?: (key: string) => void;
  color?: ButtonColor;
  outline?: boolean;
  rounded?: boolean;
  disabled?: boolean;
  /** Accessible name of the arrow button. */
  menuLabel?: string;
  className?: string;
}

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="splitButtonChevron">
      <path
        d="M4 6l4 4 4-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * A main action plus an arrow that opens a Menu of related actions. Two native
 * buttons in a ButtonGroup; the menu is the same popover Menu, aligned to the
 * right edge of the group.
 */
function SplitButton({
  label,
  icon,
  onClick,
  items,
  onSelect,
  color = 'tint',
  outline = false,
  rounded = false,
  disabled = false,
  menuLabel,
  className,
}: SplitButtonProps) {
  const { t } = useLocale();
  return (
    <ButtonGroup rounded={rounded} className={className}>
      <Button
        label={label}
        icon={icon}
        color={color}
        outline={outline}
        disabled={disabled}
        onClick={onClick}
      />
      <Menu
        placement="bottom-end"
        items={items}
        onSelect={onSelect}
        trigger={
          <Button
            className="splitButtonArrow"
            icon={<Chevron />}
            color={color}
            outline={outline}
            disabled={disabled}
            aria-label={menuLabel ?? t.moreActions}
          />
        }
      />
    </ButtonGroup>
  );
}

export default SplitButton;
