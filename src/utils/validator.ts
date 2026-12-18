export type KeyboardType =
  | 'default'
  | 'numeric'
  | 'number'
  | 'alphabet'
  | 'uppercase'
  | 'lowercase'
  | 'opeNo'
  | 'custom';

type Validation = (value: string, regular?: RegExp | string | null) => boolean;

const validationMethodMap: Record<KeyboardType, Validation> = {
  default: () => true,
  // Contains at least one digit.
  numeric: (value) => /\d+/.test(value),
  // Optional minus sign followed by digits.
  number: (value) => /^-?\d+$/.test(value),
  alphabet: (value) => /^[a-zA-Z]*$/.test(value),
  uppercase: (value) => /^[A-Z]*$/.test(value),
  lowercase: (value) => /^[a-z]*$/.test(value),
  // Up to 4 digits, an optional dot, up to 3 digits: XXXX.XXX
  opeNo: (value) => /^\d{0,4}\.?\d{0,3}$/.test(value),
  custom: (value, regular) => {
    if (!regular) return true;
    const regExp = typeof regular === 'string' ? new RegExp(regular) : regular;
    return regExp.test(value);
  },
};

const validationResultMap: Record<KeyboardType, string> = {
  default: '',
  numeric: 'Invalid input. Please enter at least one digit.',
  number: 'Invalid input. Please enter an integer.',
  alphabet: 'Invalid input. Please enter letters only.',
  uppercase: 'Invalid input. Please enter uppercase.',
  lowercase: 'Invalid input. Please enter lowercase.',
  opeNo: 'Invalid input. Please enter XXXX.XXX',
  custom: 'Invalid input',
};

export interface ValidateOptions {
  type?: KeyboardType;
  value: string;
  regular?: RegExp | string | null;
}

/** Returns an error message, or an empty string when the value is valid. */
export function validate({
  type = 'default',
  value,
  regular,
}: ValidateOptions): string {
  const isValid = validationMethodMap[type](value, regular);
  return isValid ? '' : validationResultMap[type];
}
