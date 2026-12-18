import { useId, useState } from 'react';
import type { CSSProperties } from 'react';
import {
  Button,
  Checkbox,
  Grid,
  Input,
  Progress,
  Slider,
  Switch,
  TabBar,
  useLocale,
} from 'components';
import CodeBlock from '../CodeBlock';
import { T, perLocale, tr } from '../localize';
import type { DocPageData } from '../types';
import { docsText } from '../i18n';
import {
  densities,
  sizeFontPx,
  sizes,
  themeDescriptions,
  themes,
} from '../settings';
import { cardGrid } from '../cardGrid';

// ---- Custom theme builder ----------------------------------------------------

type Half = 'light' | 'dark';
type ColorKey =
  | 'tint'
  | 'onTint'
  | 'bg'
  | 'surface'
  | 'surfaceMuted'
  | 'border'
  | 'text'
  | 'textMuted';

const colorFields: { key: ColorKey; label: string; variable: string }[] = [
  { key: 'tint', label: 'Accent', variable: '--tint-color' },
  { key: 'onTint', label: 'Text on accent', variable: '--on-tint' },
  { key: 'bg', label: 'Page', variable: '--bg-color' },
  { key: 'surface', label: 'Surface', variable: '--segment-color' },
  { key: 'surfaceMuted', label: 'Muted surface', variable: '--tab-bg-color' },
  { key: 'border', label: 'Border', variable: '--border-color' },
  { key: 'text', label: 'Text', variable: '--font-color' },
  {
    key: 'textMuted',
    label: 'Secondary text',
    variable: '--font-inactive-color',
  },
];

const defaultColors: Record<Half, Record<ColorKey, string>> = {
  light: {
    tint: '#e11d48',
    onTint: '#ffffff',
    bg: '#fff7f8',
    surface: '#ffffff',
    surfaceMuted: '#fff1f3',
    border: '#f3d4da',
    text: '#1f1a1c',
    textMuted: '#7a6a6f',
  },
  dark: {
    tint: '#fb7185',
    onTint: '#1f1a1c',
    bg: '#140f11',
    surface: '#1e1719',
    surfaceMuted: '#261d20',
    border: '#3a2c31',
    text: '#fbeff2',
    textMuted: '#b39aa2',
  },
};

/** Base variables as light-dark() pairs; everything else derives from them. */
function themeDeclarations(
  colors: Record<Half, Record<ColorKey, string>>,
  radius: number,
): [string, string][] {
  const pair = (key: ColorKey) =>
    `light-dark(${colors.light[key]}, ${colors.dark[key]})`;
  return [
    ...colorFields.map(
      ({ key, variable }) => [variable, pair(key)] as [string, string],
    ),
    [
      '--border-color-dark',
      'color-mix(in srgb, var(--border-color), var(--font-color) 30%)',
    ],
    ['--radius', `${radius}px`],
    ['--field-radius', `${radius}px`],
  ];
}

const HEX_COLOR = /^#[0-9a-f]{6}$/i;

/** A hex text field for a colour; applies only complete #rrggbb values. */
function HexField({
  value,
  label,
  onChange,
}: {
  value: string;
  label: string;
  onChange: (value: string) => void;
}) {
  const [draft, setDraft] = useState(value);
  const [shown, setShown] = useState(value);
  // The colour can also change from the swatch: show the new value.
  if (shown !== value) {
    setShown(value);
    setDraft(value);
  }
  return (
    <input
      className="docsHexField"
      value={draft}
      aria-label={label}
      spellCheck={false}
      autoComplete="off"
      maxLength={7}
      aria-invalid={!HEX_COLOR.test(draft) || undefined}
      onChange={(e) => {
        const next = e.target.value.trim();
        setDraft(next);
        if (HEX_COLOR.test(next)) onChange(next.toLowerCase());
      }}
      onBlur={() => setDraft(value)}
    />
  );
}

function ThemeBuilder() {
  const [colors, setColors] = useState(defaultColors);
  const [half, setHalf] = useState<Half>('light');
  const [radius, setRadius] = useState(8);
  const [checked, setChecked] = useState(true);
  const fieldId = useId();
  const declarations = themeDeclarations(colors, radius);
  const style = Object.fromEntries(declarations) as CSSProperties;
  const css = `/* Put the class on the element that has data-theme (e.g. body). */
[data-theme].brand {
${declarations.map(([name, value]) => `  ${name}: ${value};`).join('\n')}
}`;
  const setColor = (key: ColorKey, value: string) =>
    setColors((current) => ({
      ...current,
      [half]: { ...current[half], [key]: value },
    }));

  return (
    <div className="docsThemeBuilder">
      <div className="docsThemePanel">
        <div className="docsThemePanelHead">
          <TabBar
            variant="segmented"
            aria-label={tr('Edit colours for')}
            data={[
              { key: 'light', label: tr('Light') },
              { key: 'dark', label: tr('Dark') },
            ]}
            activeTab={half}
            onTabClick={(key) => setHalf(key as Half)}
          />
          <Button
            outline
            label={tr('Reset')}
            onClick={() => {
              setColors(defaultColors);
              setRadius(8);
            }}
          />
        </div>
        <div className="docsColorFields">
          {colorFields.map(({ key, label, variable }) => (
            <div key={key} className="docsColorField">
              <label htmlFor={`${fieldId}-${key}`} className="docsColorName">
                <span>{tr(label)}</span>
                <code>{variable}</code>
              </label>
              <HexField
                value={colors[half][key]}
                label={`${tr(label)} (hex)`}
                onChange={(value) => setColor(key, value)}
              />
              <input
                id={`${fieldId}-${key}`}
                className="docsColorSwatch"
                type="color"
                value={colors[half][key]}
                onChange={(e) => setColor(key, e.target.value)}
              />
            </div>
          ))}
        </div>
        <div className="docsThemePanelFoot">
          <Slider
            label={tr('Corner radius')}
            min={0}
            max={16}
            step={1}
            showValue
            formatValue={(value) => `${value}px`}
            value={radius}
            onChange={(value) => {
              if (typeof value === 'number') setRadius(value);
            }}
          />
        </div>
      </div>
      <div
        data-theme="indigo"
        data-scheme={half}
        className="docsThemeBuilderPreview"
        style={style}
      >
        <div className="docsThemePanelHead">
          <span className="docsThemeName">{tr('Preview')}</span>
          <span className="docsThemeMeta">{tr(half)}</span>
        </div>
        <div className="docsThemePreviewBody">
          <div className="docsInline">
            <Button label={tr('Primary')} />
            <Button outline label={tr('Outline')} />
          </div>
          <Input label={tr('Name')} value="basis104" clearable={false} />
          <div className="docsInline">
            <Checkbox
              label={tr('Checked')}
              checked={checked}
              onChange={(next) => setChecked(next)}
            />
            <Switch
              label="Switch"
              checked={checked}
              onChange={(next) => setChecked(next)}
            />
          </div>
          <TabBar
            variant="pills"
            data={[
              { key: 'a', label: tr('Overview') },
              { key: 'b', label: tr('Activity') },
              { key: 'c', label: tr('Settings') },
            ]}
          />
          <Progress label={tr('Upload')} value={64} showValue />
          <div className="docsThemePreviewCard">
            <div className="docsThemeName">TMNK01.1</div>
            <p className="docsThemeMeta">
              <T>Secondary text reads like this.</T>
            </p>
          </div>
        </div>
      </div>
      <CodeBlock className="docsThemeBuilderCode" code={css} />
    </div>
  );
}

function ThemePreviews() {
  return (
    <div className="docsThemeGrid">
      {themes.map((theme) => (
        <div key={theme} data-theme={theme} className="docsThemePair">
          <div className="docsThemeName">{theme}</div>
          <div className="docsThemeMeta">
            <T>{themeDescriptions[theme]}</T>
          </div>
          <div className="docsThemeHalves">
            {(['light', 'dark'] as const).map((scheme) => (
              <div key={scheme} data-scheme={scheme} className="docsThemeCard">
                <div className="docsThemeMeta">
                  <T>{scheme}</T>
                </div>
                <div className="docsInline">
                  <Button label={tr('Primary')} />
                  <Button outline label={tr('Outline')} />
                </div>
                <Checkbox checked label={tr('Checked')} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function SizePreviews() {
  return (
    <div className="docsSizeList">
      {sizes.map((size) => (
        <div key={size} data-size={size} className="docsSizeRow">
          <code className="docsSizeName">
            {size} · {sizeFontPx[size]}px
          </code>
          <Button label="Button" />
          <Input sm={12} value="Input" clearable={false} />
        </div>
      ))}
    </div>
  );
}

const densityRows = perLocale(() => [
  { lot: 'TMNK01.1', step: '0002.000', qty: 25, status: tr('Run') },
  { lot: 'TMNK01.2', step: '0003.000', qty: 24, status: tr('Hold') },
  { lot: 'TMNK02.1', step: '0002.000', qty: 25, status: tr('Run') },
  { lot: 'TMNK02.2', step: '0005.000', qty: 23, status: tr('Run') },
]);

function DensityPreviews() {
  const { locale } = useLocale();
  const names = docsText[locale].densityNames;
  return (
    <div
      className="docsDensityList docsCols"
      style={cardGrid(densities.length)}
    >
      {densities.map((density) => (
        <div key={density} data-density={density} className="docsDensityRow">
          <code className="docsSizeName">
            {density}
            {density === 'compact' ? ' *' : ''} · {names[density]}
          </code>
          <div className="docsInline">
            <Button label="Button" />
            <Button outline label={tr('Outline')} />
          </div>
          <Input sm={12} value="Input" clearable={false} />
          <Grid
            data={densityRows()}
            columns={['lot', 'step', 'qty', 'status']}
            height={96}
            striped
          />
        </div>
      ))}
    </div>
  );
}

export const themingPage: DocPageData = {
  id: 'theming',
  title: 'Themes, sizes & density',
  group: 'Getting started',
  description:
    'Several built-in themes, or a look that is 100% your own: every colour, the corner radius, the sizes and the density are CSS custom properties. Each theme has a light and a dark half, and theme (colour family) and scheme (light, dark or auto) are separate attributes. Switch any of them with one attribute; nothing re-renders. All four attributes also work on any element to style one region.',
  importCode: `document.body.dataset.theme = 'ocean';    // colour family, whole page
document.body.dataset.scheme = 'dark';    // light | dark | auto (OS setting)
<div data-theme="midnight">…</div>          // one region, another family
<div data-scheme="dark">…</div>             // one region, dark
<div data-size="sm">…</div>                 // size for a region
<div data-density="dense">…</div>           // less room around the text`,
  examples: [
    {
      title: 'Themes',
      description:
        'Each theme has a light and a dark half: a neutral base and one accent each. Every colour variable is written as light-dark(light, dark), so the browser picks the half from the color-scheme that data-scheme sets. Add a theme in $themes (colors.scss).',
      code: `<div data-theme="ocean" data-scheme="light">…</div>
<div data-theme="ocean" data-scheme="dark">…</div>`,
      Demo: ThemePreviews,
    },
    {
      title: 'Custom theme',
      description:
        'Set the base variables yourself, on the element that carries data-theme. Hover fills, selected options, cell selection, focus rings and button colours are derived from them with var() and color-mix(), so they follow without being listed. Write each colour as light-dark(light, dark) and both schemes work. Pick colours and a radius below and copy the CSS.',
      code: `<body data-theme="indigo" class="brand">…</body>

[data-theme].brand {
  --tint-color: light-dark(#e11d48, #fb7185);
  --segment-color: light-dark(#ffffff, #1e1719);
  --radius: 8px;
  /* …the CSS generated below */
}`,
      Demo: ThemeBuilder,
    },
    {
      title: 'Sizes',
      description:
        'Body text grows one pixel per step; padding, titles and grid text are derived from it, so the steps stay even.',
      code: `<div data-size="sm">
  <Button label="Button" />
  <Input value="Input" />
</div>`,
      Demo: SizePreviews,
    },
    {
      title: 'Density',
      description:
        'Density is the room around the text, separate from its size. compact is the default, because data-heavy screens want as much on screen as possible; comfortable and spacious add room, dense and tight take it away, down to 1px of padding in tight. Padding, gaps and the row height of Grid, Excel and Table all follow; virtualized rows are measured again when the attribute changes. Corners follow too, by design: in dense every radius is capped at 1.5× the field padding (pills become slightly rounded), and in tight every corner is square, so a corner never cuts into the text. This applies to every component with corners: Button, ButtonGroup, SplitButton, Input, Textarea, Dropdown, DatePicker, Pagination, TabBar, Progress, Segment and the rest.',
      code: `<body data-density="compact">       <!-- the default -->
<div data-density="tight">…</div>  <!-- one dense region -->

/* every spacing is a token of the density */
padding: var(--space-8);   /* 8px comfortable, 6px compact, 1px tight */
height: var(--row-height);  /* one line of grid text + padding */`,
      Demo: DensityPreviews,
    },
  ],
  api: [
    {
      title: 'Attributes',
      nameLabel: 'Attribute',
      rows: [
        {
          name: 'data-theme',
          type: themes.map((theme) => `'${theme}'`).join(' | '),
          default: "'basic'",
          description: 'Colour family of the element and everything inside it.',
        },
        {
          name: 'data-scheme',
          type: "'light' | 'dark' | 'auto'",
          default: "'light'",
          description:
            'Light or dark half of the theme; auto follows the operating system (prefers-color-scheme).',
        },
        {
          name: 'data-size',
          type: sizes.map((size) => `'${size}'`).join(' | '),
          default: "'md'",
          description: 'Size of the element and everything inside it.',
        },
        {
          name: 'data-density',
          type: "'spacious' | 'comfortable' | 'compact' | 'dense' | 'tight'",
          default: "'compact'",
          description:
            'Room around the text for the element and everything inside it: padding, gaps, row heights.',
        },
      ],
    },
    {
      title: 'Theme variables',
      nameLabel: 'Variable',
      rows: [
        {
          name: '--tint-color',
          type: 'color',
          description: 'Accent colour: primary buttons, focus, selection.',
        },
        { name: '--bg-color', type: 'color', description: 'Page background.' },
        {
          name: '--segment-color',
          type: 'color',
          description: 'Surfaces: cards, inputs, cells, dialogs.',
        },
        {
          name: '--tab-bg-color',
          type: 'color',
          description: 'Muted surfaces: tab bar, hover fills.',
        },
        {
          name: '--border-color',
          type: 'color',
          description: 'Hairline borders.',
        },
        {
          name: '--border-color-dark',
          type: 'color',
          description: 'Stronger borders (hover, grid headers).',
        },
        { name: '--font-color', type: 'color', description: 'Body text.' },
        {
          name: '--font-inactive-color',
          type: 'color',
          description: 'Secondary text.',
        },
        {
          name: '--red … --pink',
          type: 'color',
          description:
            'Status colours: red, orange, yellow, green, blue, purple, pink.',
        },
        {
          name: '--box-shadow',
          type: 'shadow',
          description: 'Elevation for floating layers only.',
        },
        {
          name: '--on-tint',
          type: 'color',
          description: 'Text and icons on accent fills.',
        },
        {
          name: '--radius / --field-radius',
          type: 'length',
          description:
            'Corner radius of buttons / of inputs and dropdowns (default 6px). By design, Dense caps every radius at 1.5× the field padding and Tight sets it to 0 (--radius-cap), so a corner never cuts into the text.',
        },
      ],
    },
    {
      title: 'Size variables',
      nameLabel: 'Variable',
      rows: [
        {
          name: '--font-size',
          type: 'length',
          description: 'Body text (11–20px).',
        },
        {
          name: '--title-font-size',
          type: 'length',
          description: '1.2 × font size.',
        },
        {
          name: '--grid-font-size',
          type: 'length',
          description: 'Font size − 2px, for dense data.',
        },
        {
          name: '--input-padding',
          type: 'length',
          description: '0.5 × font size × density.',
        },
        {
          name: '--button-padding',
          type: 'length',
          description: '0.45 × / 0.9 × font size × density.',
        },
        {
          name: '--segment-padding',
          type: 'length',
          description: 'Card padding: 1 × font size × density.',
        },
        {
          name: '--density',
          type: 'number',
          description:
            'Spacing factor: spacious 1.3, comfortable 1, compact 0.75, dense 0.4, tight 0.',
        },
        {
          name: '--space-1 … --space-20',
          type: 'length',
          description:
            'Spacing steps: the number is the length at comfortable, scaled by the density and never below 1px.',
        },
        {
          name: '--row-height',
          type: 'length',
          description:
            'Row height of Grid, Excel and Table: one line of grid text plus padding (26px at md compact).',
        },
      ],
    },
  ],
};
