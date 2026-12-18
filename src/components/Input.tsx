import { useId, useRef, useState } from 'react';
import type {
  ChangeEvent,
  HTMLInputTypeAttribute,
  KeyboardEvent as ReactKeyboardEvent,
  MouseEvent as ReactMouseEvent,
  ReactNode,
  Ref,
} from 'react';
import { IoIosCloseCircleOutline } from 'react-icons/io';
import { IoEyeOffOutline, IoEyeOutline } from 'react-icons/io5';
import classNames from 'utils/classNames';
import { validate } from 'utils/validator';
import type { KeyboardType } from 'utils/validator';
import FieldLabel, { fieldContainerProps } from './FieldLabel';
import type { FieldLayoutProps } from './FieldLabel';
import { useLocale } from './locale';

export interface InputProps extends FieldLayoutProps {
  id?: string;
  name?: string;
  label?: string | null;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  /**
   * Controlled inputs always show `value`; uncontrolled ones use it as the
   * initial value and keep their text in the DOM, so typing does not re-render.
   * Defaults to controlled when `onChange` is given.
   */
  controlled?: boolean;
  value?: string | null;
  autoFocus?: boolean;
  autoComplete?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
  type?: HTMLInputTypeAttribute;
  keyboardType?: KeyboardType;
  /** Pattern used when `keyboardType` is `custom`. */
  regular?: RegExp | string | null;
  /** Show the clear button. */
  clearable?: boolean;
  /**
   * Password inputs only: an eye button that shows and hides the text.
   * On by default for type="password".
   */
  revealable?: boolean;
  /** Inside the box, before the text: an icon or a short text such as `$`. */
  prefix?: ReactNode;
  /** Inside the box, after the text: a unit such as `kg`, or a small icon. */
  suffix?: ReactNode;
  /** Joined to the box on the left: a text such as `https://`, or a Button. */
  addonBefore?: ReactNode;
  /** Joined to the box on the right: usually a Button, such as Search. */
  addonAfter?: ReactNode;
  /** Called with the current text when Enter is pressed. */
  onPressEnter?: (value: string) => void;
  /** The native input, to read an uncontrolled value from an addon button. */
  ref?: Ref<HTMLInputElement>;
}

function keepFocus(e: ReactMouseEvent) {
  // The input keeps focus (and its :focus-within ring) when the button is pressed.
  e.preventDefault();
}

export default function Input({
  id,
  name,
  sm,
  md,
  lg,
  labelPosition,
  labelWidth,
  rounded,
  label = null,
  required = false,
  disabled = false,
  className,
  controlled,
  value = null,
  autoFocus = false,
  autoComplete,
  placeholder,
  onChange,
  type = 'text',
  keyboardType = 'default',
  regular = null,
  clearable = true,
  revealable = true,
  prefix,
  suffix,
  addonBefore,
  addonAfter,
  onPressEnter,
  ref,
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const inputRef = useRef<HTMLInputElement>(null);
  // Re-renders only when the message changes (React skips equal strings).
  const [errorMessage, setErrorMessage] = useState('');
  const isControlled = controlled ?? onChange !== undefined;
  const { t } = useLocale();
  // Only the eye button changes it; the input keeps its text and caret.
  const [revealed, setRevealed] = useState(false);
  const isPassword = type === 'password';
  const showReveal = isPassword && revealable;

  function changeValue(nextValue: string) {
    setErrorMessage(
      validate({ type: keyboardType, value: nextValue, regular }),
    );
    onChange?.(nextValue);
  }
  function onInputChange(e: ChangeEvent<HTMLInputElement>) {
    changeValue(e.target.value);
  }
  function setInputRef(node: HTMLInputElement | null) {
    inputRef.current = node;
    if (typeof ref === 'function') return ref(node);
    const objectRef = ref;
    if (objectRef) objectRef.current = node;
    return undefined;
  }
  function onKeyDown(e: ReactKeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
      onPressEnter?.(e.currentTarget.value);
    }
  }
  function clearValue() {
    const input = inputRef.current;
    if (!input) return;
    if (!isControlled) input.value = '';
    changeValue('');
    input.focus();
  }

  const field = (
    <div className="input">
      {prefix !== undefined && <span className="inputAffix">{prefix}</span>}
      <input
        ref={setInputRef}
        id={inputId}
        name={name}
        // eslint-disable-next-line jsx-a11y/no-autofocus
        autoFocus={autoFocus}
        autoComplete={autoComplete}
        type={showReveal && revealed ? 'text' : type}
        {...(isControlled
          ? { value: value ?? '' }
          : { defaultValue: value ?? '' })}
        required={required}
        disabled={disabled}
        aria-invalid={!!errorMessage}
        aria-describedby={errorMessage ? `${inputId}-error` : undefined}
        onChange={onInputChange}
        onKeyDown={onPressEnter ? onKeyDown : undefined}
        placeholder={placeholder}
      />
      {clearable && !disabled && (
        <button
          type="button"
          className="inputIconButton"
          aria-label={t.clear}
          tabIndex={-1}
          onMouseDown={keepFocus}
          onClick={clearValue}
        >
          <IoIosCloseCircleOutline />
        </button>
      )}
      {showReveal && (
        <button
          type="button"
          className="inputIconButton inputRevealButton"
          aria-label={revealed ? t.hidePassword : t.showPassword}
          aria-pressed={revealed}
          aria-controls={inputId}
          disabled={disabled}
          onMouseDown={keepFocus}
          onClick={() => setRevealed((current) => !current)}
        >
          {revealed ? <IoEyeOffOutline /> : <IoEyeOutline />}
        </button>
      )}
      {suffix !== undefined && <span className="inputAffix">{suffix}</span>}
      {!!errorMessage && (
        <div id={`${inputId}-error`} role="alert" className="inputErrorMessage">
          {errorMessage}
        </div>
      )}
    </div>
  );
  const hasAddon = addonBefore !== undefined || addonAfter !== undefined;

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
      {hasAddon ? (
        <div className="inputGroup">
          {addonBefore !== undefined && (
            <div className="inputAddon">{addonBefore}</div>
          )}
          {field}
          {addonAfter !== undefined && (
            <div className="inputAddon">{addonAfter}</div>
          )}
        </div>
      ) : (
        field
      )}
    </div>
  );
}
