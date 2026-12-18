import { Fragment } from 'react';
import type { ReactNode } from 'react';
import {
  IoAccessibilityOutline,
  IoBookOutline,
  IoCodeSlashOutline,
  IoColorPaletteOutline,
  IoKeypadOutline,
  IoLayersOutline,
  IoPhonePortraitOutline,
  IoSpeedometerOutline,
} from 'react-icons/io5';
import { Kbd, useLocale } from 'components';
import CodeBlock from '../CodeBlock';
import HeroStat from '../HeroStat';
import oriannaImage from '../assets/orianna-thomson.webp';
import { cardGrid } from '../cardGrid';
import { translate } from '../localize';
import type { DocPageData } from '../types';
import { BenchChart } from './pressFeedback';
import { gridStressResults, pressBenchResults } from './benchResults';
import { overviewText } from './overviewText';
import type { HighlightKey, NativeRowId, OverviewText } from './overviewText';

const highlightIcons: Record<HighlightKey, ReactNode> = {
  performance: <IoSpeedometerOutline />,
  virtual: <IoLayersOutline />,
  reading: <IoBookOutline />,
  keyboard: <IoKeypadOutline />,
  native: <IoAccessibilityOutline />,
  themes: <IoColorPaletteOutline />,
  devices: <IoPhonePortraitOutline />,
  typed: <IoCodeSlashOutline />,
};
const highlightOrder: HighlightKey[] = [
  'performance',
  'virtual',
  'reading',
  'keyboard',
  'native',
  'themes',
  'devices',
  'typed',
];
/** Where each highlight leads. */
const highlightLinks: Record<HighlightKey, string> = {
  performance: '#overview-performance',
  virtual: '#overview-virtualization',
  reading: '#overview-reading',
  keyboard: '#overview-keyboard',
  native: '#overview-native',
  themes: '#/theming',
  devices: '#overview-devices',
  typed: '#overview-typed',
};

function useText(): OverviewText {
  const { locale } = useLocale();
  return overviewText[locale];
}

/** Scrolls to a section without touching the hash route. */
function jump(href: string) {
  return (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!href.startsWith('#overview-')) return;
    e.preventDefault();
    document.getElementById(href.slice(1))?.scrollIntoView({ block: 'start' });
  };
}

function Highlights({ text }: { text: OverviewText }) {
  return (
    <div className="docsHighlights">
      {highlightOrder.map((key) => (
        <a
          key={key}
          href={highlightLinks[key]}
          onClick={jump(highlightLinks[key])}
          className="docsHighlight"
        >
          <span className="docsHighlightHead">
            <span className="docsHighlightIcon" aria-hidden="true">
              {highlightIcons[key]}
            </span>
            <span className="docsCardTitle">{text.highlights[key].title}</span>
            <span className="docsHighlightArrow" aria-hidden="true">
              →
            </span>
          </span>
          <span className="docsText">{text.highlights[key].text}</span>
        </a>
      ))}
    </div>
  );
}

// ---- DOM cells chart: plain arithmetic from the Grid's settings ---------------

const TOTAL_ROWS = 100_000;
const COLUMNS = 10;
const VIEW_ROWS = 12; // 360px / 30px
const OVERSCAN_ROWS = 10;
const renderedCells = (VIEW_ROWS + OVERSCAN_ROWS * 2) * COLUMNS;
const allCells = TOTAL_ROWS * COLUMNS;

function DomChart({ text, locale }: { text: OverviewText; locale: string }) {
  const format = (value: number) => value.toLocaleString(locale);
  const rows = [
    { key: 'all', name: text.domRows.all, value: allCells, ours: false },
    {
      key: 'virtual',
      name: text.domRows.virtual,
      value: renderedCells,
      ours: true,
    },
  ];
  return (
    <div className="docsBench">
      <HeroStat
        value={`${format(Math.round(allCells / renderedCells))}×`}
        unit={text.domHeadlineUnit}
        label={text.domHeadline}
        from={{
          name: text.domRows.all,
          value: `${format(allCells)} ${text.domUnit}`,
        }}
        to={{
          name: text.domRows.virtual,
          value: `${format(renderedCells)} ${text.domUnit}`,
        }}
      />
      <p className="docsText">{text.domChartText}</p>
      <div className="docsBenchResults" role="table">
        {rows.map((row) => (
          <div
            key={row.key}
            className="docsBenchRow"
            data-ours={row.ours || undefined}
            role="row"
            title={`${row.name}: ${format(row.value)} ${text.domUnit}`}
          >
            <span className="docsBenchName" role="rowheader">
              {row.name}
            </span>
            <span className="docsBenchTrack" role="presentation">
              <span
                className="docsBenchBar"
                style={{
                  width: `${Math.max((row.value / allCells) * 100, 0.5)}%`,
                }}
              />
            </span>
            <span className="docsBenchValue" role="cell">
              {format(row.value)} {text.domUnit}
            </span>
          </div>
        ))}
      </div>
      <p className="docsHint">{text.domNote}</p>
    </div>
  );
}

function VirtualFigure({ text }: { text: OverviewText }) {
  const rows = Array.from({ length: 12 }, (_, index) => index);
  return (
    <div className="docsVirtualFigure" aria-hidden="true">
      {rows.map((index) => {
        const inView = index >= 4 && index <= 7;
        const overscan = index === 3 || index === 8;
        let state = text.figure.notInDom;
        let kind = 'none';
        if (inView) {
          state = text.figure.inView;
          kind = 'view';
        } else if (overscan) {
          state = text.figure.overscan;
          kind = 'overscan';
        }
        return (
          <div key={index} className="docsVirtualRow" data-state={kind}>
            <code>
              {text.figure.row} {index * 1250}
            </code>
            <span>{state}</span>
          </div>
        );
      })}
    </div>
  );
}

const virtualBases = {
  grid: { name: 'Grid', base: 'MultiGrid' },
  excel: { name: 'Excel', base: 'Grid × 3 + ScrollSync' },
  table: { name: 'Table', base: 'Table + Column' },
  dropdown: { name: 'Dropdown', base: 'List' },
} as const;

function Virtualization({ text }: { text: OverviewText }) {
  return (
    <>
      <h2 id="overview-virtualization" className="docsSectionTitle">
        {text.virtualTitle}
      </h2>
      <p className="docsText">{text.virtualText}</p>
      <VirtualFigure text={text} />
      <div
        className="docsCards docsCols"
        style={cardGrid(text.virtualConcepts.length)}
      >
        {text.virtualConcepts.map(({ title, text: body }) => (
          <div key={title} className="docsCard">
            <div className="docsCardTitle">{title}</div>
            <p className="docsText">{body}</p>
          </div>
        ))}
      </div>
      <h3 className="docsExampleTitle">{text.virtualComponentsTitle}</h3>
      <p className="docsText">{text.virtualComponentsText}</p>
      <div className="docsTableWrap">
        <table className="docsTable">
          <thead>
            <tr>
              {text.virtualTableHead.map((head) => (
                <th key={head}>{head}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {(Object.keys(virtualBases) as (keyof typeof virtualBases)[]).map(
              (id) => (
                <tr key={id}>
                  <td>
                    <a href={`#/${id}`}>{virtualBases[id].name}</a>
                  </td>
                  <td>
                    <code className="docsType">{virtualBases[id].base}</code>
                  </td>
                  <td>{text.virtualRows[id][0]}</td>
                  <td>{text.virtualRows[id][1]}</td>
                </tr>
              ),
            )}
          </tbody>
        </table>
      </div>
      <h3 className="docsExampleTitle">{text.usingTitle}</h3>
      <CodeBlock
        code={`// 1. Create data and columns once. A new array on every render means
//    the grid re-derives its view (filter, sort, widths) every time.
const columns = useMemo(() => ['lotId', 'product', 'qty'], []);

// 2. Give a height; the width comes from the parent.
<Grid data={rows} columns={columns} height={480} rowHeight={28} />

// 3. Update immutably: a new array re-renders, mutating in place does not.
setRows((current) =>
  current.map((row) => (row.id === id ? { ...row, qty } : row)),
);

// 4. Scroll by index, never by querying rendered rows.
gridRef.current?.scrollToRow(1200);`}
      />
    </>
  );
}

function PointCards({ points }: { points: { title: string; text: string }[] }) {
  return (
    <div className="docsCards docsCols" style={cardGrid(points.length)}>
      {points.map(({ title, text }) => (
        <div key={title} className="docsCard">
          <div className="docsCardTitle">{title}</div>
          <p className="docsText">{text}</p>
        </div>
      ))}
    </div>
  );
}

/** Each component and the native element (or ARIA pattern) it stands on. */
const nativeRows: {
  id: NativeRowId;
  components: { name: string; page: string }[];
  elements: string[];
}[] = [
  {
    id: 'button',
    components: [
      { name: 'Button', page: 'button' },
      { name: 'SplitButton', page: 'button' },
    ],
    elements: ['<button>'],
  },
  {
    id: 'input',
    components: [
      { name: 'Input', page: 'input' },
      { name: 'Textarea', page: 'textarea' },
    ],
    elements: ['<input>', '<textarea>', '<label>'],
  },
  {
    id: 'check',
    components: [
      { name: 'Checkbox', page: 'checkbox' },
      { name: 'Switch', page: 'switch' },
    ],
    elements: ['<input type="checkbox">'],
  },
  {
    id: 'radio',
    components: [{ name: 'Radio', page: 'radio' }],
    elements: ['<fieldset>', '<legend>', '<input type="radio">'],
  },
  {
    id: 'slider',
    components: [{ name: 'Slider', page: 'slider' }],
    elements: ['<input type="range">'],
  },
  {
    id: 'modal',
    components: [
      { name: 'Modal', page: 'modal' },
      { name: 'Drawer', page: 'drawer' },
    ],
    elements: ['<dialog>', 'showModal()', 'inert'],
  },
  {
    id: 'accordion',
    components: [{ name: 'Accordion', page: 'accordion' }],
    elements: ['<details>', '<summary>'],
  },
  {
    id: 'popover',
    components: [
      { name: 'Menu', page: 'menu' },
      { name: 'Tooltip', page: 'tooltip' },
      { name: 'DatePicker', page: 'datepicker' },
      { name: 'Notice', page: 'notice' },
    ],
    elements: ['popover'],
  },
  {
    id: 'nav',
    components: [
      { name: 'Breadcrumbs', page: 'breadcrumbs' },
      { name: 'Pagination', page: 'pagination' },
    ],
    elements: ['<nav>', 'aria-current'],
  },
  {
    id: 'dropdown',
    components: [{ name: 'Dropdown', page: 'dropdown' }],
    elements: ['role="listbox"', 'aria-activedescendant'],
  },
  {
    id: 'grid',
    components: [
      { name: 'Grid', page: 'grid' },
      { name: 'Excel', page: 'excel' },
      { name: 'Calendar', page: 'calendar' },
    ],
    elements: ['role="grid"', 'aria-sort'],
  },
];

function NativeMap({ text }: { text: OverviewText }) {
  return (
    <div className="docsTableWrap">
      <table className="docsTable docsNativeTable">
        <thead>
          <tr>
            {text.nativeHead.map((head) => (
              <th key={head}>{head}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {nativeRows.map((row) => (
            <tr key={row.id}>
              <td>
                {row.components.map((component, index) => (
                  <Fragment key={component.name}>
                    {index > 0 && ', '}
                    <a href={`#/${component.page}`}>{component.name}</a>
                  </Fragment>
                ))}
              </td>
              <td>
                <div className="docsKeys">
                  {row.elements.map((element) => (
                    <code key={element} className="docsType">
                      {element}
                    </code>
                  ))}
                </div>
              </td>
              <td>{text.nativeNotes[row.id]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function KeyboardMap({ text }: { text: OverviewText }) {
  return (
    <div className="docsTableWrap">
      <table className="docsTable docsKeyTable">
        <thead>
          <tr>
            <th>{text.keyboardHead[0]}</th>
            <th>{text.keyboardHead[1]}</th>
          </tr>
        </thead>
        <tbody>
          {text.keyboardRows.map((row) => (
            <tr key={row.component}>
              <td>
                <a href={`#/${row.id}`}>{row.component}</a>
              </td>
              <td>
                <div className="docsKeys">
                  {row.keys.map((combo) => (
                    <Kbd key={combo.join('+')} keys={combo} showOnTouch />
                  ))}
                </div>
                <div className="docsHint">{row.what}</div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Text with ruby: {{base|reading}} becomes <ruby>base<rt>reading</rt></ruby>,
 * a small reading set above the word, as in Japanese furigana.
 */
function withRuby(text: string): ReactNode {
  const parts = text.split(/\{\{([^|}]+)\|([^}]+)\}\}/);
  if (parts.length === 1) return text;
  const nodes: ReactNode[] = [];
  for (let i = 0; i < parts.length; i += 3) {
    if (parts[i]) nodes.push(parts[i]);
    if (i + 2 < parts.length) {
      nodes.push(
        <ruby key={i} className="docsRuby">
          {parts[i + 1]}
          <rp>(</rp>
          <rt>{parts[i + 2]}</rt>
          <rp>)</rp>
        </ruby>,
      );
    }
  }
  return nodes;
}

function OverviewLead() {
  const [first, ...rest] = useText().lead;
  return (
    <>
      {first}
      {rest.map((line) => (
        <Fragment key={line}>
          <br />
          {line}
        </Fragment>
      ))}
    </>
  );
}

function Overview() {
  const text = useText();
  const { locale } = useLocale();
  return (
    <>
      <h2 className="docsSectionTitle">{text.nameTitle}</h2>
      <div className="docsNameStory">
        <figure className="docsNameFigure">
          <img
            className="docsNameImage"
            src={oriannaImage}
            alt={translate(
              'Orianna Thomson holding the Shorthand, a ring of word cards',
              locale,
            )}
            width={760}
            height={428}
            loading="lazy"
            decoding="async"
          />
        </figure>
        <div>
          <div className="docsNameHeading">
            <div className="docsNameTitle">Basis104</div>
            <div className="docsNameSub">
              {locale === 'en'
                ? 'Shorthand'
                : withRuby('{{速記原典|Shorthand}}')}
            </div>
          </div>
          {text.nameParagraphs.map((paragraph) => (
            <p key={paragraph} className="docsText">
              {withRuby(paragraph)}
            </p>
          ))}
        </div>
      </div>

      <h2 className="docsSectionTitle">{text.highlightsTitle}</h2>
      <Highlights text={text} />

      <h2 id="overview-performance" className="docsSectionTitle">
        {text.perfTitle}
      </h2>
      <p className="docsText">{text.perfText}</p>
      <div className="docsChartGrid">
        <section className="docsChartCard">
          <h3 className="docsExampleTitle">{text.pressChartTitle}</h3>
          {/* Measured beforehand: nothing runs on the reader's device. */}
          <div className="docsBench">
            <BenchChart
              results={pressBenchResults.ms}
              texts={text.bench}
              showHeadline
            />
            <p className="docsHint">{text.benchSource(pressBenchResults)}</p>
            <a className="docsHint" href="#/button">
              {text.benchRunYourself}
            </a>
          </div>
        </section>
        <section className="docsChartCard">
          <h3 className="docsExampleTitle">{text.domChartTitle}</h3>
          <DomChart text={text} locale={locale} />
        </section>
      </div>

      <h3 className="docsExampleTitle">{text.stressTitle}</h3>
      <p className="docsText">{text.stressText}</p>
      <div className="docsTableWrap">
        <table className="docsTable docsStressTable">
          <thead>
            <tr>
              {text.stressHeaders.map((header) => (
                <th key={header}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {gridStressResults.rows.map((row) => (
              <tr key={row.rows}>
                <td>{row.rows.toLocaleString(locale)}</td>
                <td>{row.render.toLocaleString(locale)} ms</td>
                <td>{row.sort.toLocaleString(locale)} ms</td>
                <td>{row.fps} fps</td>
                <td>
                  {row.cells} / {(row.rows * 6).toLocaleString(locale)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="docsHint">{text.stressSource(gridStressResults.date)}</p>
      <a className="docsHint" href="#/grid">
        {text.stressRunYourself}
      </a>

      <h3 id="overview-timing" className="docsExampleTitle">
        {text.timingTitle}
      </h3>
      <p className="docsText">{text.timingText}</p>
      <PointCards points={text.timingPoints} />
      <CodeBlock
        code={`// Auto: a 150 ms debounce from 50,000 rows, none below.
<Grid data={rows} columns={columns} filterable />

// Wait 300 ms after the last keystroke.
<Grid data={rows} columns={columns} filterable filterDebounce={300} />

// Update at most every 200 ms while typing.
<Grid data={rows} columns={columns} filterable filterThrottle={200} />

// The same timing for your own inputs.
const query = useTimedValue(text, { debounce: 200 });`}
      />

      <Virtualization text={text} />

      <h2 id="overview-reading" className="docsSectionTitle">
        {text.readingTitle}
      </h2>
      <p className="docsText">{text.readingText}</p>
      <PointCards points={text.readingPoints} />

      <h2 id="overview-density" className="docsSectionTitle">
        {text.densityTitle}
      </h2>
      <p className="docsText">{text.densityText}</p>
      <PointCards points={text.densityPoints} />
      <CodeBlock
        code={`<body data-density="compact">        <!-- default -->
<section data-density="tight">       <!-- one area, as dense as it gets -->`}
      />

      <h2 id="overview-keyboard" className="docsSectionTitle">
        {text.keyboardTitle}
      </h2>
      <p className="docsText">{text.keyboardText}</p>
      <KeyboardMap text={text} />
      <PointCards points={text.operationPoints} />

      <h2 id="overview-native" className="docsSectionTitle">
        {text.nativeTitle}
      </h2>
      <p className="docsText">{text.nativeText}</p>
      <NativeMap text={text} />
      <PointCards points={text.nativePoints} />

      <h2 id="overview-devices" className="docsSectionTitle">
        {text.devicesTitle}
      </h2>
      <p className="docsText">{text.devicesText}</p>
      <PointCards points={text.devicesPoints} />

      <h2 id="overview-typed" className="docsSectionTitle">
        {text.typedTitle}
      </h2>
      <p className="docsText">{text.typedText}</p>
      <PointCards points={text.typedPoints} />
      <CodeBlock
        code={`import { Grid } from 'basis104';
import type { GridColumn, GridHandle } from 'basis104';

interface Lot {
  id: string;
  qty: number;
  status: 'Run' | 'Hold';
}

const columns: GridColumn<Lot>[] = [
  { key: 'id', title: 'Lot' },
  { key: 'qty', align: 'right' },
  {
    key: 'state',
    getValue: (lot) => lot.staus, // error: 'staus' does not exist on Lot
  },
];

const ref = useRef<GridHandle<Lot>>(null);
<Grid<Lot> ref={ref} data={lots} columns={columns} />;`}
      />

      <h2 className="docsSectionTitle">{text.usageTitle}</h2>
      <p className="docsText">{text.usageText}</p>
      <CodeBlock
        code={`// main.tsx
import 'basis104/basis104.css';

document.body.dataset.theme = 'basic';
document.body.dataset.scheme = 'auto'; // light, dark or auto (follows the OS)

// App.tsx
import { Button, LocaleProvider, NoticeHost, notice } from 'basis104';

export default function App() {
  return (
    <LocaleProvider locale="zh-TW">{/* 'en' | 'zh-TW' | 'ja' */}
      <div data-size="md">
        <Button label="Save" onClick={() => notice.success('Saved.')} />
        <NoticeHost />
      </div>
    </LocaleProvider>
  );
}`}
      />
    </>
  );
}

export const overviewPage: DocPageData = {
  id: 'overview',
  title: 'Overview',
  group: 'Getting started',
  description: <OverviewLead />,
  content: <Overview />,
};
