import { useId } from 'react';
import type { MouseEvent, ReactNode, SyntheticEvent } from 'react';
import classNames from 'utils/classNames';

export interface AccordionItem {
  key: string;
  title: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}

export interface AccordionProps {
  items: AccordionItem[];
  /** Allow several panels open at once. By default opening one closes the others. */
  multiple?: boolean;
  /** Panels open on first render. */
  defaultOpenKeys?: string[];
  /** Called whenever a panel opens or closes (including ones closed by another opening). */
  onToggle?: (key: string, open: boolean) => void;
  className?: string;
}

function preventToggle(e: MouseEvent) {
  e.preventDefault();
}

/**
 * Native `<details>` panels: the browser opens and closes them and handles the
 * keyboard, so toggling never re-renders React. Single-open mode uses the
 * native `name` grouping instead of state.
 */
function Accordion({
  items,
  multiple = false,
  defaultOpenKeys = [],
  onToggle,
  className,
}: AccordionProps) {
  const groupName = useId();
  return (
    <div className={classNames('accordion', className)}>
      {items.map(({ key, title, content, disabled = false }) => (
        <details
          key={key}
          className="accordionItem"
          name={multiple ? undefined : groupName}
          // Read once by the browser on mount; afterwards the DOM owns `open`.
          open={defaultOpenKeys.includes(key) || undefined}
          aria-disabled={disabled || undefined}
          onToggle={(e: SyntheticEvent<HTMLDetailsElement>) =>
            onToggle?.(key, e.currentTarget.open)
          }
        >
          <summary
            className="accordionTitle"
            tabIndex={disabled ? -1 : undefined}
            onClick={disabled ? preventToggle : undefined}
          >
            {title}
          </summary>
          <div className="accordionContent">{content}</div>
        </details>
      ))}
    </div>
  );
}

export default Accordion;
