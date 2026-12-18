import { useId, useMemo, useRef, useState } from 'react';
import type { ChangeEvent, KeyboardEvent, MouseEvent } from 'react';
import { IoMdArrowDropdown, IoMdArrowDropup } from 'react-icons/io';
import { toText } from 'types';
import classNames from 'utils/classNames';
import FieldLabel, { fieldContainerProps } from '../FieldLabel';
import type { FieldLayoutProps } from '../FieldLabel';
import DropdownMenu from './DropdownMenu';
import { groupOptions } from './types';
import type { DropdownOption } from './types';

export type { DropdownOption } from './types';

export interface DropdownProps extends FieldLayoutProps {
  id?: string;
  className?: string;
  options?: DropdownOption[];
  /**
   * Option field naming its group (default 'group'). Options with a group are
   * shown under a title, groups in order of first appearance.
   */
  itemGroup?: string;
  /** Controlled selected value. */
  value?: unknown;
  /** Initial selected value when uncontrolled. */
  defaultValue?: unknown;
  required?: boolean;
  label?: string;
  placeholder?: string;
  /** Option field shown as text. */
  itemText?: string;
  /** Option field used as the value. */
  itemValue?: string;
  onChange?: (value: unknown, option: DropdownOption | null) => void;
}

const PAGE_SIZE = 5;

function keepFocus(e: MouseEvent) {
  e.preventDefault();
}

function Dropdown({
  id,
  sm,
  md,
  lg,
  labelPosition,
  labelWidth,
  rounded,
  options = [],
  value,
  defaultValue = null,
  required = false,
  label = '',
  placeholder = '',
  itemText = 'text',
  itemValue = 'value',
  itemGroup = 'group',
  onChange,
  className,
}: DropdownProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const inputRef = useRef<HTMLInputElement>(null);
  const [innerValue, setInnerValue] = useState<unknown>(defaultValue);
  const selectedValue = value === undefined ? innerValue : value;
  const selectedOption = useMemo(
    () => options.find((option) => option[itemValue] === selectedValue) ?? null,
    [options, itemValue, selectedValue],
  );
  const selectedText = selectedOption ? toText(selectedOption[itemText]) : '';

  const [placement, setPlacement] = useState<'top100' | 'bottom100' | null>(
    null,
  );
  const open = placement !== null;
  // Text typed by the user; null means "show the selected option's text".
  const [query, setQuery] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(-1);

  // Filtered, then ordered by group: the keyboard follows the order on screen,
  // and a group keeps its title while any of its options match.
  const { ordered: filteredOptions, rows } = useMemo(() => {
    const lowerQuery = query?.toLowerCase();
    const matching = lowerQuery
      ? options.filter((option) =>
          toText(option[itemText]).toLowerCase().includes(lowerQuery),
        )
      : options;
    return groupOptions(matching, itemGroup);
  }, [options, itemText, itemGroup, query]);

  function openMenu() {
    const input = inputRef.current;
    if (!input || open) return;
    const { y } = input.getBoundingClientRect();
    setPlacement(y / window.innerHeight > 0.66 ? 'bottom100' : 'top100');
    setActiveIndex(
      filteredOptions.findIndex(
        (option) => option[itemValue] === selectedValue,
      ),
    );
  }
  function closeMenu() {
    setPlacement(null);
    setQuery(null);
    setActiveIndex(-1);
  }
  function select(option: DropdownOption | null) {
    const nextValue = option ? option[itemValue] : null;
    if (value === undefined) setInnerValue(nextValue);
    if (nextValue !== selectedValue) onChange?.(nextValue, option);
    closeMenu();
  }
  function onInputChange(e: ChangeEvent<HTMLInputElement>) {
    setQuery(e.target.value);
    setActiveIndex(0);
    openMenu();
  }
  function moveActive(delta: number) {
    const count = filteredOptions.length;
    if (!count) return;
    setActiveIndex((index) => {
      if (index < 0) return delta > 0 ? 0 : count - 1;
      return Math.min(Math.max(index + delta, 0), count - 1);
    });
  }
  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    switch (e.key) {
      case 'ArrowDown':
      case 'ArrowUp':
        e.preventDefault();
        if (!open) openMenu();
        else moveActive(e.key === 'ArrowDown' ? 1 : -1);
        break;
      case 'PageDown':
      case 'PageUp':
        if (!open) return;
        e.preventDefault();
        moveActive(e.key === 'PageDown' ? PAGE_SIZE : -PAGE_SIZE);
        break;
      case 'Enter':
        if (!open) return;
        e.preventDefault();
        if (filteredOptions[activeIndex]) select(filteredOptions[activeIndex]);
        break;
      case 'Escape':
        if (!open) return;
        e.preventDefault();
        closeMenu();
        break;
      case 'Tab':
        if (open) closeMenu();
        break;
      default:
    }
  }
  // Leaving the input closes the menu. Clicks inside the menu keep focus in the
  // input (their mousedown is cancelled), so no document-wide listener is needed.
  function onBlur() {
    if (!open) return;
    // Clearing the text clears the selection; any other unmatched text is dropped.
    if (query === '') select(null);
    else closeMenu();
  }
  function toggleMenu() {
    if (open) {
      closeMenu();
      return;
    }
    inputRef.current?.focus();
    openMenu();
  }

  return (
    <div
      className={classNames('inputContainer', className)}
      {...fieldContainerProps({
        sm,
        md,
        lg,
        labelPosition,
        labelWidth,
        rounded,
      })}
    >
      <FieldLabel label={label} required={required} htmlFor={inputId} />
      <div className="input">
        <input
          id={inputId}
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={`${inputId}-listbox`}
          aria-autocomplete="list"
          aria-activedescendant={
            open && activeIndex >= 0
              ? `${inputId}-option-${activeIndex}`
              : undefined
          }
          autoComplete="off"
          required={required}
          value={query ?? selectedText}
          onChange={onInputChange}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          onFocus={openMenu}
          onClick={openMenu}
          onBlur={onBlur}
        />
        {open && placement && (
          <DropdownMenu
            id={inputId}
            rows={rows}
            itemText={itemText}
            itemGroup={itemGroup}
            itemValue={itemValue}
            activeIndex={activeIndex}
            selectedValue={selectedValue}
            placement={placement}
            onSelect={select}
          />
        )}
        <button
          type="button"
          className="inputIconButton"
          aria-label={open ? 'close' : 'open'}
          tabIndex={-1}
          onMouseDown={keepFocus}
          onClick={toggleMenu}
        >
          {open ? <IoMdArrowDropup /> : <IoMdArrowDropdown />}
        </button>
      </div>
    </div>
  );
}

export default Dropdown;
