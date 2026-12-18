type ClassValue = string | false | null | undefined;

/** Joins truthy class names with a space. */
export default function classNames(...values: ClassValue[]): string {
  return values.filter(Boolean).join(' ');
}
