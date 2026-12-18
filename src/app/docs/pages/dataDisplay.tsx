import { useMemo, useRef, useState } from 'react';
import {
  Button,
  Dropdown,
  Excel,
  Grid,
  Input,
  Kbd,
  Row,
  Switch,
  Table,
  notice,
  useLocale,
} from 'components';
import type {
  GridColumn,
  GridHandle,
  HeaderStyle,
  TableBorder,
  TableColumnStyle,
  TableProps,
} from 'components';
import type { RowData } from 'types';
import {
  createSimulationRequests,
  simulationRequestHeaderList,
} from '../../mockData';
import type { SimulationRequest } from '../../mockData';
import { L, tr, translate } from '../localize';
import type { DocPageData } from '../types';
import VirtualInspector, { UnderTheHood } from '../VirtualInspector';
import { GridStressTest } from './stressTest';

const ROWS = 100_000;

/** A small label in a cell, coloured by meaning. */
function Tag({ tone, children }: { tone: string; children: string }) {
  return (
    <span className="docsTag" data-tone={tone}>
      {children}
    </span>
  );
}

// ---- Table ------------------------------------------------------------------

function TableDemo() {
  const [data] = useState(() => createSimulationRequests(ROWS));
  return (
    <Table
      bordered="all"
      striped
      filterable
      selectable
      reorderable
      data={data}
      height={320}
      headerList={simulationRequestHeaderList}
    />
  );
}

const styledHeaders = [
  'requestId',
  'createUser',
  'tech',
  'fromOpeNo',
  'toOpeNo',
  'submitDt',
  'priority',
  'remark',
];

const tableHeaderStyles: TableColumnStyle[] = [
  { title: 'Request', fontWeight: 800, align: 'left' },
  { title: 'Created by', background: 'var(--blue)', color: '#ffffff' },
  {
    title: 'Tech',
    color: 'var(--green)',
    fontWeight: 700,
    align: 'center',
  },
  {
    title: 'From',
    background: 'var(--yellow)',
    color: '#1a1a1a',
    align: 'center',
  },
  {
    title: 'To',
    background: 'var(--purple)',
    color: '#ffffff',
    fontStyle: 'italic',
    align: 'center',
  },
  {
    title: 'Submitted',
    fontSize: '0.85em',
    color: 'var(--font-inactive-color)',
    textDecoration: 'underline',
  },
  {
    title: 'Priority',
    color: 'var(--red)',
    fontWeight: 800,
    fontSize: '1.15em',
    align: 'right',
  },
  {
    title: 'Remark',
    fontStyle: 'italic',
    background: 'var(--tab-bg-color)',
  },
];

function StyledTable() {
  const [data] = useState(() => createSimulationRequests(500));
  return (
    <Table
      data={data}
      height={220}
      headerHeight={36}
      bordered="all"
      headerList={styledHeaders}
      headerStyleList={tableHeaderStyles}
    />
  );
}

const alignOptions = ['left', 'center', 'right'].map((value) => ({
  value,
  text: value,
}));
const borderOptions = ['none', 'rows', 'columns', 'all'].map((value) => ({
  value,
  text: value,
}));

function AlignBorderTable() {
  const [data] = useState(() => createSimulationRequests(500));
  const [align, setAlign] = useState<TableProps['align']>('left');
  const [bordered, setBordered] = useState<TableBorder>('all');
  const [striped, setStriped] = useState(false);
  return (
    <>
      <Row>
        <Dropdown
          label="align"
          labelPosition="left"
          options={alignOptions}
          value={align}
          onChange={(value) => setAlign(value as TableProps['align'])}
        />
        <Dropdown
          label="bordered"
          labelPosition="left"
          options={borderOptions}
          value={bordered}
          onChange={(value) => setBordered(value as TableBorder)}
        />
        <Switch
          label="striped"
          checked={striped}
          onChange={(checked) => setStriped(checked)}
        />
      </Row>
      <Table
        data={data}
        height={240}
        headerHeight={44}
        align={align}
        bordered={bordered}
        striped={striped}
        headerList={['requestId', 'createUser', 'tech', 'priority', 'remark']}
        headerStyleList={[
          { title: 'Request', align: 'left' },
          {},
          {},
          { title: 'Priority', align: 'right' },
          {},
        ]}
      />
    </>
  );
}

function FilterSelectTable() {
  const [data] = useState(() => createSimulationRequests(ROWS));
  const [selected, setSelected] = useState<number[]>([]);
  const first = selected.length > 0 ? String(data[selected[0]].requestId) : '';
  return (
    <>
      <p className="docsHint">
        <L
          en={`Selected: ${selected.length.toLocaleString()} rows${first ? ` (first: ${first})` : ''}. Shift+click a checkbox to select a range.`}
          zh={`已選取 ${selected.length.toLocaleString()} 列${first ? `（第一列：${first}）` : ''}。按住 Shift 點擊核取方塊可選取範圍。`}
          ja={`選択：${selected.length.toLocaleString()} 行${first ? `（最初：${first}）` : ''}。Shift+クリックで範囲を選択できます。`}
        />
      </p>
      <Table
        data={data}
        height={300}
        filterable
        selectable
        selectedRows={selected}
        onSelectionChange={(indexes) => setSelected(indexes)}
        headerList={['requestId', 'createUser', 'tech', 'priority', 'remark']}
      />
    </>
  );
}

function TableInspector() {
  const [data] = useState(() => createSimulationRequests(ROWS));
  return (
    <VirtualInspector
      total={ROWS}
      columns={simulationRequestHeaderList.length}
      rowHeight={30}
      cellSelector=".ReactVirtualized__Table__rowColumn"
      scrollerSelector=".ReactVirtualized__Table__Grid"
    >
      <Table
        data={data}
        height={260}
        headerList={simulationRequestHeaderList}
      />
    </VirtualInspector>
  );
}

export const tablePage: DocPageData = {
  id: 'table',
  virtualized:
    'Rows: built on react-virtualized Table, so only the rows in view are in the DOM. Fixed rowHeight; the width comes from the parent (AutoSizer), the height from the height prop.',
  title: 'Table',
  group: 'Data display',
  description:
    'A light virtualized table for reading data. Columns share the width evenly; drag the line between two headers to resize (it turns into an accent bar under the pointer). Width moves between neighbours, and keeps going into the next column once one reaches its minimum.',
  importCode: "import { Table } from 'basis104';",
  examples: [
    {
      title: '100,000 rows',
      description:
        'Everything on: a full frame (bordered="all"), stripes, a filter under each header, row selection and draggable headers. Drag a header onto another to move the column; drag the edge between two headers to resize.',
      code: `<Table
  bordered="all"
  striped
  filterable
  selectable
  reorderable
  data={rows}
  height={320}
  headerList={['createUser', 'submitDt', 'tech', …]}
/>`,
      Demo: TableDemo,
    },
    {
      title: 'Header styles and row height',
      description:
        'One header per look: headerStyleList sets, per column, the header text (title), background, color, fontWeight, fontStyle, fontSize, textDecoration and align. rowHeight and headerHeight override the density row height.',
      code: `<Table
  data={rows}
  height={220}
  headerHeight={36}
  bordered="all"
  headerList={['requestId', 'createUser', 'tech', 'fromOpeNo', 'toOpeNo', 'submitDt', 'priority', 'remark']}
  headerStyleList={[
  { title: 'Request', fontWeight: 800, align: 'left' },
  { title: 'Created by', background: 'var(--blue)', color: '#ffffff' },
  { title: 'Tech', color: 'var(--green)', fontWeight: 700, align: 'center' },
  { title: 'From', background: 'var(--yellow)', color: '#1a1a1a', align: 'center' },
  { title: 'To', background: 'var(--purple)', color: '#ffffff', fontStyle: 'italic', align: 'center' },
  { title: 'Submitted', fontSize: '0.85em', color: 'var(--font-inactive-color)', textDecoration: 'underline' },
  { title: 'Priority', color: 'var(--red)', fontWeight: 800, fontSize: '1.15em', align: 'right' },
  { title: 'Remark', fontStyle: 'italic', background: 'var(--tab-bg-color)' },
]}
/>`,
      Demo: StyledTable,
    },
    {
      title: 'Alignment, borders and stripes',
      description:
        "Header text is always centred vertically, whatever the header height. align sets left, center or right for headers and cells; a column's own align in headerStyleList wins (here Request is always left and Priority right). bordered draws no lines, rows, columns or all.",
      code: `<Table
  data={rows}
  headerHeight={44}
  align="center"          // 'left' | 'center' | 'right'
  bordered="all"          // 'none' | 'rows' | 'columns' | 'all'
  striped
  headerList={['requestId', 'createUser', 'tech', 'priority', 'remark']}
  headerStyleList={[{ title: 'Request', align: 'left' }, {}, {}, { title: 'Priority', align: 'right' }, {}]}
/>`,
      Demo: AlignBorderTable,
    },
    {
      title: 'Filter and row selection',
      description:
        'filterable puts an input under each header; rows that contain the text stay, and typing stays responsive because the filtering is deferred. selectable adds a checkbox column with select-all (over the filtered rows) and Shift+click ranges. Selection is kept as indexes into data, so it survives filtering.',
      code: `const [selected, setSelected] = useState<number[]>([]);

<Table
  data={rows}
  filterable
  selectable
  selectedRows={selected}
  onSelectionChange={(indexes, rows) => setSelected(indexes)}
  headerList={['requestId', 'createUser', 'tech', 'priority', 'remark']}
/>`,
      Demo: FilterSelectTable,
    },
  ],
  extra: (
    <UnderTheHood
      facts={[
        { label: 'Built on', value: <code>react-virtualized Table</code> },
        { label: 'Virtualized', value: 'Rows (all columns render)' },
        {
          label: 'Row height',
          value:
            'Fixed: rowHeight (30px here), or from data-size and data-density',
        },
        { label: 'Overscan', value: '10 rows (library default)' },
        { label: 'Width', value: 'AutoSizer, from the parent' },
        { label: 'Resize cost', value: 'Widths only; rows keep their DOM' },
      ]}
      notes={[
        'Column widths are stored as shares of the table width (they add up to 1), so the table can be any width and a resize is one state change.',
        'A drag is measured from where it started, not from the last move, so clamping at the minimum width never makes the bar drift from the mouse.',
        'Rows that leave the window are unmounted; nothing about a row should live only in its DOM.',
      ]}
    >
      <TableInspector />
    </UnderTheHood>
  ),
  api: [
    {
      title: 'Table props',
      rows: [
        {
          name: 'headerList',
          type: 'string[]',
          required: true,
          description: 'Row fields shown as columns, in order.',
        },
        {
          name: 'data',
          type: 'Record<string, unknown>[]',
          default: '[]',
          description: 'Rows.',
        },
        {
          name: 'height',
          type: 'number',
          default: '500',
          description: 'Height in px.',
        },
        {
          name: 'headerStyleList',
          type: '{ title?; background?; color?; fontWeight?; fontStyle?; align? }[]',
          description:
            'Per column: header text and look, and an align that overrides the table align.',
        },
        {
          name: 'rowHeight / headerHeight',
          type: 'number',
          default: '30 / 28 (56 with filterable)',
          description:
            'Row and header heights in px. Header text is centred vertically.',
        },
        {
          name: 'align',
          type: "'left' | 'center' | 'right'",
          default: "'left'",
          description: 'Horizontal alignment of headers and cells.',
        },
        {
          name: 'bordered',
          type: "'none' | 'rows' | 'columns' | 'all'",
          default: "'rows'",
          description:
            'Lines between rows, between columns, or both plus a frame.',
        },
        {
          name: 'striped',
          type: 'boolean',
          default: 'false',
          description: 'Shade every other row.',
        },
        {
          name: 'filterable',
          type: 'boolean',
          default: 'false',
          description:
            'A filter input under each header (case-insensitive contains).',
        },
        {
          name: 'filterDebounce',
          type: 'number',
          default: 'auto',
          description:
            'Milliseconds to wait after the last keystroke before filtering. Auto: 150 from 50,000 rows, 0 below. 0 filters on every keystroke.',
        },
        {
          name: 'filterThrottle',
          type: 'number',
          default: '—',
          description:
            'Filter at most once per this many milliseconds while typing, and once more after the last keystroke. Wins over filterDebounce.',
        },
        {
          name: 'selectable',
          type: 'boolean',
          default: 'false',
          description:
            'A checkbox column with select-all; Shift+click selects a range.',
        },
        {
          name: 'selectedRows',
          type: 'number[]',
          description:
            'Selected rows as indexes into data (controlled). Leave it out and the table keeps its own.',
        },
        {
          name: 'onSelectionChange',
          type: '(indexes, rows) => void',
          description: 'Called with the new selection.',
        },
        {
          name: 'reorderable',
          type: 'boolean',
          default: 'false',
          description:
            'Drag a header onto another to move the column (native drag and drop; renders once, on drop).',
        },
        {
          name: 'onColumnOrderChange',
          type: '(headerList) => void',
          description: 'Called with the new column order.',
        },
      ],
    },
  ],
};

// ---- Excel ------------------------------------------------------------------

function ExcelDemo() {
  const [data, setData] = useState<RowData[]>(() =>
    createSimulationRequests(ROWS),
  );
  return (
    <Excel
      toolbar
      reorderable
      historyLimit={30}
      data={data}
      headerList={simulationRequestHeaderList}
      onChangeValue={setData}
    />
  );
}

function ContextMenuExcel() {
  const [data, setData] = useState<RowData[]>(() =>
    createSimulationRequests(30),
  );
  return (
    <>
      <p className="docsHint">
        <L
          en={`Rows: ${data.length}. Right-click a cell, or select one and press `}
          zh={`資料列：${data.length}。在儲存格上按右鍵，或選取一格後按 `}
          ja={`行数：${data.length}。セルを右クリックするか、セルを選んで `}
        />
        <Kbd keys={['Shift', 'F10']} />
        <L en="." zh="。" ja=" を押してください。" />
      </p>
      <Excel
        data={data}
        height={220}
        filterable={false}
        headerList={['requestId', 'createUser', 'tech', 'priority', 'remark']}
        onChangeValue={setData}
      />
    </>
  );
}

const excelHeaderStyles: HeaderStyle[] = [
  { title: 'Request ID', width: 130, fontWeight: 800 },
  { title: 'Created by', background: 'var(--blue)', color: '#ffffff' },
  { title: 'Tech', color: 'var(--green)', fontWeight: 700 },
  { title: 'From', background: 'var(--yellow)', color: '#1a1a1a' },
  {
    title: 'To',
    background: 'var(--purple)',
    color: '#ffffff',
    fontStyle: 'italic',
  },
  { title: 'Submitted', fontSize: '0.85em', textDecoration: 'underline' },
  {
    title: 'Priority',
    color: 'var(--red)',
    fontWeight: 800,
    fontSize: '1.15em',
  },
  { title: 'Remark', fontStyle: 'italic', width: 160 },
];

function StyledExcel() {
  const [data] = useState(() => createSimulationRequests(50));
  return (
    <Excel
      data={data}
      height={200}
      headerList={styledHeaders}
      headerStyleList={excelHeaderStyles}
    />
  );
}

function ReadOnlyExcel() {
  const [data] = useState(() => createSimulationRequests(50));
  return (
    <Excel
      data={data}
      height={200}
      filterable={false}
      headerList={['requestId', 'createUser', 'tech', 'priority']}
    />
  );
}

function excelRowKey(cell: Element) {
  return cell.getAttribute('data-grid')?.split('-')[1];
}

function ExcelInspector() {
  const [data, setData] = useState<RowData[]>(() =>
    createSimulationRequests(ROWS),
  );
  return (
    <VirtualInspector
      total={ROWS}
      columns={simulationRequestHeaderList.length}
      cellSelector=".gridExcelCell"
      scrollerSelector=".gridExcelBody"
      rowKey={excelRowKey}
    >
      <Excel
        data={data}
        height={260}
        headerList={simulationRequestHeaderList}
        onChangeValue={setData}
      />
    </VirtualInspector>
  );
}

export const excelPage: DocPageData = {
  id: 'excel',
  virtualized:
    'Rows and columns: three react-virtualized Grids (header, row numbers, body) kept in step by ScrollSync. Column widths are measured on a canvas from a 500-row sample. Selection, copy and paste work on the data, so they reach cells that are not rendered.',
  title: 'Excel',
  group: 'Data display',
  description:
    'An editable, virtualized sheet. Select ranges with the mouse or Shift + arrows, edit in place, filter by column, copy, cut and paste blocks to and from Microsoft Excel or Google Sheets, and use the right-click menu for clipboard and row actions.',
  importCode: "import { Excel } from 'basis104';",
  examples: [
    {
      title: 'Editable, shown here with 100,000 rows',
      description:
        'Double-click or type to edit. Ctrl+C / Ctrl+X / Ctrl+V work with real spreadsheets; drag to select a range, Shift-click to extend it. toolbar adds Undo and Redo (also Ctrl+Z / Ctrl+Y) with up to historyLimit steps; reorderable lets you drag headers to move columns, and edits follow the moved column.',
      code: `const [data, setData] = useState(rows);
<Excel
  toolbar
  reorderable
  historyLimit={30}
  data={data}
  headerList={headerList}
  onChangeValue={setData}
/>`,
      Demo: ExcelDemo,
    },
    {
      title: 'Right-click menu',
      description:
        'Copy, Cut and Paste (with their shortcuts), Insert row above / below, Clear cells and Delete rows. The actions apply to the whole selection. The menu opens with a right-click or, from the keyboard, Shift+F10 or the context-menu key; arrows move, Enter runs, Escape closes. In a read-only sheet only Copy is enabled.',
      code: `const [data, setData] = useState(rows);
<Excel data={data} headerList={headerList} onChangeValue={setData} />
// Right-click a cell, or press Shift+F10.`,
      Demo: ContextMenuExcel,
    },
    {
      title: 'Header styles',
      description:
        'One header per look: headerStyleList sets, per column, the header text (title), background, color, fontWeight, fontStyle, fontSize, textDecoration and a fixed width (otherwise the width fits the content).',
      code: `<Excel
  data={rows}
  height={200}
  headerList={['requestId', 'createUser', 'tech', 'fromOpeNo', 'toOpeNo', 'submitDt', 'priority', 'remark']}
  headerStyleList={[
  { title: 'Request ID', width: 130, fontWeight: 800 },
  { title: 'Created by', background: 'var(--blue)', color: '#ffffff' },
  { title: 'Tech', color: 'var(--green)', fontWeight: 700 },
  { title: 'From', background: 'var(--yellow)', color: '#1a1a1a' },
  { title: 'To', background: 'var(--purple)', color: '#ffffff', fontStyle: 'italic' },
  { title: 'Submitted', fontSize: '0.85em', textDecoration: 'underline' },
  { title: 'Priority', color: 'var(--red)', fontWeight: 800, fontSize: '1.15em' },
  { title: 'Remark', fontStyle: 'italic', width: 160 },
]}
/>`,
      Demo: StyledExcel,
    },
    {
      title: 'Read-only, no filters',
      description:
        'Without onChangeValue the sheet can be selected and copied, but not edited. filterable={false} hides the filter row.',
      code: `<Excel data={rows} height={200} filterable={false} headerList={['requestId', 'createUser', 'tech', 'priority']} />`,
      Demo: ReadOnlyExcel,
    },
  ],
  extra: (
    <UnderTheHood
      facts={[
        {
          label: 'Built on',
          value: <code>Grid × 3 + ScrollSync</code>,
        },
        { label: 'Virtualized', value: 'Rows and columns' },
        {
          label: 'Row height',
          value: 'Fixed, from data-size and data-density',
        },
        { label: 'Column widths', value: 'Canvas, 500-row sample' },
        { label: 'Filtering', value: 'useDeferredValue: typing stays fast' },
        { label: 'Clipboard', value: 'TSV, Excel and Google Sheets' },
      ]}
      notes={[
        'The header, the row numbers and the body are three grids. ScrollSync passes one scroll position to all three, so they move together without listening to each other.',
        'Selection is a pair of cell positions (anchor and focus), not a set of DOM nodes, so a range can cover 100,000 rows that are never rendered; copy builds the text from the data.',
        'A paste larger than one cell repeats to fill the selection when it fits a whole number of times, like Excel; anything past the last row or column is dropped.',
        'Column widths come from canvas measureText on at most 500 rows spread through the data: the cost does not grow with the data.',
      ]}
    >
      <ExcelInspector />
    </UnderTheHood>
  ),
  api: [
    {
      title: 'Excel props',
      rows: [
        {
          name: 'data',
          type: 'Record<string, unknown>[]',
          default: '[]',
          description: 'Rows.',
        },
        {
          name: 'headerList',
          type: 'string[]',
          default: '[]',
          description: 'Row fields shown as columns.',
        },
        {
          name: 'onChangeValue',
          type: '(data) => void',
          description:
            'Receives the whole data set after every edit. Without it the sheet is read-only.',
        },
        {
          name: 'filterable',
          type: 'boolean',
          default: 'true',
          description: 'Show a filter input under each header.',
        },
        {
          name: 'filterDebounce',
          type: 'number',
          default: 'auto',
          description:
            'Milliseconds to wait after the last keystroke before filtering. Auto: 150 from 50,000 rows, 0 below. 0 filters on every keystroke.',
        },
        {
          name: 'filterThrottle',
          type: 'number',
          default: '—',
          description:
            'Filter at most once per this many milliseconds while typing, and once more after the last keystroke. Wins over filterDebounce.',
        },
        {
          name: 'height',
          type: 'number',
          default: '300',
          description: 'Body height in px.',
        },
        {
          name: 'headerStyleList',
          type: '{ title?; width?; background?; color?; fontWeight?; fontStyle? }[]',
          default: '[]',
          description: 'Per column: header text, fixed width, header look.',
        },
        {
          name: 'resizable',
          type: 'boolean',
          default: 'true',
          description:
            "Drag a header's right edge to resize the column (at most one update per frame, min 40px). Double-click the edge to fit the text again.",
        },
        {
          name: 'onColumnResize',
          type: '(header, width) => void',
          description: 'Called while a column is dragged, with its new width.',
        },
        {
          name: 'toolbar',
          type: 'boolean',
          default: 'false',
          description:
            'A row above the sheet with Undo and Redo buttons and the history count.',
        },
        {
          name: 'toolbarExtra',
          type: 'ReactNode',
          description: 'More controls at the end of the toolbar.',
        },
        {
          name: 'historyLimit',
          type: 'number',
          default: '50',
          description:
            'How many edits Undo can step back through (N). Snapshots share unchanged rows, so each costs one array of references. Ctrl+Z / Ctrl+Y (Ctrl+Shift+Z) work with or without the toolbar; 0 turns history off.',
        },
        {
          name: 'reorderable',
          type: 'boolean',
          default: 'false',
          description: 'Drag a header onto another to move the column.',
        },
        {
          name: 'onColumnOrderChange',
          type: '(headerList) => void',
          description: 'Called with the new column order.',
        },
      ],
    },
    {
      title: 'Keyboard',
      nameLabel: 'Keys',
      rows: [
        {
          name: 'Arrows / Tab / Home / End / PageUp / PageDown',
          type: 'move',
          description:
            'Move the active cell (Ctrl+Home / Ctrl+End: first / last cell).',
        },
        {
          name: 'Shift + arrows',
          type: 'select',
          description: 'Extend the selection.',
        },
        { name: 'Ctrl + A', type: 'select', description: 'Select all cells.' },
        {
          name: 'Enter / F2 / typing',
          type: 'edit',
          description: 'Edit the active cell; Escape cancels, Enter commits.',
        },
        {
          name: 'Delete / Backspace',
          type: 'edit',
          description: 'Clear the selected cells.',
        },
        {
          name: 'Ctrl + C / X / V',
          type: 'clipboard',
          description:
            'Copy, cut and paste tab-separated blocks (Excel, Google Sheets).',
        },
        {
          name: 'Shift + F10 / Menu key',
          type: 'menu',
          description:
            'Open the right-click menu at the active cell; arrows, Enter, Escape inside it.',
        },
      ],
    },
  ],
};

// ---- Grid -------------------------------------------------------------------

const gridColumns: GridColumn<SimulationRequest>[] = [
  { key: 'requestId', title: 'Request ID', width: 120 },
  { key: 'createUser', title: 'Created By' },
  { key: 'submitDt', title: 'Submitted' },
  { key: 'tech', title: 'Tech', align: 'center' },
  {
    key: 'priority',
    title: 'Priority',
    align: 'right',
    cellStyle: (value) =>
      Number(value) >= 80
        ? { color: 'var(--red)', fontWeight: 600 }
        : undefined,
  },
  { key: 'fromOpeNo', title: 'From Ope No' },
  { key: 'toOpeNo', title: 'To Ope No' },
  { key: 'remark', title: 'Remark', sortable: false },
  ...['option2', 'option3', 'option4', 'option5', 'option6'].map((key) => ({
    key,
    title: key,
  })),
];

function FullGrid() {
  const [data, setData] = useState(() => createSimulationRequests(ROWS));
  const [loading, setLoading] = useState(false);
  const gridRef = useRef<GridHandle<SimulationRequest>>(null);
  function loadMore() {
    setLoading(true);
    // Simulates fetching the next page from a server.
    window.setTimeout(() => {
      setData((rows) => [
        ...rows,
        ...createSimulationRequests(5_000, rows.length),
      ]);
      setLoading(false);
    }, 800);
  }
  return (
    <>
      <Row>
        <Button
          label={tr('Scroll to top')}
          onClick={() => gridRef.current?.scrollToTop()}
        />
        <Button
          outline
          label={tr('Clear filters')}
          onClick={() => gridRef.current?.clearFilters()}
        />
        <Button
          outline
          label={tr('Clear sort')}
          onClick={() => gridRef.current?.clearSort()}
        />
      </Row>
      <Grid<SimulationRequest>
        ref={gridRef}
        reorderable
        selectable
        filterable
        showRowNumber
        showFooter
        fixedColumnCount={1}
        height={360}
        data={data}
        columns={gridColumns}
        onSelect={setData}
        onRowDoubleClick={(row) =>
          notice.info(`${tr('Opened')} ${row.requestId}`)
        }
        hasMore={data.length < 50_000}
        loading={loading}
        onLoadMore={loadMore}
      />
    </>
  );
}

function BasicGrid() {
  const [data] = useState(() => createSimulationRequests(200));
  return (
    <Grid
      height={240}
      data={data}
      columns={['requestId', 'createUser', 'tech', 'priority', 'submitDt']}
    />
  );
}

const headerStyleColumns: GridColumn<SimulationRequest>[] = [
  {
    key: 'requestId',
    title: 'Request ID',
    headerStyle: { fontWeight: 800 },
  },
  {
    key: 'createUser',
    title: 'Created By',
    headerStyle: { background: 'var(--tab-bg-color)', fontWeight: 400 },
  },
  {
    key: 'tech',
    title: 'Tech',
    align: 'center',
    headerStyle: {
      background: 'var(--blue)',
      color: '#ffffff',
      fontWeight: 700,
    },
  },
  {
    key: 'priority',
    title: 'Priority',
    align: 'right',
    headerStyle: { color: 'var(--red)', fontWeight: 700 },
  },
  {
    key: 'remark',
    title: 'Remark',
    headerStyle: {
      fontStyle: 'italic',
      color: 'var(--font-inactive-color)',
    },
  },
];

function HeaderStyleGrid() {
  const [data] = useState(() => createSimulationRequests(200));
  return <Grid height={200} data={data} columns={headerStyleColumns} />;
}

const cellColumns: GridColumn<SimulationRequest>[] = [
  { key: 'requestId', title: 'Request ID' },
  {
    key: 'priority',
    title: 'Priority',
    align: 'right',
    // A light wash by value: the text keeps its normal colour and contrast.
    cellStyle: (value) => {
      const priority = Number(value);
      if (priority >= 80)
        return {
          background: 'color-mix(in srgb, var(--red) 16%, transparent)',
        };
      if (priority >= 50)
        return {
          background: 'color-mix(in srgb, var(--yellow) 18%, transparent)',
        };
      return undefined;
    },
  },
  {
    key: 'status',
    title: 'Status',
    getValue: (row) => {
      if (row.remark === 'urgent') return 'Urgent';
      return row.priority >= 50 ? 'Queued' : 'Done';
    },
    render: (value) => {
      const tones: Record<string, string> = {
        Urgent: 'red',
        Queued: 'yellow',
        Done: 'green',
      };
      return (
        <Tag tone={tones[String(value)] ?? 'neutral'}>{String(value)}</Tag>
      );
    },
  },
  {
    key: 'submitDt',
    title: 'Submitted',
    cellStyle: { fontVariantNumeric: 'tabular-nums' },
  },
  {
    key: 'tech',
    title: 'Tech',
    align: 'center',
    cellStyle: { fontWeight: 700 },
  },
];

function CellStyleGrid() {
  const [data] = useState(() => createSimulationRequests(500));
  return <Grid height={240} data={data} columns={cellColumns} />;
}

function SelectionGrid() {
  const [data, setData] = useState(() => createSimulationRequests(1_000));
  const selected = useMemo(() => data.filter((row) => row.select), [data]);
  return (
    <>
      <Row>
        <Button
          outline
          label={tr('Select urgent')}
          onClick={() =>
            setData((rows) =>
              rows.map((row) =>
                row.remark === 'urgent' ? { ...row, select: true } : row,
              ),
            )
          }
        />
        <Button
          outline
          label={tr('Clear selection')}
          onClick={() =>
            setData((rows) => rows.map((row) => ({ ...row, select: false })))
          }
        />
      </Row>
      <Grid<SimulationRequest>
        selectable
        showFooter
        height={240}
        data={data}
        columns={['requestId', 'createUser', 'tech', 'priority', 'remark']}
        onSelect={(next) => setData(next)}
      />
      <p className="docsHint">
        <L en="Selected: " zh="已選取：" ja="選択：" />
        <code>
          {selected.length
            ? selected
                .slice(0, 5)
                .map((row) => row.requestId)
                .join(', ') + (selected.length > 5 ? ' …' : '')
            : '–'}
        </code>
      </p>
    </>
  );
}

const sortFilterColumns: GridColumn<SimulationRequest>[] = [
  { key: 'requestId', title: 'Request ID' },
  { key: 'createUser', title: 'Created By' },
  {
    key: 'priority',
    title: 'Priority (try >= 80)',
    align: 'right',
    // A custom filter: ">= n", "<= n" or plain text.
    filter: (value, text) => {
      const match = /^\s*(>=|<=|>|<)\s*(\d+)\s*$/.exec(text);
      if (!match) return String(value).includes(text.trim());
      const n = Number(match[2]);
      const v = Number(value);
      if (match[1] === '>=') return v >= n;
      if (match[1] === '<=') return v <= n;
      if (match[1] === '>') return v > n;
      return v < n;
    },
  },
  {
    key: 'tech',
    title: 'Tech (custom order)',
    // A custom sort order: N28 first, then N16, N07, N05.
    compare: (a, b) =>
      ['N28', 'N16', 'N07', 'N05'].indexOf(String(a)) -
      ['N28', 'N16', 'N07', 'N05'].indexOf(String(b)),
  },
  { key: 'remark', title: 'Remark', filterable: false, sortable: false },
];

function SortFilterGrid() {
  const [data] = useState(() => createSimulationRequests(5_000));
  const [log, setLog] = useState('');
  return (
    <>
      <Grid<SimulationRequest>
        filterable
        showFooter
        height={240}
        data={data}
        columns={sortFilterColumns}
        defaultSort={{ key: 'priority', direction: 'descend' }}
        onSortChange={(sort) =>
          setLog(sort ? `sort: ${sort.key} ${sort.direction}` : 'sort: none')
        }
        onFilterChange={(filters) =>
          setLog(`filters: ${JSON.stringify(filters)}`)
        }
      />
      <p className="docsHint">
        <code>
          {log || (
            <L
              en="Click a header, or type in a filter."
              zh="點擊表頭，或在篩選欄輸入文字。"
              ja="ヘッダーをクリックするか、フィルターに入力してください。"
            />
          )}
        </code>
      </p>
    </>
  );
}

const pinnedColumns: GridColumn<SimulationRequest>[] = [
  { key: 'requestId', title: 'Request ID', width: 110, resizable: false },
  { key: 'createUser', title: 'Created By', minWidth: 90, maxWidth: 160 },
  ...simulationRequestHeaderList
    .filter((key) => key !== 'requestId' && key !== 'createUser')
    .map((key) => ({ key, title: key })),
];

function PinnedGrid() {
  const [data] = useState(() => createSimulationRequests(2_000));
  const [striped, setStriped] = useState(true);
  return (
    <>
      <Switch
        label={tr('Striped rows')}
        checked={striped}
        onChange={(checked) => setStriped(checked)}
      />
      <Grid<SimulationRequest>
        showRowNumber
        fixedColumnCount={2}
        striped={striped}
        rowHeight={26}
        height={240}
        data={data}
        columns={pinnedColumns}
      />
    </>
  );
}

function EventsGrid() {
  const [data] = useState(() => createSimulationRequests(300));
  const gridRef = useRef<GridHandle<SimulationRequest>>(null);
  const [target, setTarget] = useState('150');
  return (
    <>
      <Row>
        <Input
          sm={4}
          label={tr('Row')}
          labelPosition="left"
          value={target}
          onChange={setTarget}
          clearable={false}
          addonAfter={
            <Button
              label={tr('Scroll to row')}
              onClick={() => gridRef.current?.scrollToRow(Number(target) || 0)}
            />
          }
        />
        <Button
          outline
          label={tr('Focus grid')}
          onClick={() => gridRef.current?.focus()}
        />
      </Row>
      <Grid<SimulationRequest>
        ref={gridRef}
        height={220}
        data={data}
        columns={['requestId', 'createUser', 'tech', 'priority']}
        onRowClick={(row, index) =>
          notice.info(`${tr('Clicked row')} ${index}: ${row.requestId}`, {
            duration: 1500,
          })
        }
        onRowDoubleClick={(row) =>
          notice.success(`${tr('Opened')} ${row.requestId}`)
        }
      />
    </>
  );
}

function EmptyGrid() {
  const { locale } = useLocale();
  const [loading, setLoading] = useState(false);
  const [customText, setCustomText] = useState(true);
  return (
    <>
      <div className="docsInline">
        <Switch
          label={translate('Loading', locale)}
          checked={loading}
          onChange={(checked) => setLoading(checked)}
        />
        <Switch
          label={translate('Custom emptyText', locale)}
          checked={customText}
          onChange={(checked) => setCustomText(checked)}
        />
      </div>
      <Grid
        showFooter
        height={120}
        data={[]}
        loading={loading}
        columns={['requestId', 'createUser', 'tech']}
        emptyText={
          customText
            ? translate(
                'No requests yet. Submit one from the form above.',
                locale,
              )
            : undefined
        }
      />
    </>
  );
}

function gridRowKey(cell: Element) {
  return cell.getAttribute('data-row');
}

function GridInspector() {
  const [data] = useState(() => createSimulationRequests(ROWS));
  return (
    <VirtualInspector
      total={ROWS}
      columns={gridColumns.length}
      rowHeight={30}
      cellSelector=".vGridBodyCell[data-row]"
      scrollerSelector=".vGridBottomRight"
      rowKey={gridRowKey}
    >
      <Grid<SimulationRequest>
        showRowNumber
        fixedColumnCount={1}
        height={260}
        data={data}
        columns={gridColumns}
      />
    </VirtualInspector>
  );
}

export const gridPage: DocPageData = {
  id: 'grid',
  virtualized:
    'Rows and columns: built on react-virtualized MultiGrid, with overscanRowCount (10) rows and 2 columns rendered past each edge. Sort and filter run on the data; only the visible part of the result is rendered. Scroll with the GridHandle (scrollToRow), not the DOM.',
  title: 'Grid',
  group: 'Data display',
  description:
    'The full data grid: sorting, filtering, row selection, pinned columns, resizable columns, header and cell styles, keyboard navigation and infinite loading, all virtualized. Row hover is one CSS rule, never a re-render.',
  importCode: "import { Grid } from 'basis104';",
  examples: [
    {
      title: 'Basic',
      description:
        'Strings are shorthand for { key }. Click a header to sort; widths fit the content; drag a header edge to resize.',
      code: `<Grid height={240} data={rows} columns={['requestId', 'createUser', 'tech', 'priority', 'submitDt']} />`,
      Demo: BasicGrid,
    },
    {
      title: 'Header styles',
      description:
        'headerStyle on a column styles its header cell: background, color, fontWeight, fontStyle… Any CSS works, theme variables included.',
      code: `const columns = [
  { key: 'requestId', title: 'Request ID', headerStyle: { fontWeight: 800 } },
  { key: 'createUser', title: 'Created By', headerStyle: { background: 'var(--tab-bg-color)', fontWeight: 400 } },
  { key: 'tech', title: 'Tech', align: 'center', headerStyle: { background: 'var(--blue)', color: '#ffffff', fontWeight: 700 } },
  { key: 'priority', title: 'Priority', align: 'right', headerStyle: { color: 'var(--red)', fontWeight: 700 } },
  { key: 'remark', title: 'Remark', headerStyle: { fontStyle: 'italic', color: 'var(--font-inactive-color)' } },
];
<Grid height={200} data={rows} columns={columns} />`,
      Demo: HeaderStyleGrid,
    },
    {
      title: 'Cell styles and custom cells',
      description:
        'cellStyle is a style object, or a function of the value and row (here a light wash by priority). getValue derives a value from the row (it is also used to sort and filter); render draws any content, here a status tag.',
      code: `{
  key: 'priority',
  align: 'right',
  cellStyle: (value) =>
    Number(value) >= 80
      ? { background: 'color-mix(in srgb, var(--red) 16%, transparent)' }
      : undefined,
},
{
  key: 'status',
  getValue: (row) => (row.remark === 'urgent' ? 'Urgent' : row.priority >= 50 ? 'Queued' : 'Done'),
  render: (value) => <Tag tone={tones[value]}>{value}</Tag>,
},
{ key: 'tech', align: 'center', cellStyle: { fontWeight: 700 } },`,
      Demo: CellStyleGrid,
    },
    {
      title: 'Row selection',
      description:
        'selectable adds a checkbox column. Click a checkbox (Shift-click for a range), press Space on the active row, or Ctrl+A for all rows in view; the header checkbox selects everything shown. The flag lives in the data (row.select), so it survives scrolling, sorting and filtering, and code can set it too.',
      code: `const [data, setData] = useState(rows);
<Grid selectable showFooter data={data} columns={columns} onSelect={(next) => setData(next)} />

// Select from code: update the flag in the data.
setData((rows) => rows.map((row) => (row.remark === 'urgent' ? { ...row, select: true } : row)));`,
      Demo: SelectionGrid,
    },
    {
      title: 'Sorting and filtering',
      description:
        'defaultSort sets the first sort; a header click cycles ascending, descending, none. filterable adds a filter row; each column can bring its own filter (here ">= 80" on Priority) and compare (a custom order on Tech), or opt out.',
      code: `{
  key: 'priority',
  filter: (value, text) => /* ">= 80", "< 20" or plain text */,
},
{
  key: 'tech',
  compare: (a, b) => order.indexOf(a) - order.indexOf(b),
},
{ key: 'remark', filterable: false, sortable: false },

<Grid
  filterable
  showFooter
  data={rows}
  columns={columns}
  defaultSort={{ key: 'priority', direction: 'descend' }}
  onSortChange={(sort) => …}
  onFilterChange={(filters) => …}
/>`,
      Demo: SortFilterGrid,
    },
    {
      title: 'Pinned columns, row numbers, sizes',
      description:
        'fixedColumnCount pins columns on the left (here two, after the row numbers). width, minWidth and maxWidth set or limit a column; resizable: false locks it. rowHeight makes rows denser; striped can be turned off.',
      code: `const columns = [
  { key: 'requestId', width: 110, resizable: false },
  { key: 'createUser', minWidth: 90, maxWidth: 160 },
  …
];
<Grid showRowNumber fixedColumnCount={2} striped={striped} rowHeight={26} height={240} data={rows} columns={columns} />`,
      Demo: PinnedGrid,
    },
    {
      title: 'Row events and the handle',
      description:
        'onRowClick and onRowDoubleClick (Enter on the active row does the same). The ref gives scrollToRow, scrollToTop, focus, clearFilters, clearSort, getVisibleRows and getSelectedRows.',
      code: `const gridRef = useRef<GridHandle<Row>>(null);
<Grid
  ref={gridRef}
  data={rows}
  columns={columns}
  onRowClick={(row, index) => …}
  onRowDoubleClick={(row) => …}
/>
gridRef.current?.scrollToRow(150);`,
      Demo: EventsGrid,
    },
    {
      title: 'Empty and loading',
      description:
        'The message covers the whole body, not one cell. Without emptyText the built-in text follows the language setting (No data, or No matching rows when a filter hides everything); loading shows the loading text in its place.',
      code: `<Grid showFooter data={[]} loading={loading} columns={columns} emptyText="No requests yet." />`,
      Demo: EmptyGrid,
    },
    {
      title: 'All features, 100,000 rows',
      description:
        'Selection, filters, a pinned column, row numbers, a footer, a cell style, draggable headers (reorderable) and infinite loading up to 50,000 rows. Double-click a row.',
      code: `<Grid
  ref={gridRef}
  reorderable
  selectable
  filterable
  showRowNumber
  showFooter
  fixedColumnCount={1}
  height={360}
  data={data}
  columns={columns}
  onSelect={setData}
  onRowDoubleClick={(row) => notice.info(\`Opened \${row.requestId}\`)}
  hasMore={data.length < 50_000}
  loading={loading}
  onLoadMore={loadMore}
/>`,
      Demo: FullGrid,
    },
    {
      title: 'Stress test: millions of rows',
      description:
        'Nothing runs until you press a button. Generate 100,000, 1,000,000 or 3,000,000 rows, then time the first render, a sort over every row, and a scroll from the first row to the last, frame by frame. The DOM keeps the same few hundred cells whatever the row count.',
      code: `<Grid data={rows /* 3,000,000 */} columns={columns} height={320} sort={sort} onSortChange={setSort} showFooter />`,
      Demo: GridStressTest,
    },
  ],
  extra: (
    <UnderTheHood
      facts={[
        { label: 'Built on', value: <code>react-virtualized MultiGrid</code> },
        { label: 'Virtualized', value: 'Rows and columns' },
        { label: 'Overscan', value: '10 rows, 2 columns per edge' },
        {
          label: 'Row height',
          value:
            'Fixed: rowHeight (30px here), or from data-size and data-density',
        },
        { label: 'Column widths', value: 'Canvas, sampled rows' },
        { label: 'Hover', value: 'One generated CSS rule' },
      ]}
      notes={[
        'MultiGrid is four grids: the pinned corner, the pinned header row, the pinned columns and the body. Only the body scrolls both ways; the others follow it on one axis.',
        'Sorting and filtering produce a list of row indexes (the view); the data array itself is never copied or reordered, and the grid renders only the visible part of the view.',
        'Row hover writes one CSS rule for the hovered row number instead of setting state, so moving the mouse re-renders no cells.',
        'Cells carry data-row; clicks and double-clicks are handled once on the container (event delegation), so no cell has handlers of its own.',
        'onLoadMore fires when the last rendered row comes within loadMoreThreshold rows of the end; the loader row is part of the grid, so the scrollbar already has room for it.',
      ]}
    >
      <GridInspector />
    </UnderTheHood>
  ),
  api: [
    {
      title: 'Grid props',
      rows: [
        { name: 'data', type: 'T[]', default: '[]', description: 'Rows.' },
        {
          name: 'columns',
          type: '(GridColumn<T> | string)[]',
          description: 'Column definitions; a string is shorthand for { key }.',
        },
        {
          name: 'height',
          type: 'number',
          default: '300',
          description: 'Body height in px (headers and footer are extra).',
        },
        {
          name: 'rowHeight / headerHeight',
          type: 'number',
          default: '30',
          description: 'Row and header heights in px.',
        },
        {
          name: 'striped',
          type: 'boolean',
          default: 'true',
          description: 'Alternate row background.',
        },
        {
          name: 'filterable',
          type: 'boolean',
          default: 'false',
          description: 'Filter input under each header.',
        },
        {
          name: 'filterDebounce',
          type: 'number',
          default: 'auto',
          description:
            'Milliseconds to wait after the last keystroke before filtering. Auto: 150 from 50,000 rows, 0 below. 0 filters on every keystroke.',
        },
        {
          name: 'filterThrottle',
          type: 'number',
          default: '—',
          description:
            'Filter at most once per this many milliseconds while typing, and once more after the last keystroke. Wins over filterDebounce.',
        },
        {
          name: 'selectable',
          type: 'boolean',
          default: 'false',
          description:
            'Checkbox column; selection is stored in row[selectKey].',
        },
        {
          name: 'selectKey',
          type: 'string',
          default: "'select'",
          description: 'Row field that holds the selection.',
        },
        {
          name: 'onSelect',
          type: '(data: T[], selected: T[]) => void',
          description:
            'Whole data set with updated flags, and the selected rows.',
        },
        {
          name: 'showRowNumber',
          type: 'boolean',
          default: 'false',
          description: 'Row number column.',
        },
        {
          name: 'fixedColumnCount',
          type: 'number',
          default: '0',
          description: 'Data columns pinned on the left.',
        },
        {
          name: 'showFooter',
          type: 'boolean',
          default: 'false',
          description: 'Row counts, selection count, clear buttons.',
        },
        {
          name: 'sort / defaultSort',
          type: 'SortState | null',
          description: 'Controlled / initial sort.',
        },
        {
          name: 'onSortChange',
          type: '(sort) => void',
          description: 'Sort changed.',
        },
        {
          name: 'onFilterChange',
          type: '(filters: Record<string, string>) => void',
          description: 'Filters changed.',
        },
        {
          name: 'onRowClick / onRowDoubleClick',
          type: '(row: T, index: number) => void',
          description: 'Row events (double-click also on Enter).',
        },
        {
          name: 'hasMore / loading / onLoadMore',
          type: 'boolean / boolean / () => void',
          description:
            'Infinite loading: onLoadMore fires near the end while hasMore.',
        },
        {
          name: 'loadMoreThreshold',
          type: 'number',
          default: '10',
          description: 'Rows from the end that trigger onLoadMore.',
        },
        {
          name: 'overscanRowCount',
          type: 'number',
          default: '10',
          description: 'Rows rendered outside the view.',
        },
        {
          name: 'emptyText',
          type: 'ReactNode',
          description: 'Shown when there are no rows.',
        },
        {
          name: 'reorderable',
          type: 'boolean',
          default: 'false',
          description:
            'Drag a header onto another to move the column; widths, sorting and filters follow it.',
        },
        {
          name: 'onColumnOrderChange',
          type: '(keys) => void',
          description: 'Called with the column keys in their new order.',
        },
        {
          name: 'ref',
          type: 'Ref<GridHandle<T>>',
          description: 'Imperative methods, below.',
        },
      ],
    },
    {
      title: 'GridColumn',
      nameLabel: 'Field',
      rows: [
        {
          name: 'key',
          type: 'string',
          required: true,
          description: 'Row field.',
        },
        {
          name: 'title',
          type: 'ReactNode',
          default: 'key',
          description: 'Header.',
        },
        {
          name: 'width / minWidth / maxWidth',
          type: 'number',
          description:
            'Fixed starting width and limits; measured from the content otherwise.',
        },
        {
          name: 'align',
          type: "'left' | 'center' | 'right'",
          default: "'left'",
          description: 'Cell alignment.',
        },
        {
          name: 'sortable / filterable / resizable',
          type: 'boolean',
          default: 'true',
          description: 'Per-column features.',
        },
        {
          name: 'headerStyle',
          type: 'CSSProperties',
          description: 'Header cell style: background, color, fontWeight…',
        },
        {
          name: 'cellStyle',
          type: 'CSSProperties | (value, row) => CSSProperties',
          description: 'Body cell style, fixed or per cell.',
        },
        {
          name: 'getValue',
          type: '(row) => unknown',
          description: 'Value for display, sorting and filtering.',
        },
        {
          name: 'render',
          type: '(value, row, index) => ReactNode',
          description: 'Custom cell content.',
        },
        {
          name: 'compare',
          type: '(a, b) => number',
          description: 'Custom sort order.',
        },
        {
          name: 'filter',
          type: '(value, text, row) => boolean',
          description: 'Custom filter.',
        },
      ],
    },
    {
      title: 'GridHandle (ref)',
      nameLabel: 'Method',
      rows: [
        {
          name: 'scrollToRow(viewIndex)',
          type: '=> void',
          description: 'Scroll a row of the current view into sight.',
        },
        {
          name: 'scrollToTop()',
          type: '=> void',
          description: 'Scroll to the first row.',
        },
        {
          name: 'clearFilters() / clearSort()',
          type: '=> void',
          description: 'Reset filters or sort.',
        },
        {
          name: 'getVisibleRows() / getSelectedRows()',
          type: '=> T[]',
          description: 'Rows after filtering and sorting / selected rows.',
        },
        {
          name: 'focus()',
          type: '=> void',
          description: 'Focus the grid for keyboard use.',
        },
      ],
    },
    {
      title: 'Keyboard',
      nameLabel: 'Keys',
      rows: [
        {
          name: 'Up / Down / PageUp / PageDown / Home / End',
          type: 'move',
          description: 'Move the active row.',
        },
        {
          name: 'Space',
          type: 'select',
          description: 'Toggle the active row (Shift: range).',
        },
        {
          name: 'Ctrl + A',
          type: 'select',
          description: 'Select all rows in view.',
        },
        {
          name: 'Enter',
          type: 'open',
          description: 'Same as double-clicking the active row.',
        },
        { name: 'Escape', type: 'move', description: 'Clear the active row.' },
      ],
    },
  ],
};
