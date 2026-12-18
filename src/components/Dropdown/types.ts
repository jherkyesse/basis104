import { toText } from 'types';

export type DropdownOption = Record<string, unknown>;

/** One row of the menu: a group title or an option. */
export type DropdownRow =
  | { kind: 'group'; key: string; label: string }
  | { kind: 'option'; option: DropdownOption; index: number };

/**
 * Orders the options by group (groups in order of first appearance, options
 * keep their order inside a group) and adds a title row before each group.
 * Options without a group come first, untitled. Without any group, the
 * options are returned as they are. `index` is the option's position in
 * `ordered`, which is also the keyboard order.
 */
export function groupOptions(
  options: DropdownOption[],
  itemGroup: string,
): { ordered: DropdownOption[]; rows: DropdownRow[] } {
  const hasGroups = options.some((option) => option[itemGroup] != null);
  if (!hasGroups) {
    return {
      ordered: options,
      rows: options.map((option, index) => ({ kind: 'option', option, index })),
    };
  }
  const groups = new Map<string, DropdownOption[]>();
  const ungrouped: DropdownOption[] = [];
  options.forEach((option) => {
    const group = option[itemGroup];
    if (group == null || group === '') {
      ungrouped.push(option);
      return;
    }
    const label = toText(group);
    const list = groups.get(label);
    if (list) list.push(option);
    else groups.set(label, [option]);
  });
  const ordered: DropdownOption[] = [...ungrouped];
  const rows: DropdownRow[] = ungrouped.map((option, index) => ({
    kind: 'option',
    option,
    index,
  }));
  groups.forEach((list, label) => {
    rows.push({ kind: 'group', key: `group-${label}`, label });
    list.forEach((option) => {
      rows.push({ kind: 'option', option, index: ordered.length });
      ordered.push(option);
    });
  });
  return { ordered, rows };
}
