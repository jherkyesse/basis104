import { useRef, useState } from 'react';
import { IoSearchOutline } from 'react-icons/io5';
import {
  Button,
  Calendar,
  Checkbox,
  DatePicker,
  Dropdown,
  Input,
  Kbd,
  RadioGroup,
  Row,
  Slider,
  Switch,
  Textarea,
  useLocale,
} from 'components';
import type { DateRange, DropdownOption, SliderValue } from 'components';
import { createSimulationRequests } from '../../mockData';
import VirtualInspector, { UnderTheHood } from '../VirtualInspector';
import type { DocPageData } from '../types';
import { perLocale, tr, translate } from '../localize';

// ---- Input ------------------------------------------------------------------

function ControlledInput() {
  const [value, setValue] = useState('Jherk');
  return (
    <>
      <Input label={tr('Username')} value={value} onChange={setValue} />
      <p className="docsHint">
        {tr('value:')} <code>{JSON.stringify(value)}</code>
      </p>
    </>
  );
}

function AddonInputs() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  return (
    <>
      <Row>
        <Input
          sm={6}
          label={tr('Website')}
          addonBefore="https://"
          addonAfter=".com"
          value="basis104"
        />
        <Input
          sm={6}
          ref={inputRef}
          label={tr('Search')}
          placeholder={tr('Part number, then Enter or Search')}
          onPressEnter={setQuery}
          addonAfter={
            <Button
              icon={<IoSearchOutline />}
              label={tr('Search')}
              onClick={() => setQuery(inputRef.current?.value ?? '')}
            />
          }
        />
      </Row>
      <p className="docsHint">
        {tr('searched:')} <code>{JSON.stringify(query)}</code>
      </p>
    </>
  );
}

const shiftOptions = perLocale(() => [
  { text: tr('Day'), value: 'D' },
  { text: 'Night', value: 'N' },
]);

function DenseForm() {
  return (
    <>
      <Row>
        <Input
          sm={4}
          labelPosition="left"
          labelWidth={80}
          label={tr('Lot ID')}
          value="TMNK01.1"
        />
        <Input
          sm={4}
          labelPosition="left"
          labelWidth={80}
          label={tr('Product')}
          value="N05-A"
        />
        <Input
          sm={4}
          labelPosition="left"
          labelWidth={80}
          label={tr('Qty')}
          suffix="pcs"
          keyboardType="number"
          value="25"
        />
      </Row>
      <Row>
        <Input
          sm={4}
          labelPosition="left"
          labelWidth={80}
          label={tr('Operator')}
          required
        />
        <Dropdown
          sm={4}
          labelPosition="left"
          labelWidth={80}
          label={tr('Shift')}
          options={shiftOptions()}
          defaultValue="D"
        />
        <Input
          sm={4}
          labelPosition="left"
          labelWidth={80}
          label={tr('Very long label name wraps')}
        />
      </Row>
      <Textarea
        labelPosition="left"
        labelWidth={80}
        label={tr('Remark')}
        rows={2}
      />
    </>
  );
}

const affixFields = perLocale(
  (): {
    label: string;
    prefix?: string;
    suffix?: string;
    value: string;
  }[] => [
    { label: tr('Qty'), suffix: 'pcs', value: '1200' },
    { label: 'Unit price', prefix: '$', value: '12.50' },
    { label: 'Weight', suffix: 'kg', value: '3.2' },
    { label: 'Temp.', suffix: '°C', value: '25' },
    { label: 'Lead time', suffix: 'days', value: '14' },
    { label: 'Yield', suffix: '%', value: '98.6' },
    { label: 'Tolerance', prefix: '±', suffix: 'mm', value: '0.05' },
  ],
);

function AffixFields() {
  const { locale } = useLocale();
  return (
    <div className="docsFieldGrid">
      {affixFields().map(({ label, prefix, suffix, value }) => (
        <Input
          key={label}
          label={translate(label, locale)}
          prefix={prefix}
          suffix={suffix && translate(suffix, locale)}
          keyboardType="number"
          value={value}
          clearable={false}
        />
      ))}
      <Input
        label={translate('Lot', locale)}
        prefix={<IoSearchOutline />}
        placeholder="TMNK…"
      />
    </div>
  );
}

export const inputPage: DocPageData = {
  id: 'input',
  title: 'Input',
  group: 'Form',
  description:
    'A text field with a label, built-in validation and a clear button. The focus ring is pure CSS (:focus-within); uncontrolled inputs keep their text in the DOM, so typing does not re-render.',
  importCode: "import { Input } from 'basis104';",
  examples: [
    {
      title: 'Uncontrolled',
      description:
        'Without onChange the input keeps its own text; value is only the initial text.',
      code: `<Input label="Address" placeholder="Please enter address..." />`,
      Demo: () => (
        <Input
          label={tr('Address')}
          placeholder={tr('Please enter address...')}
        />
      ),
    },
    {
      title: 'Controlled',
      description:
        'With onChange the input shows value and reports every change.',
      code: `const [value, setValue] = useState('Jherk');
<Input label="Username" value={value} onChange={setValue} />`,
      Demo: ControlledInput,
    },
    {
      title: 'Validation',
      description:
        'keyboardType checks the text as it is typed and shows the message under the field. Try typing letters into Quantity.',
      code: `<Input keyboardType="number" label="Quantity" />
<Input keyboardType="uppercase" label="Part prefix" value="TMNK01" />
<Input keyboardType="custom" regular={/^N\\d{2}$/} label="Tech" value="N05" />`,
      Demo: () => (
        <Row>
          <Input
            sm={4}
            keyboardType="number"
            label={tr('Quantity')}
            placeholder="0"
          />
          <Input
            sm={4}
            keyboardType="uppercase"
            label={tr('Part prefix')}
            value="TMNK01"
          />
          <Input
            sm={4}
            keyboardType="custom"
            regular={/^N\d{2}$/}
            label={tr('Tech (N + 2 digits)')}
            value="N05"
          />
        </Row>
      ),
    },
    {
      title: 'States',
      code: `<Input required label="Required" />
<Input disabled label="Disabled" value="Read only" />
<Input type="password" label="Password" clearable={false} />`,
      Demo: () => (
        <Row>
          <Input sm={4} required label={tr('Required')} />
          <Input sm={4} disabled label={tr('Disabled')} value="Read only" />
          <Input
            sm={4}
            type="password"
            label={tr('Password')}
            autoComplete="new-password"
            clearable={false}
          />
        </Row>
      ),
    },
    {
      title: 'Prefix and suffix',
      description:
        'Text or an icon inside the box, such as a currency, a unit or a search icon. Values like these are short, so the fields can be narrow: eight fit on one line and the form stays dense yet easy to read.',
      code: `<Input label="Qty" suffix="pcs" keyboardType="number" value="1200" />
<Input label="Unit price" prefix="$" keyboardType="number" value="12.50" />
<Input label="Weight" suffix="kg" keyboardType="number" value="3.2" />
<Input label="Temp." suffix="°C" keyboardType="number" value="25" />
<Input label="Lead time" suffix="days" keyboardType="number" value="14" />
<Input label="Yield" suffix="%" keyboardType="number" value="98.6" />
<Input label="Tolerance" prefix="±" suffix="mm" keyboardType="number" value="0.05" />
<Input label="Lot" prefix={<IoSearchOutline />} placeholder="TMNK…" />`,
      Demo: AffixFields,
    },
    {
      title: 'Addon',
      description:
        'addonBefore / addonAfter join text or a Button to the edge of the box, full height. With an uncontrolled input, read the text through ref; onPressEnter fires on Enter.',
      code: `<Input label="Website" addonBefore="https://" addonAfter=".com" />

const inputRef = useRef<HTMLInputElement>(null);
<Input
  ref={inputRef}
  label="Search"
  onPressEnter={setQuery}
  addonAfter={
    <Button
      icon={<IoSearchOutline />}
      label="Search"
      onClick={() => setQuery(inputRef.current?.value ?? '')}
    />
  }
/>`,
      Demo: AddonInputs,
    },
    {
      title: 'Built-in button',
      description:
        'A Button in suffix (or prefix) sits inside the box: two size steps smaller, inset from the border, and it never makes the box taller. Use it for an action on the text itself; use addonAfter for the main action of the field.',
      code: `<Input label="Verification" suffix={<Button label="Send code" />} />
<Input label="Coupon" suffix={<Button label="Apply" />} />`,
      Demo: () => (
        <Row>
          <Input
            sm={6}
            label={tr('Verification')}
            placeholder={tr('6-digit code')}
            suffix={<Button label={tr('Send code')} />}
          />
          <Input
            sm={6}
            label={tr('Coupon')}
            placeholder={tr('Coupon code')}
            suffix={<Button label={tr('Apply')} />}
          />
        </Row>
      ),
    },
    {
      title: 'Password',
      description:
        'type="password" gets an eye button that shows and hides the text. It is a real button: reachable with Tab, announced as "Show password" / "Hide password" (in the current language) with aria-pressed. revealable={false} removes it.',
      code: `<Input type="password" label="Password" />
<Input type="password" label="PIN" revealable={false} />`,
      Demo: () => (
        <Row>
          <Input
            sm={6}
            type="password"
            label={tr('Password')}
            value="basis104"
            autoComplete="new-password"
            clearable={false}
          />
          <Input
            sm={6}
            type="password"
            label={tr('PIN (no eye)')}
            revealable={false}
            autoComplete="off"
          />
        </Row>
      ),
    },
    {
      title: 'Shortcut hint',
      description:
        'A text suffix can be a keyboard shortcut: Kbd renders native <kbd> keys. On phones and tablets (no hover, a coarse pointer) the hint is removed automatically, suffix included, since there is no keyboard to press it on; showOnTouch keeps keys that are content, like the keyboard table on the overview.',
      code: `<Input prefix={<IoSearchOutline />} placeholder="Search" suffix={<Kbd keys={['Ctrl', 'K']} />} />`,
      Demo: () => (
        <Row>
          <Input
            sm={6}
            label={tr('Search')}
            prefix={<IoSearchOutline />}
            placeholder={tr('Search docs')}
            clearable={false}
            suffix={<Kbd keys={['Ctrl', 'K']} />}
          />
          <Input
            sm={6}
            label={tr('Command')}
            placeholder={tr('Run a command')}
            clearable={false}
            suffix={<Kbd keys={['⌘', 'Shift', 'P']} />}
          />
        </Row>
      ),
    },
    {
      title: 'Rounded',
      description:
        'rounded gives the field and its addons pill ends. Textarea and Dropdown take it too. By design, corners follow the density: Dense caps them at 1.5× the field padding, and Tight makes every corner square, so a corner never cuts into the text.',
      code: `<Input rounded prefix={<IoSearchOutline />} placeholder="Search" />
<Input rounded addonAfter={<Button label="Subscribe" />} />`,
      Demo: () => (
        <Row>
          <Input
            sm={6}
            rounded
            label={tr('Search')}
            prefix={<IoSearchOutline />}
            placeholder={tr('Search')}
          />
          <Input
            sm={6}
            rounded
            label={tr('Newsletter')}
            placeholder={tr('Email')}
            addonAfter={<Button label={tr('Subscribe')} />}
          />
        </Row>
      ),
    },
    {
      title: 'Inline label (dense layout)',
      description:
        'labelPosition="left" keeps the label and the field on one line, so more fields fit on screen. labelWidth gives every label the same column; long labels wrap onto more lines inside that column, and the field stays level with the first line. Textarea and Dropdown take the same props.',
      code: `<Input labelPosition="left" labelWidth={80} label="Lot ID" />
<Dropdown labelPosition="left" labelWidth={80} label="Shift" options={shiftOptions} />
<Textarea labelPosition="left" labelWidth={80} label="Remark" rows={2} />`,
      Demo: DenseForm,
    },
  ],
  api: [
    {
      title: 'Input props',
      rows: [
        {
          name: 'label',
          type: 'string | null',
          description: 'Label above the field.',
        },
        {
          name: 'value',
          type: 'string | null',
          description:
            'Shown text (controlled) or initial text (uncontrolled).',
        },
        {
          name: 'onChange',
          type: '(value: string) => void',
          description:
            'Called with the new text. Giving it makes the input controlled.',
        },
        {
          name: 'controlled',
          type: 'boolean',
          default: 'onChange !== undefined',
          description: 'Force controlled or uncontrolled mode.',
        },
        {
          name: 'keyboardType',
          type: "'default' | 'numeric' | 'number' | 'alphabet' | 'uppercase' | 'lowercase' | 'opeNo' | 'custom'",
          default: "'default'",
          description: 'Validation rule.',
        },
        {
          name: 'regular',
          type: 'RegExp | string',
          description: 'Pattern for keyboardType="custom".',
        },
        {
          name: 'type',
          type: 'HTMLInputTypeAttribute',
          default: "'text'",
          description: 'Native input type.',
        },
        {
          name: 'required',
          type: 'boolean',
          default: 'false',
          description: 'Marks the label with * and sets required.',
        },
        {
          name: 'disabled',
          type: 'boolean',
          default: 'false',
          description: 'Disables the field and hides the clear button.',
        },
        {
          name: 'clearable',
          type: 'boolean',
          default: 'true',
          description: 'Show the clear button.',
        },
        {
          name: 'revealable',
          type: 'boolean',
          default: 'true',
          description:
            'type="password" only: the eye button that shows the text.',
        },
        {
          name: 'placeholder',
          type: 'string',
          description: 'Placeholder text.',
        },
        {
          name: 'sm / md / lg',
          type: '1 … 12',
          default: '12',
          description: 'Share of a Row (out of 12) per breakpoint.',
        },
        {
          name: 'labelPosition',
          type: "'top' | 'left'",
          default: "'top'",
          description:
            'left puts the label and the field on one line, for dense forms.',
        },
        {
          name: 'rounded',
          type: 'boolean',
          default: 'false',
          description:
            'Fully rounded (pill) ends. By design, Dense caps the corners and Tight makes them square.',
        },
        {
          name: 'labelWidth',
          type: 'number | string',
          description:
            'Label column width when labelPosition is left (px for numbers), so fields in a column line up.',
        },
        {
          name: 'prefix / suffix',
          type: 'ReactNode',
          description:
            'Inside the box, before / after the text: a unit, a currency, an icon, or a built-in Button (shown two sizes smaller, inset from the border).',
        },
        {
          name: 'addonBefore / addonAfter',
          type: 'ReactNode',
          description:
            'Joined to the left / right edge of the box, full height: text, or a suffix Button such as Search.',
        },
        {
          name: 'onPressEnter',
          type: '(value: string) => void',
          description: 'Called with the current text when Enter is pressed.',
        },
        {
          name: 'ref',
          type: 'Ref<HTMLInputElement>',
          description:
            'The native <input>, e.g. to read an uncontrolled value from an addon button.',
        },
        {
          name: 'id / name / autoComplete / autoFocus',
          type: 'native',
          description: 'Passed to the <input>.',
        },
      ],
    },
  ],
};

// ---- Textarea ---------------------------------------------------------------

function ControlledTextarea() {
  const [value, setValue] = useState('');
  return (
    <Textarea
      label={tr('Description ({count} characters)').replace(
        '{count}',
        String(value.length),
      )}
      rows={4}
      value={value}
      onChange={setValue}
      placeholder={tr('Please enter description...')}
    />
  );
}

export const textareaPage: DocPageData = {
  id: 'textarea',
  title: 'Textarea',
  group: 'Form',
  description:
    'A multi-line text field. Like Input, it is uncontrolled unless value is given.',
  importCode: "import { Textarea } from 'basis104';",
  examples: [
    {
      title: 'Uncontrolled',
      code: `<Textarea label="Notes" rows={3} defaultValue="Typing here re-renders nothing." />`,
      Demo: () => (
        <Textarea
          label={tr('Notes')}
          rows={3}
          defaultValue={tr('Typing here re-renders nothing.')}
        />
      ),
    },
    {
      title: 'Controlled',
      code: `const [value, setValue] = useState('');
<Textarea label={\`Description (\${value.length} characters)\`} value={value} onChange={setValue} />`,
      Demo: ControlledTextarea,
    },
    {
      title: 'Inline label',
      description:
        'labelPosition="left" puts the label beside the textarea, level with its first line. Use the same labelWidth as the inputs around it so the fields line up.',
      code: `<Input labelPosition="left" labelWidth={90} label="Lot ID" />
<Textarea labelPosition="left" labelWidth={90} label="Remark" rows={3} />
<Textarea labelPosition="left" labelWidth={90} label="Reason for hold" rows={2} />`,
      Demo: () => (
        <>
          <Input
            labelPosition="left"
            labelWidth={90}
            label={tr('Lot ID')}
            value="TMNK01.1"
          />
          <Textarea
            labelPosition="left"
            labelWidth={90}
            label={tr('Remark')}
            rows={3}
          />
          <Textarea
            labelPosition="left"
            labelWidth={90}
            label={tr('Reason for hold')}
            rows={2}
          />
        </>
      ),
    },
  ],
  api: [
    {
      title: 'Textarea props',
      rows: [
        {
          name: 'label',
          type: 'string',
          description: 'Label above the field.',
        },
        { name: 'value', type: 'string', description: 'Controlled text.' },
        {
          name: 'defaultValue',
          type: 'string',
          default: "''",
          description: 'Initial text when uncontrolled.',
        },
        {
          name: 'onChange',
          type: '(value: string) => void',
          description: 'Called with the new text.',
        },
        {
          name: 'rows',
          type: 'number',
          default: '3',
          description: 'Visible lines; the user can resize vertically.',
        },
        {
          name: 'required / disabled',
          type: 'boolean',
          default: 'false',
          description: 'Native states.',
        },
        {
          name: 'placeholder',
          type: 'string',
          description: 'Placeholder text.',
        },
        {
          name: 'sm / md / lg',
          type: '1 … 12',
          default: '12',
          description: 'Share of a Row.',
        },
        {
          name: 'labelPosition',
          type: "'top' | 'left'",
          default: "'top'",
          description:
            'left puts the label and the field on one line, for dense forms.',
        },
        {
          name: 'rounded',
          type: 'boolean',
          default: 'false',
          description:
            'Fully rounded (pill) ends. By design, Dense caps the corners and Tight makes them square.',
        },
        {
          name: 'labelWidth',
          type: 'number | string',
          description:
            'Label column width when labelPosition is left (px for numbers), so fields in a column line up.',
        },
      ],
    },
  ],
};

// ---- Checkbox ---------------------------------------------------------------

function BasicCheckbox() {
  const [checked, setChecked] = useState(false);
  return (
    <Checkbox
      checked={checked}
      onChange={setChecked}
      label={tr('Remember me')}
    />
  );
}

const channels = perLocale(() => [tr('Email'), 'SMS', tr('Push')]);

function CheckboxGroup() {
  const [selected, setSelected] = useState<Record<string, boolean>>({
    Email: true,
  });
  const count = channels().filter((key) => selected[key]).length;
  return (
    <div>
      <Checkbox
        label={tr('All channels')}
        checked={count === channels().length}
        indeterminate={count > 0 && count < channels().length}
        onChange={(checked) =>
          setSelected(
            Object.fromEntries(channels().map((key) => [key, checked])),
          )
        }
      />
      <div className="docsIndent">
        {channels().map((key) => (
          <Checkbox
            key={key}
            label={key}
            checked={!!selected[key]}
            onChange={(checked) =>
              setSelected((current) => ({ ...current, [key]: checked }))
            }
          />
        ))}
      </div>
    </div>
  );
}

export const checkboxPage: DocPageData = {
  id: 'checkbox',
  title: 'Checkbox',
  group: 'Form',
  description:
    'A native checkbox tinted with accent-color. The browser draws it and handles the keyboard; no icons are rendered.',
  importCode: "import { Checkbox } from 'basis104';",
  examples: [
    {
      title: 'Basic',
      code: `const [checked, setChecked] = useState(false);
<Checkbox checked={checked} onChange={setChecked} label="Remember me" />`,
      Demo: BasicCheckbox,
    },
    {
      title: 'Indeterminate',
      description:
        'A parent checkbox shows a partial selection with indeterminate.',
      code: `<Checkbox
  label="All channels"
  checked={count === channels.length}
  indeterminate={count > 0 && count < channels.length}
  onChange={(checked) => selectAll(checked)}
/>`,
      Demo: CheckboxGroup,
    },
    {
      title: 'Disabled',
      code: `<Checkbox disabled label="Disabled" />
<Checkbox disabled checked label="Checked, disabled" />`,
      Demo: () => (
        <div className="docsInline">
          <Checkbox disabled label={tr('Disabled')} />
          <Checkbox disabled checked label={tr('Checked, disabled')} />
        </div>
      ),
    },
  ],
  api: [
    {
      title: 'Checkbox props',
      rows: [
        {
          name: 'checked',
          type: 'boolean',
          default: 'false',
          description: 'Checked state (controlled).',
        },
        {
          name: 'onChange',
          type: '(checked: boolean, shiftKey: boolean) => void',
          description:
            'New state, and whether Shift was held (for range selection).',
        },
        {
          name: 'indeterminate',
          type: 'boolean',
          default: 'false',
          description: 'Shows the partially-checked mark.',
        },
        { name: 'label', type: 'string', description: 'Text next to the box.' },
        {
          name: 'aria-label',
          type: 'string',
          default: "'select'",
          description: 'Accessible name when there is no label.',
        },
        {
          name: 'disabled',
          type: 'boolean',
          default: 'false',
          description: 'Disables the checkbox.',
        },
      ],
    },
  ],
};

// ---- Dropdown ---------------------------------------------------------------

const fabOptions: DropdownOption[] = [
  { value: 'FAB12', text: 'FAB12' },
  { value: 'FAB12B', text: 'FAB12B' },
  { value: 'FAB14', text: 'FAB14' },
  { value: 'FAB15', text: 'FAB15' },
  { value: 'FAB18', text: 'FAB18' },
];

function BasicDropdown() {
  const [value, setValue] = useState<unknown>(null);
  return (
    <>
      <Dropdown
        label={tr('Fab')}
        placeholder={tr('Select a fab...')}
        options={fabOptions}
        value={value}
        onChange={setValue}
      />
      <p className="docsHint">
        {tr('value:')} <code>{JSON.stringify(value)}</code>
      </p>
    </>
  );
}

let requestOptions: DropdownOption[] | null = null;
function getRequestOptions() {
  requestOptions ??= createSimulationRequests(100_000).map((row) => ({
    value: row.requestId,
    text: `${row.requestId} · ${row.createUser} · ${row.tech}`,
  }));
  return requestOptions;
}

function LargeDropdown() {
  const [value, setValue] = useState<unknown>(null);
  return (
    <Dropdown
      label={tr('Request (100,000 options)')}
      placeholder={tr('Type to filter...')}
      options={getRequestOptions()}
      value={value}
      onChange={setValue}
    />
  );
}

const toolOptions: DropdownOption[] = [
  { value: 'ETCH01', text: 'ETCH01', group: 'Etch' },
  { value: 'ETCH02', text: 'ETCH02', group: 'Etch' },
  { value: 'LITHO01', text: 'LITHO01 (EUV)', group: 'Lithography' },
  { value: 'LITHO02', text: 'LITHO02 (DUV)', group: 'Lithography' },
  { value: 'LITHO03', text: 'LITHO03 (DUV)', group: 'Lithography' },
  { value: 'CVD01', text: 'CVD01', group: 'Deposition' },
  { value: 'PVD01', text: 'PVD01', group: 'Deposition' },
  { value: 'CMP01', text: 'CMP01', group: 'Polish' },
  { value: 'ETCH03', text: 'ETCH03', group: 'Etch' },
];

function GroupedDropdown() {
  const [value, setValue] = useState<unknown>('LITHO01');
  return (
    <Dropdown
      label={tr('Tool')}
      options={toolOptions}
      value={value}
      onChange={setValue}
    />
  );
}

function DropdownInspector() {
  const { locale } = useLocale();
  const [value, setValue] = useState<unknown>(null);
  return (
    <VirtualInspector
      total={100_000}
      columns={1}
      rowHeight={30}
      cellSelector="[role='option']"
      scrollerSelector=".ReactVirtualized__List"
    >
      <Dropdown
        label={
          {
            en: 'Open the menu, then scroll it',
            'zh-TW': '打開選單後捲動看看',
            ja: 'メニューを開いてスクロールしてみてください',
          }[locale]
        }
        placeholder={tr('Type to filter...')}
        options={getRequestOptions()}
        value={value}
        onChange={setValue}
      />
    </VirtualInspector>
  );
}

const users = [
  { id: 1, name: 'Amy Lin' },
  { id: 2, name: 'Kevin Wang' },
  { id: 3, name: 'Tom Chen' },
];

export const dropdownPage: DocPageData = {
  id: 'dropdown',
  virtualized:
    'Options: the menu is a react-virtualized List, so 100,000 options open as fast as 5. Filtering runs on the options array; the arrow keys scroll the list by index.',
  title: 'Dropdown',
  group: 'Form',
  description:
    'A combobox: type to filter, arrows and Page Up/Down to move, Enter to pick, Escape to close. The list is virtualized, so thousands of options open instantly; hover highlighting is CSS only.',
  importCode: "import { Dropdown } from 'basis104';",
  examples: [
    {
      title: 'Basic',
      code: `const [value, setValue] = useState(null);
<Dropdown label="Fab" options={fabOptions} value={value} onChange={setValue} />`,
      Demo: BasicDropdown,
    },
    {
      title: 'Large lists',
      description: '100,000 options, filtered as you type.',
      code: `<Dropdown label="Request" options={requestOptions} value={value} onChange={setValue} />`,
      Demo: LargeDropdown,
    },
    {
      title: 'Groups',
      description:
        'Give options a group field and they are shown under a title per group (groups in order of first appearance, so ETCH03 joins Etch). Typing filters inside the groups and keeps a title while any of its options match; the arrow keys skip the titles. itemGroup names another field.',
      code: `const options = [
  { value: 'ETCH01', text: 'ETCH01', group: 'Etch' },
  { value: 'LITHO01', text: 'LITHO01 (EUV)', group: 'Lithography' },
  { value: 'CVD01', text: 'CVD01', group: 'Deposition' },
  …
];
<Dropdown label="Tool" options={options} value={value} onChange={setValue} />`,
      Demo: GroupedDropdown,
    },
    {
      title: 'Custom fields',
      description:
        'itemText and itemValue pick the fields of your option objects.',
      code: `<Dropdown options={users} itemText="name" itemValue="id" defaultValue={2} />`,
      Demo: () => (
        <Dropdown
          label={tr('Owner (uncontrolled)')}
          options={users}
          itemText="name"
          itemValue="id"
          defaultValue={2}
        />
      ),
    },
    {
      title: 'Inline label',
      description:
        'labelPosition="left" puts the label beside the field. With the same labelWidth, dropdowns line up with the inputs around them; the menu still opens under the field only.',
      code: `<Dropdown labelPosition="left" labelWidth={80} label="Fab" options={fabOptions} />
<Dropdown labelPosition="left" labelWidth={80} label="Owner" options={users} itemText="name" itemValue="id" />
<Input labelPosition="left" labelWidth={80} label="Lot ID" />`,
      Demo: () => (
        <Row>
          <Dropdown
            sm={4}
            labelPosition="left"
            labelWidth={80}
            label={tr('Fab')}
            placeholder={tr('Select...')}
            options={fabOptions}
          />
          <Dropdown
            sm={4}
            labelPosition="left"
            labelWidth={80}
            label={tr('Owner')}
            options={users}
            itemText="name"
            itemValue="id"
            defaultValue={2}
          />
          <Input
            sm={4}
            labelPosition="left"
            labelWidth={80}
            label={tr('Lot ID')}
            value="TMNK01.1"
          />
        </Row>
      ),
    },
  ],
  extra: (
    <UnderTheHood
      facts={[
        { label: 'Built on', value: <code>react-virtualized List</code> },
        { label: 'Virtualized', value: 'Options (and group titles)' },
        { label: 'Row height', value: 'Measured once from data-size' },
        { label: 'Visible rows', value: '5' },
        { label: 'Focus', value: 'Stays in the input' },
        { label: 'Filtering', value: 'On the options array' },
      ]}
      notes={[
        'The row height is read once from the CSS variables when the menu opens (font size × line height + padding), so every data-size gets rows that fit, and nothing is measured while scrolling.',
        'Focus never leaves the input (ARIA combobox): aria-activedescendant points at the highlighted option, and the list scrolls to it by index, not by focusing a DOM node.',
        'Group titles are rows of the same list, with the same height, so grouping costs nothing extra; the arrow keys move over options only.',
        'Hover is CSS only; the highlighted option is the one piece of state, so moving with the keys re-renders just the visible rows.',
      ]}
    >
      <DropdownInspector />
    </UnderTheHood>
  ),
  api: [
    {
      title: 'Dropdown props',
      rows: [
        {
          name: 'options',
          type: 'Record<string, unknown>[]',
          default: '[]',
          description: 'Options to choose from.',
        },
        {
          name: 'value',
          type: 'unknown',
          description: 'Selected value (controlled).',
        },
        {
          name: 'defaultValue',
          type: 'unknown',
          default: 'null',
          description: 'Initial value when uncontrolled.',
        },
        {
          name: 'onChange',
          type: '(value, option) => void',
          description:
            'Called with the new value and its option (null when cleared).',
        },
        {
          name: 'itemText',
          type: 'string',
          default: "'text'",
          description: 'Option field shown as text.',
        },
        {
          name: 'itemGroup',
          type: 'string',
          default: "'group'",
          description:
            'Option field naming its group; grouped options get a title row.',
        },
        {
          name: 'itemValue',
          type: 'string',
          default: "'value'",
          description: 'Option field used as the value.',
        },
        {
          name: 'label',
          type: 'string',
          description: 'Label above the field.',
        },
        {
          name: 'placeholder',
          type: 'string',
          description: 'Placeholder text.',
        },
        {
          name: 'required',
          type: 'boolean',
          default: 'false',
          description: 'Marks the label with *.',
        },
        {
          name: 'sm / md / lg',
          type: '1 … 12',
          default: '12',
          description: 'Share of a Row.',
        },
        {
          name: 'labelPosition',
          type: "'top' | 'left'",
          default: "'top'",
          description:
            'left puts the label and the field on one line, for dense forms.',
        },
        {
          name: 'rounded',
          type: 'boolean',
          default: 'false',
          description:
            'Fully rounded (pill) ends. By design, Dense caps the corners and Tight makes them square.',
        },
        {
          name: 'labelWidth',
          type: 'number | string',
          description:
            'Label column width when labelPosition is left (px for numbers), so fields in a column line up.',
        },
      ],
    },
  ],
};

// ---- Switch -----------------------------------------------------------------

function BasicSwitch() {
  const [on, setOn] = useState(true);
  return (
    <>
      <Switch checked={on} onChange={setOn} label={tr('Auto refresh')} />
      <p className="docsHint">
        {tr('checked:')} <code>{String(on)}</code>
      </p>
    </>
  );
}

const settings = perLocale(() => [
  { key: 'notify', label: tr('Email notifications'), on: true },
  { key: 'compact', label: tr('Compact rows'), on: false },
  { key: 'beta', label: tr('Beta features'), on: false },
]);

export const switchPage: DocPageData = {
  id: 'switch',
  title: 'Switch',
  group: 'Form',
  description:
    'An on/off switch for settings that apply at once. It is a native checkbox with role="switch" drawn in CSS: the browser handles Space and forms, and the thumb moves with a transform, without a transition.',
  importCode: "import { Switch } from 'basis104';",
  examples: [
    {
      title: 'Controlled',
      code: `const [on, setOn] = useState(true);
<Switch checked={on} onChange={setOn} label="Auto refresh" />`,
      Demo: BasicSwitch,
    },
    {
      title: 'Uncontrolled',
      description:
        'Without checked the switch keeps its own state; defaultChecked sets where it starts.',
      code: `<Switch defaultChecked label="Email notifications" />`,
      Demo: () => (
        <div className="docsStack">
          {settings().map((item) => (
            <Switch
              key={item.key}
              defaultChecked={item.on}
              label={item.label}
            />
          ))}
        </div>
      ),
    },
    {
      title: 'Disabled and without label',
      code: `<Switch disabled defaultChecked label="Locked on" />
<Switch disabled label="Locked off" />
<Switch aria-label="Dark mode" />`,
      Demo: () => (
        <div className="docsStack">
          <Switch disabled defaultChecked label={tr('Locked on')} />
          <Switch disabled label={tr('Locked off')} />
          <Switch aria-label={tr('Dark mode')} />
        </div>
      ),
    },
  ],
  api: [
    {
      title: 'Switch props',
      rows: [
        {
          name: 'checked',
          type: 'boolean',
          description: 'On or off. Giving it makes the switch controlled.',
        },
        {
          name: 'defaultChecked',
          type: 'boolean',
          default: 'false',
          description: 'Initial state when uncontrolled.',
        },
        {
          name: 'onChange',
          type: '(checked: boolean) => void',
          description: 'Called with the new state.',
        },
        {
          name: 'label',
          type: 'string',
          description: 'Text after the switch; clicking it toggles too.',
        },
        {
          name: 'aria-label',
          type: 'string',
          description: 'Accessible name when there is no visible label.',
        },
        {
          name: 'disabled / name',
          type: 'native',
          description: 'Passed to the <input>.',
        },
      ],
    },
  ],
};

// ---- Radio ------------------------------------------------------------------

const shiftChoices = perLocale(() => [
  { value: 'day', label: tr('Day shift') },
  { value: 'night', label: tr('Night shift') },
  { value: 'weekend', label: tr('Weekend'), disabled: true },
]);

function ControlledRadio() {
  const [value, setValue] = useState('day');
  return (
    <>
      <RadioGroup
        label={tr('Shift')}
        options={shiftChoices()}
        value={value}
        onChange={setValue}
      />
      <p className="docsHint">
        {tr('value:')} <code>{value}</code>
      </p>
    </>
  );
}

export const radioPage: DocPageData = {
  id: 'radio',
  title: 'Radio',
  group: 'Form',
  description:
    'One choice out of a few. Native radio buttons in a fieldset: the browser draws them (tinted with accent-color), moves and selects with the arrow keys, and submits the value with the form.',
  importCode: "import { RadioGroup } from 'basis104';",
  examples: [
    {
      title: 'Controlled',
      code: `const [value, setValue] = useState('day');
<RadioGroup
  label="Shift"
  options={[
    { value: 'day', label: 'Day shift' },
    { value: 'night', label: 'Night shift' },
    { value: 'weekend', label: 'Weekend', disabled: true },
  ]}
  value={value}
  onChange={setValue}
/>`,
      Demo: ControlledRadio,
    },
    {
      title: 'Column, uncontrolled',
      description:
        'Without value the browser keeps the choice; defaultValue sets the first one.',
      code: `<RadioGroup direction="column" defaultValue="fifo" options={…} />`,
      Demo: () => (
        <RadioGroup
          label={tr('Dispatch rule')}
          direction="column"
          defaultValue="fifo"
          options={[
            { value: 'fifo', label: tr('First in, first out') },
            { value: 'due', label: tr('Earliest due date') },
            { value: 'priority', label: tr('Highest priority first') },
          ]}
        />
      ),
    },
  ],
  api: [
    {
      title: 'RadioGroup props',
      rows: [
        {
          name: 'options',
          type: '{ value: string; label: ReactNode; disabled?: boolean }[]',
          required: true,
          description: 'The choices.',
        },
        {
          name: 'value',
          type: 'string | null',
          description: 'Controlled choice.',
        },
        {
          name: 'defaultValue',
          type: 'string',
          description: 'Initial choice when uncontrolled.',
        },
        {
          name: 'onChange',
          type: '(value: string) => void',
          description: 'Called with the chosen value.',
        },
        {
          name: 'label',
          type: 'ReactNode',
          description: 'Group title (fieldset legend).',
        },
        {
          name: 'direction',
          type: "'row' | 'column'",
          default: "'row'",
          description: 'Side by side, or one per line.',
        },
        {
          name: 'name / disabled / required',
          type: 'native',
          description: 'Passed to the inputs (disabled to the fieldset).',
        },
      ],
    },
  ],
};

// ---- Slider -----------------------------------------------------------------

function ControlledRange() {
  const [range, setRange] = useState<SliderValue>([20, 80]);
  return (
    <>
      <Slider
        label={tr('Priority')}
        value={range}
        onChange={setRange}
        showValue
      />
      <p className="docsHint">
        {tr('value:')} <code>{JSON.stringify(range)}</code>
      </p>
    </>
  );
}

export const sliderPage: DocPageData = {
  id: 'slider',
  title: 'Slider',
  group: 'Form',
  description:
    'Pick a number, or a range, by dragging. Native range inputs: the browser handles dragging and the keyboard (arrows, Page Up/Down, Home/End). While dragging, the fill and the value text are updated in the DOM with a transform: an uncontrolled slider re-renders nothing.',
  importCode: "import { Slider } from 'basis104';",
  examples: [
    {
      title: 'Single value',
      code: `<Slider label="Volume" defaultValue={40} showValue />
<Slider label="Opacity" defaultValue={0.6} min={0} max={1} step={0.05} showValue formatValue={(v) => \`\${Math.round(v * 100)}%\`} />`,
      Demo: () => (
        <Row>
          <Slider sm={6} label={tr('Volume')} defaultValue={40} showValue />
          <Slider
            sm={6}
            label={tr('Opacity')}
            defaultValue={0.6}
            min={0}
            max={1}
            step={0.05}
            showValue
            formatValue={(v) => `${Math.round(v * 100)}%`}
          />
        </Row>
      ),
    },
    {
      title: 'Range',
      description:
        'An array value makes two thumbs. They never cross; the one moved last stays on top.',
      code: `const [range, setRange] = useState<SliderValue>([20, 80]);
<Slider label="Priority" value={range} onChange={setRange} showValue />`,
      Demo: ControlledRange,
    },
    {
      title: 'Steps and marks',
      description:
        'step snaps the thumb to fixed intervals; marks draws a tick at every step (true) or at chosen values with labels (an array). Ticks inside the selection take the fill colour: that is computed in CSS from the same variables the drag sets, so there is still no re-render.',
      code: `<Slider label="Batch size" min={0} max={50} step={5} marks showValue defaultValue={25} />
<Slider label="Temperature" min={0} max={100} step={25} defaultValue={[25, 75]}
  marks={[0, 25, 50, 75, 100]} formatValue={(v) => \`\${v}°C\`} showValue />`,
      Demo: () => (
        <Row>
          <Slider
            sm={6}
            label={tr('Batch size')}
            min={0}
            max={50}
            step={5}
            marks
            showValue
            defaultValue={25}
          />
          <Slider
            sm={6}
            label={tr('Temperature')}
            min={0}
            max={100}
            step={25}
            defaultValue={[25, 75]}
            marks={[0, 25, 50, 75, 100]}
            formatValue={(v) => `${v}°C`}
            showValue
          />
        </Row>
      ),
    },
    {
      title: 'Inline label and disabled',
      code: `<Slider labelPosition="left" labelWidth={80} label="Speed" defaultValue={30} />
<Slider disabled label="Locked" defaultValue={[10, 40]} />`,
      Demo: () => (
        <Row>
          <Slider
            sm={6}
            labelPosition="left"
            labelWidth={80}
            label={tr('Speed')}
            defaultValue={30}
          />
          <Slider
            sm={6}
            disabled
            label={tr('Locked')}
            defaultValue={[10, 40]}
          />
        </Row>
      ),
    },
  ],
  api: [
    {
      title: 'Slider props',
      rows: [
        {
          name: 'value',
          type: 'number | [number, number]',
          description: 'Controlled value; an array makes a range slider.',
        },
        {
          name: 'defaultValue',
          type: 'number | [number, number]',
          description: 'Initial value when uncontrolled.',
        },
        {
          name: 'onChange',
          type: '(value) => void',
          description: 'Called on every move, with the same shape as value.',
        },
        {
          name: 'min / max / step',
          type: 'number',
          default: '0 / 100 / 1',
          description: 'Bounds and step.',
        },
        {
          name: 'showValue',
          type: 'boolean',
          default: 'false',
          description: 'Show the value on the right of the label.',
        },
        {
          name: 'marks',
          type: 'boolean | (number | { value; label? })[]',
          description:
            'Ticks: true for one per step, or values (with labels) to mark.',
        },
        {
          name: 'formatValue',
          type: '(value: number) => string',
          default: 'String',
          description: 'Format of the shown value.',
        },
        {
          name: 'label / disabled / name',
          type: '…',
          description: 'As other fields.',
        },
        {
          name: 'sm / md / lg / labelPosition / labelWidth',
          type: '…',
          description: 'Layout, as Input.',
        },
      ],
    },
  ],
};

// ---- Calendar ---------------------------------------------------------------

function SingleCalendar() {
  const [date, setDate] = useState<Date | null>(null);
  return (
    <>
      <Calendar value={date} onChange={setDate} />
      <p className="docsHint">
        {tr('value:')} <code>{date ? date.toDateString() : 'null'}</code>
      </p>
    </>
  );
}

function RangeCalendar() {
  const [range, setRange] = useState<DateRange>([null, null]);
  return (
    <>
      <Calendar
        mode="range"
        value={range}
        onChange={setRange}
        weekStartsOn={1}
      />
      <p className="docsHint">
        {tr('value:')}{' '}
        <code>
          {range.map((d) => (d ? d.toDateString() : 'null')).join(' → ')}
        </code>
      </p>
    </>
  );
}

const isWeekend = (date: Date) => date.getDay() === 0 || date.getDay() === 6;

export const calendarPage: DocPageData = {
  id: 'calendar',
  title: 'Calendar',
  group: 'Form',
  description:
    'A month calendar for one date or a range. Click the title to pick a month, and the year to pick a year. Days are native buttons in a grid with one tab stop; the arrow keys move by day and week, Page Up/Down by month (with Shift: by year), Home/End to the start and end of the week. The grid always has six weeks, and the month and year pickers fill the same box, so it never changes size. Month and weekday names follow the LocaleProvider.',
  importCode: "import { Calendar } from 'basis104';",
  examples: [
    {
      title: 'Single date',
      code: `const [date, setDate] = useState<Date | null>(null);
<Calendar value={date} onChange={setDate} />`,
      Demo: SingleCalendar,
    },
    {
      title: 'Range',
      description:
        'mode="range": the first click starts the range, the second ends it (in either order).',
      code: `const [range, setRange] = useState<DateRange>([null, null]);
<Calendar mode="range" value={range} onChange={setRange} weekStartsOn={1} />`,
      Demo: RangeCalendar,
    },
    {
      title: 'Limits and locale',
      description:
        'min, max and isDateDisabled block days; locale changes month and weekday names.',
      code: `<Calendar min={today} isDateDisabled={isWeekend} locale="zh-TW" />`,
      Demo: () => (
        <Calendar min={new Date()} isDateDisabled={isWeekend} locale="zh-TW" />
      ),
    },
  ],
  api: [
    {
      title: 'Calendar props',
      rows: [
        {
          name: 'mode',
          type: "'single' | 'range'",
          default: "'single'",
          description: 'One date, or a [from, to] range.',
        },
        {
          name: 'value',
          type: 'Date | null  ·  [Date | null, Date | null]',
          description: 'Controlled value (shape follows mode).',
        },
        {
          name: 'defaultValue',
          type: 'as value',
          description: 'Initial value when uncontrolled.',
        },
        {
          name: 'onChange',
          type: '(value) => void',
          description: 'Called with the new date or range.',
        },
        {
          name: 'min / max',
          type: 'Date',
          description: 'Earliest and latest selectable days.',
        },
        {
          name: 'isDateDisabled',
          type: '(date: Date) => boolean',
          description: 'Days that cannot be picked.',
        },
        {
          name: 'weekStartsOn',
          type: '0 | 1',
          default: '0',
          description: 'First day of the week: Sunday or Monday.',
        },
        {
          name: 'defaultMonth',
          type: 'Date',
          default: 'today',
          description: 'Month shown first when there is no value.',
        },
        {
          name: 'locale',
          type: 'string',
          description:
            "Names of months and weekdays; the LocaleProvider's locale by default.",
        },
        {
          name: 'footer',
          type: 'ReactNode',
          description: 'Content under the grid, e.g. Today and Clear buttons.',
        },
        {
          name: 'autoFocus',
          type: 'boolean',
          default: 'false',
          description: "Focus the selected (or today's) day when mounted.",
        },
      ],
    },
  ],
};

// ---- DatePicker -------------------------------------------------------------

function SingleDatePicker() {
  const [date, setDate] = useState<Date | null>(new Date(2026, 11, 17));
  return (
    <>
      <Row>
        <DatePicker
          sm={6}
          label={tr('Due date')}
          value={date}
          onChange={setDate}
        />
        <DatePicker
          sm={6}
          label={tr('Ship date (weekdays, from today)')}
          min={new Date()}
          isDateDisabled={isWeekend}
        />
      </Row>
      <p className="docsHint">
        {tr('value:')} <code>{date ? date.toDateString() : 'null'}</code>
      </p>
    </>
  );
}

function RangeDatePicker() {
  const [range, setRange] = useState<DateRange>([null, null]);
  return (
    <>
      <DatePicker
        mode="range"
        label={tr('Booking period')}
        value={range}
        onChange={setRange}
        weekStartsOn={1}
      />
      <p className="docsHint">
        {tr('value:')}{' '}
        <code>
          {range.map((d) => (d ? d.toDateString() : 'null')).join(' → ')}
        </code>
      </p>
    </>
  );
}

export const datePickerPage: DocPageData = {
  id: 'datepicker',
  title: 'DatePicker',
  group: 'Form',
  description:
    'An input with a Calendar in a popover. Type a date (2026-12-17, 2026/12/17 or 20261217) and press Enter, or open the calendar with the button or ArrowDown; the title of the calendar picks the month, then the year. Escape closes it and returns focus to the field. The calendar is only mounted while it is open.',
  importCode: "import { DatePicker } from 'basis104';",
  examples: [
    {
      title: 'Single date',
      description:
        'Typed text is checked when you press Enter or leave the field: an invalid or blocked date goes back to the last value. Today and Clear are in the calendar footer.',
      code: `const [date, setDate] = useState<Date | null>(null);
<DatePicker label="Due date" value={date} onChange={setDate} />
<DatePicker label="Ship date" min={new Date()} isDateDisabled={isWeekend} />`,
      Demo: SingleDatePicker,
    },
    {
      title: 'Range',
      description:
        'mode="range": the first click starts the range, the second ends it and closes the calendar.',
      code: `const [range, setRange] = useState<DateRange>([null, null]);
<DatePicker mode="range" label="Booking period" value={range} onChange={setRange} weekStartsOn={1} />`,
      Demo: RangeDatePicker,
    },
    {
      title: 'Inline label, rounded, custom format',
      description:
        'format changes how a date is shown; a format other than year-month-day order can still be picked from the calendar.',
      code: `<DatePicker labelPosition="left" labelWidth={90} label="From" />
<DatePicker rounded label="To" format={(d) => d.toLocaleDateString('zh-TW')} />`,
      Demo: () => (
        <Row>
          <DatePicker
            sm={6}
            labelPosition="left"
            labelWidth={90}
            label={tr('From')}
          />
          <DatePicker
            sm={6}
            rounded
            label={tr('To')}
            format={(d) => d.toLocaleDateString('zh-TW')}
          />
        </Row>
      ),
    },
  ],
  api: [
    {
      title: 'DatePicker props',
      rows: [
        {
          name: 'mode',
          type: "'single' | 'range'",
          default: "'single'",
          description: 'One date, or a [from, to] range.',
        },
        {
          name: 'value / defaultValue',
          type: 'Date | null  ·  [Date | null, Date | null]',
          description: 'Controlled / initial value (shape follows mode).',
        },
        {
          name: 'onChange',
          type: '(value) => void',
          description: 'Called with the new date (or null) or range.',
        },
        {
          name: 'format',
          type: '(date: Date) => string',
          default: 'YYYY-MM-DD',
          description: 'Text of a date in the field.',
        },
        {
          name: 'min / max / isDateDisabled',
          type: 'Date / Date / (date) => boolean',
          description: 'Days that cannot be picked or typed.',
        },
        {
          name: 'weekStartsOn / locale',
          type: '0 | 1 / string',
          description: 'As Calendar.',
        },
        {
          name: 'clearable',
          type: 'boolean',
          default: 'true',
          description: 'Clear button when there is a value.',
        },
        {
          name: 'label / placeholder / required / disabled / name',
          type: '…',
          description: 'As Input.',
        },
        {
          name: 'sm / md / lg / labelPosition / labelWidth / rounded',
          type: '…',
          description: 'Layout, as Input.',
        },
      ],
    },
    {
      title: 'Keyboard',
      nameLabel: 'Keys',
      rows: [
        {
          name: 'ArrowDown',
          type: 'open',
          description: 'Open the calendar from the field.',
        },
        {
          name: 'Enter',
          type: 'commit',
          description: 'Read the typed date.',
        },
        {
          name: 'Arrows / PageUp / PageDown / Home / End',
          type: 'move',
          description: 'Inside the calendar, as Calendar.',
        },
        {
          name: 'Escape',
          type: 'close',
          description: 'Close the calendar; focus returns to the field.',
        },
      ],
    },
  ],
};
