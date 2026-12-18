import type { Locale } from 'components';
import type { BenchKey } from './pressFeedback';
import type { PressBenchResults } from './benchResults';

export interface BenchTexts {
  run: string;
  running: string;
  runAgain: string;
  meta: (runs: number) => string;
  names: Record<BenchKey, string>;
  slower: (ratio: string) => string;
  /** The headline: how many times less work than the React-state way. */
  headline: (ratio: string) => string;
  /** After the number, in the same colour: "faster". */
  headlineUnit: string;
  headlineNote: string;
  note: string;
}

export const benchTextsEn: BenchTexts = {
  run: 'Run benchmark',
  running: 'Running…',
  runAgain: 'Run again',
  meta: (runs) =>
    `300 buttons · 60 presses × 5 rounds · average of ${runs} run${runs > 1 ? 's' : ''}`,
  names: {
    react: 'React state → re-render',
    layout: 'Size change → layout',
    fromNone: 'transform from none',
    transform: 'transform from scale(1)',
  },
  slower: (ratio) => `${ratio}× slower`,
  headline: (ratio) => `${ratio}×`,
  headlineUnit: 'faster',
  headlineNote: 'less work per press than a React-state press effect',
  note: 'Time per press and release on this device, counting script, style and layout (forced by reading a size). Paint and composite run later and are not counted, so the real gap is larger: a layout change also repaints the button and its neighbours. Development builds of React are several times slower than production builds.',
};

export type HighlightKey =
  | 'performance'
  | 'virtual'
  | 'reading'
  | 'keyboard'
  | 'native'
  | 'themes'
  | 'devices'
  | 'typed';

export type NativeRowId =
  | 'button'
  | 'input'
  | 'check'
  | 'radio'
  | 'slider'
  | 'modal'
  | 'accordion'
  | 'popover'
  | 'nav'
  | 'dropdown'
  | 'grid';

export interface OverviewText {
  /** Lines of the page lead; each line after the first starts on a new line. */
  lead: string[];
  highlightsTitle: string;
  highlights: Record<HighlightKey, { title: string; text: string }>;
  perfTitle: string;
  perfText: string;
  pressChartTitle: string;
  bench: BenchTexts;
  benchSource: (results: PressBenchResults) => string;
  benchRunYourself: string;
  domChartTitle: string;
  stressTitle: string;
  stressText: string;
  stressHeaders: [string, string, string, string, string];
  stressSource: (date: string) => string;
  stressRunYourself: string;
  timingTitle: string;
  timingText: string;
  timingPoints: { title: string; text: string }[];
  densityTitle: string;
  densityText: string;
  densityPoints: { title: string; text: string }[];
  domChartText: string;
  /** Under the DOM chart's multiple: what it measures. */
  domHeadline: string;
  /** After the DOM multiple: "fewer". */
  domHeadlineUnit: string;
  domRows: { all: string; virtual: string };
  domUnit: string;
  domNote: string;
  virtualTitle: string;
  virtualText: string;
  figure: { notInDom: string; inView: string; overscan: string; row: string };
  virtualConcepts: { title: string; text: string }[];
  virtualComponentsTitle: string;
  virtualComponentsText: string;
  virtualTableHead: [string, string, string, string];
  virtualRows: Record<
    'grid' | 'excel' | 'table' | 'dropdown',
    [string, string]
  >;
  usingTitle: string;
  devicesTitle: string;
  devicesText: string;
  devicesPoints: { title: string; text: string }[];
  typedTitle: string;
  typedText: string;
  typedPoints: { title: string; text: string }[];
  readingTitle: string;
  readingText: string;
  readingPoints: { title: string; text: string }[];
  keyboardTitle: string;
  keyboardText: string;
  keyboardHead: [string, string];
  keyboardRows: {
    component: string;
    id: string;
    keys: string[][];
    what: string;
  }[];
  operationPoints: { title: string; text: string }[];
  nativeTitle: string;
  nativeText: string;
  nativeHead: [string, string, string];
  /** What each component gets from its native element, by row id. */
  nativeNotes: Record<NativeRowId, string>;
  nativePoints: { title: string; text: string }[];
  nameTitle: string;
  nameParagraphs: string[];
  usageTitle: string;
  usageText: string;
}

const keys = {
  arrows: ['←', '↑', '→', '↓'],
};

const en: OverviewText = {
  lead: [
    'It began as a shared, high-performance table library for internal company systems, built to edit tens of thousands of rows, and grew to cover every component. A React UI library built on the basics: every component is small, compact and efficient, and these ideas come first from the start of the design. Read comfortably, work from the keyboard, and keep millions of rows smooth.',
    'People using factory systems do not need a flashy interface or showy interactions. They need a screen full of dense information, and high performance.',
  ],
  highlightsTitle: 'Highlights',
  highlights: {
    performance: {
      title: 'Performance first',
      text: 'Visual states live in CSS. A press is a transform, not a render: no React work, no layout. Measured results below.',
    },
    virtual: {
      title: 'Virtualized data',
      text: 'Grid, Excel, Table and Dropdown render only what is on screen. 100,000 rows cost about as much as 15.',
    },
    reading: {
      title: 'Easy to read',
      text: 'High contrast in both light and dark, switching with the system. Aligned numbers, labels that wrap instead of being cut, ten text sizes.',
    },
    keyboard: {
      title: 'Easy to operate',
      text: 'Every component works from the keyboard: arrows, Home/End, Page Up/Down, Escape, shortcuts. Focus is always visible.',
    },
    native: {
      title: 'Aligned with native accessibility',
      text: "Built on the browser's own accessible elements (button, input, dialog, details, popover, range). Design and experience stand on the side of the person using the browser.",
    },
    themes: {
      title: 'Themes, sizes, languages',
      text: 'Several built-in themes, or 100% your own look through CSS variables; × light/dark/auto, ten sizes, five densities, English, 繁體中文 and 日本語. Switching any of them re-renders nothing.',
    },
    devices: {
      title: 'Works on phones and tablets',
      text: 'Built for desktop ERP, CMS and factory systems, not mobile-first, yet it still works on phones and tablets: pointer events for touch and pen, touch scrolling in virtualized lists, popovers kept inside the screen, a bottom navbar.',
    },
    typed: {
      title: 'Fully typed',
      text: 'Written in TypeScript. Every component exports its props types, Grid<T> types your rows, and the editor completes props and catches mistakes before they run.',
    },
  },
  perfTitle: 'Performance, measured',
  perfText:
    'Measured beforehand and averaged, so reading this page runs nothing. The first chart is the press feedback of a button (see Button for how it works); the second is the DOM a 100,000-row grid needs with and without virtualization.',
  pressChartTitle: 'Press feedback: time per press',
  bench: benchTextsEn,
  benchSource: (r) =>
    `Average of ${r.runs} runs (${r.buttons} buttons, ${r.presses} presses × ${r.rounds} rounds each), ${r.environment}, measured ${r.date}. Script, style and layout only; paint is not counted, so the real gap is larger.`,
  benchRunYourself: 'Run the benchmark on your own device (Button page) →',
  stressTitle: 'Proof: millions of rows in one Grid',
  stressText:
    'The Grid stress test, run on a production build. The time to show the first rows hardly grows with the data, a sort over every row is a radix sort on precomputed keys, and scrolling keeps the same 132 cells in the DOM at every size. Scrolling here is the worst case: one whole screen per frame, from the first row to the last.',
  stressHeaders: [
    'Rows',
    'First render',
    'Sort (all rows)',
    'Scroll',
    'Cells in the DOM',
  ],
  stressSource: (date) =>
    `Chrome, Windows 10, production build, measured on ${date}. Nothing here runs on your device.`,
  stressRunYourself: 'Run the stress test on your own device (Grid page) →',
  timingTitle: 'Filtering millions of rows: debounce and throttle',
  timingText:
    'Typing a filter over a million rows must not filter a million rows per letter. Grid, Table and Excel debounce or throttle the filter text, then apply it in a low-priority render, so the input never waits for the rows.',
  timingPoints: [
    {
      title: 'Automatic on large data',
      text: 'From 50,000 rows, filter text waits 150 ms after the last keystroke. Below that it filters at once. No setting needed.',
    },
    {
      title: 'Debounce, your way',
      text: 'filterDebounce={300} waits longer; filterDebounce={0} filters on every keystroke.',
    },
    {
      title: 'Or throttle',
      text: 'filterThrottle={200} updates the rows at most every 200 ms while typing, and once more after the last key, for live results without the flood.',
    },
    {
      title: 'The input never blocks',
      text: 'The timed value goes through useDeferredValue, so React can drop a stale filter pass when a newer one arrives. The same hook, useTimedValue, is exported for your own inputs.',
    },
  ],
  densityTitle: 'Density: compact by default, down to 0 px',
  densityText:
    'Systems that want more on screen choose a tighter density; one attribute, data-density, changes every gap, padding and row height, on the whole page or on one area.',
  densityPoints: [
    {
      title: 'Compact is the default',
      text: 'Out of the box, rows are 26 px at the medium size: dense enough for ERP screens, still easy to read.',
    },
    {
      title: 'Two steps roomier',
      text: 'comfortable and spacious, for forms and screens that are read more than scanned.',
    },
    {
      title: 'Down to 0–1 px',
      text: 'dense and tight shrink every gap toward a single pixel; tight also squares off the corners so small text is never clipped by a curve.',
    },
    {
      title: 'Pure CSS',
      text: 'Every spacing is a --space-N token multiplied by --density. Switching re-renders nothing; virtualized rows re-measure their height once.',
    },
  ],
  domChartTitle: 'Cells in the DOM: 100,000 rows × 10 columns',
  domHeadlineUnit: 'fewer',
  domHeadline:
    'fewer cells in the DOM than rendering every row, wherever you scroll',
  domChartText:
    'A grid 360px tall with 30px rows shows 12 rows; with 10 rows of overscan on each side and 2 extra columns, about 32 rows × 10 columns exist at any time, wherever you scroll.',
  domRows: {
    all: 'Every row rendered',
    virtual: 'basis104 Grid (virtualized)',
  },
  domUnit: 'cells',
  domNote:
    'Computed from the grid settings (rows in view + overscan) × columns. Open the Grid page to watch the live count while scrolling.',
  virtualTitle: 'Virtualization',
  virtualText:
    'Long lists are where most UI time goes: 100,000 rows × 10 columns is 1,000,000 DOM nodes to create, lay out and paint. Virtualized components render only what is on screen, so their cost depends on the size of the viewport, not on the amount of data. Scrolling changes which rows are rendered, not how many.',
  figure: {
    notInDom: 'Not in the DOM',
    inView: 'Rendered · in view',
    overscan: 'Rendered · overscan',
    row: 'row',
  },
  virtualConcepts: [
    {
      title: 'Only the window is rendered',
      text: 'A spacer as tall as all rows (rowCount × rowHeight) gives the real scrollbar. Only the rows inside the viewport, plus a few overscan rows, exist in the DOM; they are absolutely positioned at index × rowHeight.',
    },
    {
      title: 'Fixed row height',
      text: 'Because every row has the same height, the visible range is plain arithmetic: first = floor(scrollTop / rowHeight). Nothing is measured while scrolling.',
    },
    {
      title: 'Overscan',
      text: 'A few extra rows are rendered above and below the viewport, so fast scrolling does not flash blank space. More overscan is smoother but renders more cells per frame.',
    },
    {
      title: 'Size from the parent',
      text: 'AutoSizer reads the width of the parent element; the height is a prop. A virtualized component inside a hidden or zero-width parent renders no rows until it gets a size.',
    },
    {
      title: 'Measure without rendering',
      text: 'Column widths are measured with canvas measureText on a sample of rows. Measuring by rendering cells would render every row (7.7 s at 15,000 rows; canvas takes 0.2 s).',
    },
    {
      title: 'Rows are recycled',
      text: 'Rows that leave the window are unmounted. Keep state in your data, not inside a cell. Copy, paste and selection work on the data, not the DOM.',
    },
    {
      title: 'An index, not a copy',
      text: 'Sorting and filtering build one array of row positions; the rows themselves are never copied or moved. A sort over 1,000,000 rows reorders numbers, and the cells read data[index].',
    },
    {
      title: 'Scaled for millions',
      text: 'A browser cannot draw an element taller than about 16.7 million px. Past that, scroll positions are scaled into the limit, so 3,000,000 rows (90 million px) still scroll from the first row to the last.',
    },
  ],
  virtualComponentsTitle: 'Virtualized components',
  virtualComponentsText:
    'Built on react-virtualized and marked V in the sidebar. Each page has an "Under the hood" section with a live DOM counter. Other components are meant for short content and render everything.',
  virtualTableHead: ['Component', 'Built on', 'Virtualized', 'Notes'],
  virtualRows: {
    grid: [
      'Rows and columns',
      'Pinned header and columns; sort, filter and infinite loading on the data.',
    ],
    excel: [
      'Rows and columns',
      'Header, row numbers and body scroll together; canvas-measured column widths.',
    ],
    table: ['Rows', 'Read-only list; column resize changes widths only.'],
    dropdown: [
      'Options',
      'Menu rows sized from the current data-size; filtering runs on the options array.',
    ],
  },
  usingTitle: 'Using them well',
  devicesTitle: 'Works on phones and tablets',
  devicesText:
    'basis104 is made for desktop ERP, CMS and factory systems, where screens are wide and data is dense. It is not mobile-first, but the same components still work on a phone or a tablet.',
  devicesPoints: [
    {
      title: 'Touch and pen',
      text: 'Sliders are native range inputs, and column resizing uses pointer events with pointer capture, so a finger or a pen works like a mouse.',
    },
    {
      title: 'Touch scrolling',
      text: 'Virtualized lists scroll with native momentum; only the rows in view are in the DOM on a phone too.',
    },
    {
      title: 'Kept on screen',
      text: 'Menus, tooltips and the date picker flip to the side that fits and stay inside a narrow window.',
    },
    {
      title: 'Mobile pieces',
      text: 'A rounded bottom navbar (stacked icons, full width), back-link breadcrumbs and a compact pagination for narrow screens.',
    },
  ],
  typedTitle: 'Fully typed',
  typedText:
    'Written in TypeScript from end to end. The editor completes every prop, shows its documentation and flags a wrong value before the code runs.',
  typedPoints: [
    {
      title: 'Props types exported',
      text: 'Each component exports its props and option types (ButtonColor, MenuItem, GridColumn, TabItem…), so wrappers stay typed.',
    },
    {
      title: 'Your rows, typed',
      text: 'Grid<T> passes your row type to getValue, render, cellStyle, filter and the row events, so a misspelt field is a compile error.',
    },
    {
      title: 'Typed handles',
      text: 'Refs give typed handles (GridHandle: scrollToRow, getSelectedRows…), not raw DOM nodes.',
    },
    {
      title: 'Strict mode',
      text: 'The library compiles under strict TypeScript, so nullable values and missing cases are handled inside, not left to you.',
    },
  ],
  readingTitle: 'Easy to read',
  readingText:
    'An interface you look at all day should be quiet. basis104 keeps colour for meaning and lets the text carry the page.',
  readingPoints: [
    {
      title: 'High contrast, light or dark',
      text: 'Two complete schemes, both tuned for high contrast: text, borders and states stay easy to tell apart in light and in dark. auto follows the system, so each person gets the look they prefer.',
    },
    {
      title: 'Aligned numbers',
      text: 'Values, pages, dates and counters use tabular figures, so columns of numbers line up.',
    },
    {
      title: 'Nothing cut off',
      text: 'Inline labels wrap at spaces instead of ending in an ellipsis; menus measure their rows so no text is clipped.',
    },
    {
      title: 'No motion',
      text: 'No transitions. The few indicators that move (spinner, progress) stop or slow down for prefers-reduced-motion.',
    },
    {
      title: 'Your size',
      text: 'Ten text sizes from 11 to 20px, for the whole page or one region; padding and grid text follow.',
    },
    {
      title: 'Your language',
      text: 'Built-in texts, aria labels and calendar names in English, Traditional Chinese and Japanese.',
    },
    {
      title: 'Text stays readable on states',
      text: 'Hover, selected rows and selected options keep the normal text colour on their fill, so a highlighted row reads like any other.',
    },
    {
      title: 'Never colour alone',
      text: 'Status always comes with an icon or a word (notices, messages, required *), and the selected tab is also bold, so meaning survives colour blindness and grey print.',
    },
  ],
  keyboardTitle: 'Easy to operate',
  keyboardText:
    'The mouse is optional. Every component is reachable with Tab and driven with the keys below; the focus ring shows only for keyboard use (:focus-visible).',
  keyboardHead: ['Component', 'Keys'],
  keyboardRows: [
    {
      component: 'Grid',
      id: 'grid',
      keys: [
        ['↑', '↓'],
        ['PgUp', 'PgDn'],
        ['Home', 'End'],
        ['Space'],
        ['Ctrl', 'A'],
        ['Enter'],
        ['Esc'],
      ],
      what: 'Move, select rows, open',
    },
    {
      component: 'Excel',
      id: 'excel',
      keys: [
        keys.arrows,
        ['Shift', '→'],
        ['F2'],
        ['Del'],
        ['Ctrl', 'C'],
        ['Ctrl', 'V'],
        ['Shift', 'F10'],
      ],
      what: 'Move, select ranges, edit, copy/paste, context menu',
    },
    {
      component: 'Calendar / DatePicker',
      id: 'calendar',
      keys: [
        keys.arrows,
        ['PgUp', 'PgDn'],
        ['Shift', 'PgUp'],
        ['Home', 'End'],
        ['↓'],
      ],
      what: 'Days, months, years; ↓ opens the picker',
    },
    {
      component: 'Dropdown',
      id: 'dropdown',
      keys: [['↑', '↓'], ['Enter'], ['Esc'], ['Tab']],
      what: 'Choose, type to filter',
    },
    {
      component: 'Menu / SplitButton',
      id: 'menu',
      keys: [['↑', '↓'], ['Home', 'End'], ['Enter'], ['Esc']],
      what: 'Choose an action',
    },
    {
      component: 'TabBar',
      id: 'tabbar',
      keys: [
        ['←', '→'],
        ['Home', 'End'],
      ],
      what: 'Switch tabs (↑ ↓ when vertical)',
    },
    {
      component: 'Slider',
      id: 'slider',
      keys: [keys.arrows, ['PgUp', 'PgDn'], ['Home', 'End']],
      what: 'Change the value by step',
    },
    {
      component: 'Modal',
      id: 'modal',
      keys: [['Esc'], ['Tab']],
      what: 'Close; focus stays inside',
    },
    {
      component: 'Input',
      id: 'input',
      keys: [['Enter']],
      what: 'onPressEnter; the password eye is a button',
    },
  ],
  operationPoints: [
    {
      title: 'Spreadsheet habits',
      text: 'Excel copies and pastes tab-separated blocks with Microsoft Excel and Google Sheets, and opens its menu with right-click or Shift+F10.',
    },
    {
      title: 'Dense forms',
      text: 'Inline labels, built-in and joined buttons, shortcut hints (Kbd), typed dates.',
    },
    {
      title: 'Big targets',
      text: 'Whole rows, labels and menu items are clickable; a single slider jumps to where you click.',
    },
  ],
  nativeTitle: 'Aligned with native accessibility',
  nativeText:
    'Where the browser already has an element for the job, basis104 uses it instead of rebuilding it from divs. Screen readers, keyboard focus, form submission and browser settings then work the way people already know, with no extra code in the library or in your app.',
  nativeHead: ['Component', 'Built on', 'What it brings'],
  nativeNotes: {
    button:
      'Enter and Space, focus, disabled and form submission from the browser.',
    input:
      'Labels, autofill and the phone keyboard for the value type; errors are announced with role="alert".',
    check:
      'Checked state and keyboard from the browser; Switch adds role="switch" so it is read as on or off.',
    radio: 'The legend names the group; arrow keys move between options.',
    slider:
      'Arrow, Page and Home/End keys, touch and pen, and the value read aloud.',
    modal:
      'showModal() puts it in the top layer and makes the page behind inert; Escape closes it.',
    accordion:
      'Opens with Enter or Space and is read as expanded or collapsed.',
    popover:
      'Above every other layer without z-index; click outside or Escape closes the menus.',
    nav: 'A navigation landmark; the current page is marked with aria-current.',
    dropdown:
      'No native element fits a filterable select, so ARIA: the highlighted option is read while focus stays in the field.',
    grid: 'No native element fits a virtualized grid, so ARIA: grid roles, aria-sort on sorted columns, and the row count announced.',
  },
  nativePoints: [
    {
      title: 'Less code, fewer bugs',
      text: 'Focus, key handling and screen-reader names come from the browser, which has handled them for years. The library keeps only what the browser does not do.',
    },
    {
      title: 'Top layer, not z-index',
      text: "Modal, Menu, Tooltip, DatePicker and Notice open in the browser's top layer, so no container, overflow or z-index can hide or clip them.",
    },
    {
      title: 'ARIA only where HTML has nothing',
      text: 'Roles and aria states are added only to what has no native element: listbox, grid, tablist, menu. A native element is never covered with a role.',
    },
    {
      title: "The browser's settings win",
      text: 'Text size, light or dark, and reduced motion follow what the person set in the browser or the system.',
    },
  ],
  nameTitle: 'About the name',
  nameParagraphs: [
    'basis104 takes its name from Oriana Thomson in A Certain Magical Index. Basis104 is her magic name: a magician who puts the basics first and can do a bit of everything, the one who carries the foundation.',
    'Her grimoire is the Shorthand, a ring of word cards with one spell on each card. This library is meant to be used the same way: each component is one plain card, quick to pull out, and together they cover almost any screen.',
  ],
  usageTitle: 'Usage',
  usageText:
    'Import the styles once, put data-theme and data-scheme on body and data-size on the app root (or on any element, for a region), and wrap the app in LocaleProvider for Chinese or Japanese texts.',
};

const zhTW: OverviewText = {
  lead: [
    '原本是為公司內部系統開發、數萬筆資料編輯所需的高效表格共用庫，後來延伸至所有元件。以「基礎」為核心的 React UI 庫：每個元件都小巧、排列緊密、注重效能。這些概念從設計開始就放在第一位。閱讀舒服、鍵盤就能操作，數百萬筆資料也一樣順暢。',
    '工廠系統使用者不需要華麗的介面和互動體驗，需要一個畫面內充滿密集資訊，還有高效能。',
  ],
  highlightsTitle: '亮點',
  highlights: {
    performance: {
      title: '效能優先',
      text: '視覺狀態交給 CSS。按下按鈕是 transform，不是重新渲染：沒有 React 工作、沒有重新排版。實測結果在下方。',
    },
    virtual: {
      title: '虛擬化資料',
      text: 'Grid、Excel、Table、Dropdown 只渲染畫面上看得到的部分。100,000 筆的成本和 15 筆差不多。',
    },
    reading: {
      title: '閱讀友善',
      text: '亮色與暗色兩套都是高對比、高辨識度的配色，可自動跟隨系統切換。數字對齊、標籤換行而不截斷、十種字級。',
    },
    keyboard: {
      title: '操作友善',
      text: '每個元件都能用鍵盤操作：方向鍵、Home/End、Page Up/Down、Esc、快捷鍵。焦點永遠看得見。',
    },
    native: {
      title: '向原生無障礙設計靠齊',
      text: '以瀏覽器原生的無障礙元素為基礎（button、input、dialog、details、popover、range），設計與體驗都站在瀏覽器用戶那一邊。',
    },
    themes: {
      title: '主題、尺寸、語系',
      text: '多種內建主題，或透過 CSS 變數 100% 自訂樣式；搭配亮/暗/跟隨系統、十種尺寸、五種密度、English、繁體中文、日本語。切換任何一項都不會重新渲染。',
    },
    devices: {
      title: '手機平板也友善',
      text: '主要對象是電腦上使用的 ERP、CMS、工廠系統，並非 mobile-first，但仍支援手機與平板：以 pointer events 支援觸控與觸控筆、虛擬化清單可觸控捲動、彈出層不會超出畫面，也有手機底部導覽列。',
    },
    typed: {
      title: '完整 TypeScript 型別',
      text: '以 TypeScript 撰寫，每個元件都匯出 props 型別，Grid<T> 會套用你的資料列型別；編輯器能自動補完 props，錯誤在執行前就會被抓出來。',
    },
  },
  perfTitle: '效能實測',
  perfText:
    '以下是預先實測後取平均的結果，閱讀這一頁不會執行任何測試。第一張圖是按鈕的按壓回饋（原理請看 Button 頁）；第二張是 100,000 筆的表格有無虛擬化時需要的 DOM 數量。',
  pressChartTitle: '按壓回饋：每次按壓的耗時',
  bench: {
    run: '執行測試',
    running: '測試中…',
    runAgain: '再測一次',
    meta: (runs) => `300 個按鈕 · 60 次按壓 × 5 輪 · ${runs} 次測試平均`,
    names: {
      react: 'React state → 重新渲染',
      layout: '改變尺寸 → 重新排版',
      fromNone: '從無到有的 transform',
      transform: '從 scale(1) 開始的 transform',
    },
    slower: (ratio) => `慢 ${ratio} 倍`,
    headline: (ratio) => `${ratio}×`,
    headlineUnit: '更快',
    headlineNote: '每次按壓的工作量，比用 React state 做按壓效果少這麼多倍',
    note: '在這台裝置上每次按下與放開的時間，包含 script、style 與 layout（以讀取尺寸強制執行）。paint 與 composite 之後才執行，沒有計入，所以實際差距更大：改變尺寸還會重繪按鈕和周圍的元素。開發版的 React 比正式版慢好幾倍。',
  },
  benchSource: (r) =>
    `${r.runs} 次測試的平均（每次 ${r.buttons} 個按鈕、${r.presses} 次按壓 × ${r.rounds} 輪），${r.environment}，測於 ${r.date}。只計入 script、style 與 layout；paint 沒有計入，實際差距更大。`,
  benchRunYourself: '在你自己的裝置上執行測試（Button 頁）→',
  stressTitle: '證明：一個 Grid 放進數百萬筆資料',
  stressText:
    '以下是 Grid 壓力測試在正式版建置上的結果。顯示第一批資料的時間幾乎不隨資料量增加；對所有列排序是用預先算好的鍵值做基數排序（radix sort）；不論資料有多少，捲動時 DOM 裡永遠只有同樣的 132 個儲存格。這裡的捲動是最嚴苛的情況：每一格畫面跳過一整個螢幕，從第一列一路捲到最後一列。',
  stressHeaders: [
    '資料筆數',
    '首次渲染',
    '排序（全部資料）',
    '捲動',
    'DOM 中的儲存格',
  ],
  stressSource: (date) =>
    `Chrome、Windows 10、正式版建置，測於 ${date}。閱讀這一頁不會在你的裝置上執行任何測試。`,
  stressRunYourself: '在你自己的裝置上執行壓力測試（Grid 頁）→',
  timingTitle: '篩選數百萬筆資料：防抖（debounce）與節流（throttle）',
  timingText:
    '在一百萬筆資料上輸入篩選文字時，不能每打一個字就把一百萬筆跑一遍。Grid、Table、Excel 會先對篩選文字做防抖或節流，再以低優先權的渲染套用，輸入框永遠不必等待資料列。',
  timingPoints: [
    {
      title: '大量資料自動啟用',
      text: '50,000 筆以上時，篩選會在最後一次按鍵後等待 150 毫秒；少於此數量則立即篩選。不需任何設定。',
    },
    {
      title: '防抖可自訂',
      text: 'filterDebounce={300} 等待更久；filterDebounce={0} 則每次按鍵都篩選。',
    },
    {
      title: '也可改用節流',
      text: 'filterThrottle={200} 在輸入期間每 200 毫秒最多更新一次資料列，最後一次按鍵後再更新一次。結果即時可見，又不會洪水般重算。',
    },
    {
      title: '輸入永不卡住',
      text: '延遲後的值再交給 useDeferredValue，較新的篩選一到，React 就能放棄過時的那一輪。同一個 useTimedValue hook 也有匯出，可用在你自己的輸入框。',
    },
  ],
  densityTitle: '密度：預設緊湊，最密可到 0 px',
  densityText:
    '希望畫面放進更多內容的系統，可以選擇更緊密的密度。只要一個屬性 data-density，就能改變所有間距、內距與列高，可套用在整頁或單一區域。',
  densityPoints: [
    {
      title: '預設就是緊湊',
      text: '不需設定，中等尺寸下每列 26 px：足以應付 ERP 畫面的密度，閱讀依然輕鬆。',
    },
    {
      title: '往上寬鬆兩級',
      text: 'comfortable 與 spacious，適合以閱讀為主、而非快速掃視的表單與畫面。',
    },
    {
      title: '最密到 0–1 px',
      text: 'dense 與 tight 會把所有間距縮到接近 1 像素；tight 也會移除圓角，小字不會被彎曲的邊緣吃掉。',
    },
    {
      title: '純 CSS 實作',
      text: '所有間距都是 --space-N 乘上 --density。切換時不會重新渲染；虛擬化列表只會重新量測一次列高。',
    },
  ],
  domChartTitle: 'DOM 中的儲存格數：100,000 列 × 10 欄',
  domHeadlineUnit: '更少',
  domHeadline: 'DOM 中的儲存格比全部渲染少這麼多倍，捲到哪裡都一樣',
  domChartText:
    '高 360px、列高 30px 的表格一次顯示 12 列；上下各多渲染 10 列、左右多 2 欄，無論捲到哪裡，同一時間大約只有 32 列 × 10 欄存在。',
  domRows: { all: '全部渲染', virtual: 'basis104 Grid（虛擬化）' },
  domUnit: '格',
  domNote:
    '由表格設定計算：（可見列 + overscan）× 欄數。到 Grid 頁可以邊捲動邊看即時數量。',
  virtualTitle: '虛擬化',
  virtualText:
    '長清單是 UI 最花時間的地方：100,000 列 × 10 欄就是 1,000,000 個 DOM 節點要建立、排版、繪製。虛擬化元件只渲染畫面上的部分，成本取決於可視範圍大小，而不是資料量。捲動改變的是渲染哪幾列，而不是渲染幾列。',
  figure: {
    notInDom: '不在 DOM 中',
    inView: '已渲染 · 可見',
    overscan: '已渲染 · overscan',
    row: '第',
  },
  virtualConcepts: [
    {
      title: '只渲染可視範圍',
      text: '一個高度等於所有列（rowCount × rowHeight）的空白元素撐出真正的捲軸。只有可視範圍內的列和少量 overscan 列存在於 DOM，以 index × rowHeight 絕對定位。',
    },
    {
      title: '固定列高',
      text: '每一列等高，可見範圍就是單純的算術：first = floor(scrollTop / rowHeight)。捲動時什麼都不用量測。',
    },
    {
      title: 'Overscan',
      text: '在可視範圍上下多渲染幾列，快速捲動時不會閃出空白。overscan 越多越順，但每一幀要渲染的格子也越多。',
    },
    {
      title: '尺寸由父元素決定',
      text: 'AutoSizer 讀取父元素的寬度，高度由 prop 指定。放在隱藏或寬度為 0 的父元素中時，拿到尺寸前不會渲染任何列。',
    },
    {
      title: '不渲染就量測',
      text: '欄寬用 canvas measureText 量測一部分樣本列。若用渲染儲存格的方式量測，就得渲染每一列（15,000 列要 7.7 秒；canvas 只要 0.2 秒）。',
    },
    {
      title: '列會被回收',
      text: '離開可視範圍的列會被卸載。狀態要放在資料裡，不要放在儲存格中。複製、貼上與選取都作用在資料上，而不是 DOM。',
    },
    {
      title: '索引，而不是複製',
      text: '排序與篩選只建立一個「列位置」的陣列，資料本身不會被複製或搬動。排序 1,000,000 筆時重排的是數字，儲存格讀取 data[index]。',
    },
    {
      title: '百萬筆也能捲',
      text: '瀏覽器無法繪製高於約 1,670 萬 px 的元素。超過時捲動位置會等比例縮放到上限內，所以 3,000,000 筆（9,000 萬 px）仍能從第一筆捲到最後一筆。',
    },
  ],
  virtualComponentsTitle: '虛擬化元件',
  virtualComponentsText:
    '以 react-virtualized 打造，側邊欄標示 V。每一頁都有「底層原理」段落與即時 DOM 計數器。其他元件適用於短內容，會全部渲染。',
  virtualTableHead: ['元件', '基於', '虛擬化對象', '說明'],
  virtualRows: {
    grid: ['列與欄', '固定表頭與欄；排序、篩選、無限載入都作用在資料上。'],
    excel: ['列與欄', '表頭、列號、內容同步捲動；欄寬由 canvas 量測。'],
    table: ['列', '唯讀清單；調整欄寬只改變寬度。'],
    dropdown: [
      '選項',
      '選單列高依目前的 data-size；篩選作用在 options 陣列上。',
    ],
  },
  usingTitle: '正確使用方式',
  devicesTitle: '手機平板也友善',
  devicesText:
    'basis104 的主要對象是在電腦上使用的 ERP、CMS 與工廠系統：螢幕寬、資料密集。它不是 mobile-first，但同樣的元件在手機與平板上依然能用。',
  devicesPoints: [
    {
      title: '觸控與觸控筆',
      text: '滑桿是原生的 range input，調整欄寬使用 pointer events 與 pointer capture，手指或觸控筆用起來和滑鼠一樣。',
    },
    {
      title: '觸控捲動',
      text: '虛擬化清單使用原生的慣性捲動；在手機上 DOM 裡同樣只有畫面中的列。',
    },
    {
      title: '不會超出畫面',
      text: '選單、提示與日期選擇器會翻到放得下的那一側，在窄視窗中也保持在畫面內。',
    },
    {
      title: '行動裝置專用的樣式',
      text: '圓角底部導覽列（圖示在上、平分寬度）、只顯示返回連結的麵包屑，以及適合窄螢幕的精簡分頁。',
    },
  ],
  typedTitle: '完整 TypeScript 型別',
  typedText:
    '從頭到尾以 TypeScript 撰寫。編輯器能補完每個 props、顯示說明，並在執行前就標出錯誤的值。',
  typedPoints: [
    {
      title: '匯出 props 型別',
      text: '每個元件都匯出自己的 props 與選項型別（ButtonColor、MenuItem、GridColumn、TabItem……），包一層自己的元件時型別也不會遺失。',
    },
    {
      title: '套用你的資料列型別',
      text: 'Grid<T> 會把你的資料列型別帶進 getValue、render、cellStyle、filter 與列事件，欄位名稱打錯會直接編譯失敗。',
    },
    {
      title: '有型別的 handle',
      text: 'ref 拿到的是有型別的 handle（GridHandle：scrollToRow、getSelectedRows……），而不是原始的 DOM 節點。',
    },
    {
      title: 'strict 模式',
      text: '函式庫本身以 strict 模式編譯，可能為空的值與遺漏的情況都在內部處理好，不會丟給你。',
    },
  ],
  readingTitle: '閱讀友善',
  readingText:
    '一整天都要看的介面應該安靜。basis104 只在有意義的地方使用顏色，讓文字撐起整個頁面。',
  readingPoints: [
    {
      title: '高對比，亮色暗色都清楚',
      text: '兩套完整的配色都以高對比調校：文字、邊框與各種狀態在亮色與暗色下都容易分辨。auto 會跟隨系統自動切換，每個人都能用自己習慣的樣式。',
    },
    {
      title: '數字對齊',
      text: '數值、頁碼、日期與計數器都使用等寬數字，整欄數字會上下對齊。',
    },
    {
      title: '不會被截斷',
      text: '同行標籤在空白處換行，而不是變成刪節號；選單會量測列高，文字不會被裁掉。',
    },
    {
      title: '沒有多餘的動態',
      text: '沒有 transition。少數會動的指示（轉圈、進度條）在 prefers-reduced-motion 時會停止或放慢。',
    },
    {
      title: '自選字級',
      text: '從 11 到 20px 共十種字級，可套用到整頁或單一區域；內距與表格文字會跟著調整。',
    },
    {
      title: '自選語言',
      text: '內建文字、aria 標籤與日曆名稱支援英文、繁體中文與日文。',
    },
    {
      title: '狀態上的文字依然好讀',
      text: 'hover、已選取的列與選項都保留一般的文字顏色，醒目的列讀起來和其他列一樣清楚。',
    },
    {
      title: '不只靠顏色',
      text: '狀態一定搭配圖示或文字（通知、訊息、必填的 *），選中的分頁也會變粗體，色弱或灰階列印時意思依然清楚。',
    },
  ],
  keyboardTitle: '操作友善',
  keyboardText:
    '滑鼠是選配。每個元件都能用 Tab 到達，並用下列按鍵操作；焦點框只在鍵盤操作時顯示（：focus-visible）。',
  keyboardHead: ['元件', '按鍵'],
  keyboardRows: [
    {
      component: 'Grid',
      id: 'grid',
      keys: [
        ['↑', '↓'],
        ['PgUp', 'PgDn'],
        ['Home', 'End'],
        ['Space'],
        ['Ctrl', 'A'],
        ['Enter'],
        ['Esc'],
      ],
      what: '移動、勾選列、開啟',
    },
    {
      component: 'Excel',
      id: 'excel',
      keys: [
        keys.arrows,
        ['Shift', '→'],
        ['F2'],
        ['Del'],
        ['Ctrl', 'C'],
        ['Ctrl', 'V'],
        ['Shift', 'F10'],
      ],
      what: '移動、選取範圍、編輯、複製貼上、右鍵選單',
    },
    {
      component: 'Calendar / DatePicker',
      id: 'calendar',
      keys: [
        keys.arrows,
        ['PgUp', 'PgDn'],
        ['Shift', 'PgUp'],
        ['Home', 'End'],
        ['↓'],
      ],
      what: '日、月、年；↓ 打開日曆',
    },
    {
      component: 'Dropdown',
      id: 'dropdown',
      keys: [['↑', '↓'], ['Enter'], ['Esc'], ['Tab']],
      what: '選擇、輸入篩選',
    },
    {
      component: 'Menu / SplitButton',
      id: 'menu',
      keys: [['↑', '↓'], ['Home', 'End'], ['Enter'], ['Esc']],
      what: '選擇動作',
    },
    {
      component: 'TabBar',
      id: 'tabbar',
      keys: [
        ['←', '→'],
        ['Home', 'End'],
      ],
      what: '切換分頁（直向時用 ↑ ↓）',
    },
    {
      component: 'Slider',
      id: 'slider',
      keys: [keys.arrows, ['PgUp', 'PgDn'], ['Home', 'End']],
      what: '依 step 改變數值',
    },
    {
      component: 'Modal',
      id: 'modal',
      keys: [['Esc'], ['Tab']],
      what: '關閉；焦點留在視窗內',
    },
    {
      component: 'Input',
      id: 'input',
      keys: [['Enter']],
      what: 'onPressEnter；密碼的眼睛是按鈕',
    },
  ],
  operationPoints: [
    {
      title: '試算表習慣',
      text: 'Excel 可以和 Microsoft Excel、Google Sheets 互相複製貼上，並用右鍵或 Shift+F10 打開選單。',
    },
    {
      title: '密集表單',
      text: '同行標籤、內建與後綴按鈕、快捷鍵提示（Kbd）、可直接輸入的日期。',
    },
    {
      title: '大點擊範圍',
      text: '整列、標籤、選單項目都可點擊；單值 Slider 點哪裡就跳到哪裡。',
    },
  ],
  nativeTitle: '向原生無障礙設計靠齊',
  nativeText:
    '瀏覽器已經有對應元素的地方，basis104 就直接使用，而不是用 div 重新打造。螢幕閱讀器、鍵盤焦點、表單送出與瀏覽器設定，都會照使用者原本熟悉的方式運作，函式庫和你的 app 都不需要額外的程式碼。',
  nativeHead: ['元件', '基於', '帶來什麼'],
  nativeNotes: {
    button: 'Enter 與空白鍵、焦點、停用狀態與表單送出，都由瀏覽器處理。',
    input:
      '標籤、自動填入、手機依值類型顯示對應鍵盤；錯誤以 role="alert" 朗讀。',
    check:
      '勾選狀態與鍵盤操作由瀏覽器處理；Switch 加上 role="switch"，會被讀成開或關。',
    radio: 'legend 為整組命名；方向鍵在選項間移動。',
    slider: '方向鍵、Page 與 Home/End 鍵、觸控與觸控筆，數值也會被朗讀。',
    modal: 'showModal() 把它放進 top layer，背後的頁面變成 inert；Esc 關閉。',
    accordion: '用 Enter 或空白鍵展開，並被讀成展開或收合。',
    popover: '不靠 z-index 就在所有圖層之上；點擊外部或按 Esc 會關閉選單。',
    nav: '導覽地標（landmark）；目前頁面以 aria-current 標示。',
    dropdown:
      '可篩選的下拉選單沒有對應的原生元素，所以使用 ARIA：焦點留在輸入框，同時朗讀目前選中的選項。',
    grid: '虛擬化表格沒有對應的原生元素，所以使用 ARIA：grid 角色、排序欄位的 aria-sort，並朗讀資料筆數。',
  },
  nativePoints: [
    {
      title: '程式更少，錯誤更少',
      text: '焦點、按鍵處理與螢幕閱讀器的名稱都交給瀏覽器，這些它已經處理多年。函式庫只負責瀏覽器沒做的部分。',
    },
    {
      title: 'top layer，而不是 z-index',
      text: 'Modal、Menu、Tooltip、DatePicker 與 Notice 都開在瀏覽器的 top layer，任何容器、overflow 或 z-index 都不會把它們蓋住或裁掉。',
    },
    {
      title: 'HTML 沒有的才用 ARIA',
      text: '只有沒有原生元素的部分才加上角色與 aria 狀態：listbox、grid、tablist、menu。不會在原生元素上再蓋一層角色。',
    },
    {
      title: '以瀏覽器設定為準',
      text: '文字大小、亮色或暗色、減少動態效果，都依照使用者在瀏覽器或系統中的設定。',
    },
  ],
  nameTitle: '名稱由來',
  nameParagraphs: [
    'basis104 這個名字取自《魔法禁書目錄》中歐莉安那‧湯森（Oriana Thomson）的魔法名「Basis104」。她是一位注重基礎、卻樣樣都會的魔導師，也就是「基礎擔當者」。',
    '她的魔導書是「{{速記原典|Shorthand}}」：一疊單字卡，每張卡片寫著一個魔術。這個 UI 庫也是一本速記原典：每個元件都是一張簡單的卡片，隨手就能抽出來用，組合起來幾乎能應付所有畫面。',
  ],
  usageTitle: '使用方式',
  usageText:
    '在入口匯入一次樣式，把 data-theme 與 data-scheme 放在 body、data-size 放在 app 根元素（或任何元素，只影響該區塊），需要中文或日文時用 LocaleProvider 包住 app。',
};

const ja: OverviewText = {
  lead: [
    'もとは社内システムで数万行のデータを編集するために作った、高速な表の共通ライブラリで、のちにすべてのコンポーネントへ広がりました。「基礎」を軸にした React UI ライブラリ。どのコンポーネントも小さく、密に並べられ、効率を重視しています。これらの考え方は設計の最初から最優先です。読みやすく、キーボードだけで操作でき、数百万行でも滑らかです。',
    '工場システムの利用者に必要なのは、華やかな画面や凝った操作感ではありません。一画面に詰まった密な情報と、高いパフォーマンスです。',
  ],
  highlightsTitle: '特長',
  highlights: {
    performance: {
      title: 'パフォーマンス優先',
      text: '見た目の状態は CSS が担当。押下は transform で、再レンダリングではありません。React の処理もレイアウトも発生しません。計測結果は下にあります。',
    },
    virtual: {
      title: 'データの仮想化',
      text: 'Grid・Excel・Table・Dropdown は画面に見える部分だけを描画します。100,000 行のコストは 15 行とほぼ同じです。',
    },
    reading: {
      title: '読みやすさ',
      text: 'ライトとダークのどちらも高コントラストで見分けやすい配色で、システムに合わせて自動で切り替わります。揃った数字、省略されず折り返すラベル、10 段階の文字サイズ。',
    },
    keyboard: {
      title: '操作しやすさ',
      text: 'すべてのコンポーネントをキーボードで操作できます：矢印、Home/End、Page Up/Down、Esc、ショートカット。フォーカスは常に見えます。',
    },
    native: {
      title: 'ネイティブのアクセシビリティに寄り添う',
      text: 'ブラウザ標準のアクセシブルな要素（button・input・dialog・details・popover・range）が土台。デザインも体験も、ブラウザを使う人の側に立ちます。',
    },
    themes: {
      title: 'テーマ・サイズ・言語',
      text: '複数の組み込みテーマ、または CSS 変数で 100% 自由なスタイル。ライト/ダーク/自動、10 サイズ、5 段階の密度、English・繁體中文・日本語。どれを切り替えても再レンダリングは起きません。',
    },
    devices: {
      title: 'スマホ・タブレットにも対応',
      text: '主な対象はパソコンで使う ERP・CMS・工場向けシステムで、モバイルファーストではありません。それでもスマホとタブレットで使えます：タッチとペンは pointer events で、仮想化リストはタッチでスクロールでき、ポップオーバーは画面内に収まり、下部ナビゲーションバーもあります。',
    },
    typed: {
      title: '完全な TypeScript 型',
      text: 'TypeScript で書かれ、すべてのコンポーネントが props の型をエクスポートします。Grid<T> は行データの型を引き継ぎ、エディタが props を補完し、実行前にミスを見つけます。',
    },
  },
  perfTitle: 'パフォーマンスの実測',
  perfText:
    '以下は事前に計測して平均した結果で、このページを読んでも計測は実行されません。1 つ目はボタンの押下フィードバック（仕組みは Button ページ参照）、2 つ目は 100,000 行のグリッドが仮想化の有無で必要とする DOM の量です。',
  pressChartTitle: '押下フィードバック：1 回あたりの時間',
  bench: {
    run: '計測する',
    running: '計測中…',
    runAgain: 'もう一度計測',
    meta: (runs) =>
      `ボタン 300 個 · 押下 60 回 × 5 ラウンド · ${runs} 回の平均`,
    names: {
      react: 'React state → 再レンダリング',
      layout: 'サイズ変更 → レイアウト',
      fromNone: 'transform なしから付与',
      transform: 'scale(1) からの transform',
    },
    slower: (ratio) => `${ratio} 倍遅い`,
    headline: (ratio) => `${ratio}×`,
    headlineUnit: '高速',
    headlineNote:
      'React state による押下効果と比べた、1 回の押下あたりの処理量の少なさ',
    note: 'この端末での押下と解放 1 回あたりの時間で、script・style・layout（サイズの読み取りで強制実行）を含みます。paint と composite は後で実行されるため含まれず、実際の差はさらに大きくなります。開発版の React は本番版より数倍遅くなります。',
  },
  benchSource: (r) =>
    `${r.runs} 回の平均（各回ボタン ${r.buttons} 個、押下 ${r.presses} 回 × ${r.rounds} ラウンド）、${r.environment}、${r.date} 計測。script・style・layout のみで paint は含まないため、実際の差はさらに大きくなります。`,
  benchRunYourself: 'お使いの端末で計測する（Button ページ）→',
  stressTitle: '証明：1 つの Grid に数百万行',
  stressText:
    'Grid の負荷テストを本番ビルドで実行した結果です。最初の行が表示されるまでの時間はデータ量にほとんど比例せず、全行の並べ替えは事前に計算したキーの基数ソート（radix sort）で行い、スクロール中の DOM にはどの行数でも同じ 132 個のセルしかありません。ここでのスクロールは最も厳しい条件で、1 フレームごとに 1 画面分ずつ、最初の行から最後の行まで移動します。',
  stressHeaders: [
    '行数',
    '最初の描画',
    '並べ替え（全行）',
    'スクロール',
    'DOM 内のセル',
  ],
  stressSource: (date) =>
    `Chrome、Windows 10、本番ビルド、${date} に計測。このページを読んでもお使いの端末では何も実行されません。`,
  stressRunYourself: 'お使いの端末で負荷テストを実行する（Grid ページ）→',
  timingTitle: '数百万行のフィルター：デバウンスとスロットル',
  timingText:
    '100 万行に対してフィルターを入力するとき、1 文字ごとに 100 万行を走査してはいけません。Grid・Table・Excel はフィルター文字列をデバウンスまたはスロットルし、低優先度のレンダリングで適用するので、入力欄が行の処理を待つことはありません。',
  timingPoints: [
    {
      title: '大量データでは自動',
      text: '50,000 行以上では、最後のキー入力から 150 ミリ秒待ってフィルターします。それ未満では即座に実行。設定は不要です。',
    },
    {
      title: 'デバウンスは自由に',
      text: 'filterDebounce={300} でより長く待ち、filterDebounce={0} でキー入力ごとにフィルターします。',
    },
    {
      title: 'スロットルも選べる',
      text: 'filterThrottle={200} なら入力中は 200 ミリ秒ごとに最大 1 回、最後のキーの後にもう 1 回行を更新します。結果は即座に見えつつ、再計算が押し寄せません。',
    },
    {
      title: '入力は止まらない',
      text: '遅延した値はさらに useDeferredValue を通るので、新しいフィルターが来れば React は古い処理を捨てられます。同じ useTimedValue フックは自分の入力欄用にも公開されています。',
    },
  ],
  densityTitle: '密度：既定はコンパクト、最小 0 px まで',
  densityText:
    '画面により多くを表示したいシステムは、より詰めた密度を選べます。data-density 属性 1 つで、すべての間隔・余白・行の高さが、ページ全体でも一部の領域でも変わります。',
  densityPoints: [
    {
      title: '既定はコンパクト',
      text: '設定なしで、中サイズの行は 26 px。ERP 画面に十分な密度で、読みやすさも保ちます。',
    },
    {
      title: 'ゆったり側は 2 段階',
      text: 'comfortable と spacious。流し見より読むことが中心のフォームや画面に。',
    },
    {
      title: '最小 0〜1 px',
      text: 'dense と tight はすべての間隔を 1 ピクセル近くまで詰めます。tight は角の丸みもなくし、小さな文字が曲線で欠けません。',
    },
    {
      title: 'CSS だけで実現',
      text: 'すべての間隔は --space-N × --density。切り替えても再レンダリングは起きず、仮想化リストは行の高さを 1 回測り直すだけです。',
    },
  ],
  domChartTitle: 'DOM 内のセル数：100,000 行 × 10 列',
  domHeadlineUnit: '削減',
  domHeadline:
    'すべての行を描画する場合と比べた DOM 内のセルの少なさ。どこまでスクロールしても同じです',
  domChartText:
    '高さ 360px・行の高さ 30px のグリッドは 12 行を表示します。上下 10 行のオーバースキャンと左右 2 列を加えても、どこまでスクロールしても同時に存在するのは約 32 行 × 10 列です。',
  domRows: { all: 'すべての行を描画', virtual: 'basis104 Grid（仮想化）' },
  domUnit: 'セル',
  domNote:
    'グリッドの設定から計算：（表示行 + オーバースキャン）× 列数。Grid ページではスクロールしながらリアルタイムの数を確認できます。',
  virtualTitle: '仮想化',
  virtualText:
    '長いリストは UI の処理時間の大半を占めます。100,000 行 × 10 列は、作成・レイアウト・描画が必要な 1,000,000 個の DOM ノードです。仮想化コンポーネントは画面上の部分だけを描画するので、コストはデータ量ではなく表示領域の大きさで決まります。スクロールで変わるのは描画する行で、行の数ではありません。',
  figure: {
    notInDom: 'DOM にない',
    inView: '描画 · 表示中',
    overscan: '描画 · オーバースキャン',
    row: '行',
  },
  virtualConcepts: [
    {
      title: '表示範囲だけを描画',
      text: '全行分の高さ（rowCount × rowHeight）のスペーサーが本物のスクロールバーを作ります。DOM にあるのは表示範囲の行と少しのオーバースキャン行だけで、index × rowHeight の位置に絶対配置されます。',
    },
    {
      title: '固定の行の高さ',
      text: 'すべての行が同じ高さなので、表示範囲は単純な計算です：first = floor(scrollTop / rowHeight)。スクロール中に計測は一切ありません。',
    },
    {
      title: 'オーバースキャン',
      text: '表示範囲の上下に数行余分に描画し、速いスクロールでも空白が見えないようにします。多いほど滑らかですが、1 フレームで描画するセルも増えます。',
    },
    {
      title: 'サイズは親要素から',
      text: 'AutoSizer が親要素の幅を読み、高さは prop で指定します。非表示や幅 0 の親の中では、サイズが決まるまで行を描画しません。',
    },
    {
      title: '描画せずに計測',
      text: '列幅は canvas の measureText で一部の行をサンプルして計測します。セルを描画して計測すると全行を描画することになります（15,000 行で 7.7 秒、canvas なら 0.2 秒）。',
    },
    {
      title: '行は再利用される',
      text: '表示範囲を出た行はアンマウントされます。状態はセルの中ではなくデータに持たせてください。コピー・貼り付け・選択は DOM ではなくデータに対して働きます。',
    },
    {
      title: 'コピーではなくインデックス',
      text: '並べ替えと絞り込みは「行の位置」の配列を一つ作るだけで、データ自体はコピーも移動もしません。1,000,000 行の並べ替えで並び替えるのは数値で、セルは data[index] を読みます。',
    },
    {
      title: '数百万行でもスクロール',
      text: 'ブラウザは高さ約 1,670 万 px を超える要素を描画できません。それを超えるとスクロール位置を上限内に比例縮小するので、3,000,000 行（9,000 万 px）でも最初の行から最後の行までスクロールできます。',
    },
  ],
  virtualComponentsTitle: '仮想化コンポーネント',
  virtualComponentsText:
    'react-virtualized で構築し、サイドバーに V と表示しています。各ページに「内部の仕組み」とリアルタイムの DOM カウンターがあります。ほかのコンポーネントは短い内容向けで、すべてを描画します。',
  virtualTableHead: ['コンポーネント', 'ベース', '仮想化の対象', '備考'],
  virtualRows: {
    grid: [
      '行と列',
      '固定ヘッダーと固定列。並べ替え・絞り込み・無限読み込みはデータに対して行います。',
    ],
    excel: [
      '行と列',
      'ヘッダー・行番号・本体が一緒にスクロール。列幅は canvas で計測。',
    ],
    table: ['行', '読み取り専用のリスト。列幅の変更は幅だけを変えます。'],
    dropdown: [
      '選択肢',
      'メニューの行の高さは現在の data-size から。絞り込みは options 配列に対して行います。',
    ],
  },
  usingTitle: '上手な使い方',
  devicesTitle: 'スマートフォンとタブレットにも対応',
  devicesText:
    'basis104 は、画面が広くデータが密なパソコン向けの ERP、CMS、工場システムのために作られています。モバイルファーストではありませんが、同じコンポーネントがスマートフォンやタブレットでもそのまま使えます。',
  devicesPoints: [
    {
      title: 'タッチとペン',
      text: 'スライダーはネイティブの range 入力、列幅の変更は pointer events とポインターキャプチャを使うので、指やペンでもマウスと同じように操作できます。',
    },
    {
      title: 'タッチスクロール',
      text: '仮想化リストはネイティブの慣性スクロールで動き、スマートフォンでも DOM にあるのは画面内の行だけです。',
    },
    {
      title: '画面からはみ出さない',
      text: 'メニュー、ツールチップ、日付ピッカーは収まる側に回り、狭いウィンドウでも画面内に留まります。',
    },
    {
      title: 'モバイル向けの部品',
      text: '角丸の下部ナビバー（アイコンを上に、全幅で等分）、戻るリンクだけのパンくず、狭い画面向けの簡潔なページネーション。',
    },
  ],
  typedTitle: '完全な TypeScript 型',
  typedText:
    '最初から最後まで TypeScript で書かれています。エディターがすべてのプロパティを補完し、説明を表示し、実行前に誤った値を指摘します。',
  typedPoints: [
    {
      title: 'プロパティの型をエクスポート',
      text: '各コンポーネントはプロパティと選択肢の型（ButtonColor、MenuItem、GridColumn、TabItem など）をエクスポートするので、ラップしても型が保たれます。',
    },
    {
      title: '行の型をそのまま',
      text: 'Grid<T> は行の型を getValue、render、cellStyle、filter、行イベントに渡すので、フィールド名の綴りを間違えるとコンパイルエラーになります。',
    },
    {
      title: '型付きのハンドル',
      text: 'ref で得られるのは生の DOM ノードではなく、型付きのハンドル（GridHandle：scrollToRow、getSelectedRows など）です。',
    },
    {
      title: 'strict モード',
      text: 'ライブラリ自体が strict な TypeScript でコンパイルされ、null になりうる値や漏れたケースは内部で処理されます。',
    },
  ],
  readingTitle: '読みやすさ',
  readingText:
    '一日中見る画面は静かであるべきです。basis104 は意味のある所にだけ色を使い、テキストでページを組み立てます。',
  readingPoints: [
    {
      title: '高コントラスト、ライトでもダークでも',
      text: '2 つの完全な配色をどちらも高コントラストに調整しています。文字、枠線、状態はライトでもダークでも見分けやすく、auto ならシステムに合わせて切り替わるので、誰もが好みの見た目で使えます。',
    },
    {
      title: '揃った数字',
      text: '値、ページ、日付、カウンターは等幅数字を使うので、数字の列が揃います。',
    },
    {
      title: '切れない',
      text: '横並びラベルは省略記号にせず空白で折り返し、メニューは行の高さを測るので文字が切れません。',
    },
    {
      title: '余計な動きなし',
      text: 'トランジションはありません。動く数少ない表示（スピナー、進捗）は prefers-reduced-motion で止まるか遅くなります。',
    },
    {
      title: '好みの文字サイズ',
      text: '11〜20px の 10 段階。ページ全体にも一部の領域にも使え、余白とグリッドの文字も追従します。',
    },
    {
      title: '好みの言語',
      text: '組み込みの文字、aria ラベル、カレンダーの名前は英語、繁体字中国語、日本語に対応しています。',
    },
    {
      title: '状態の上でも読みやすい',
      text: 'ホバー、選択中の行や選択肢は通常の文字色のままなので、強調された行もほかの行と同じように読めます。',
    },
    {
      title: '色だけに頼らない',
      text: '状態には必ずアイコンか言葉が付き（通知、メッセージ、必須の *）、選択中のタブは太字にもなるので、色覚の違いやグレーの印刷でも意味が伝わります。',
    },
  ],
  keyboardTitle: '操作しやすさ',
  keyboardText:
    'マウスはなくても大丈夫。どのコンポーネントも Tab で到達でき、下のキーで操作できます。フォーカスリングはキーボード操作のときだけ表示されます（：focus-visible）。',
  keyboardHead: ['コンポーネント', 'キー'],
  keyboardRows: [
    {
      component: 'Grid',
      id: 'grid',
      keys: [
        ['↑', '↓'],
        ['PgUp', 'PgDn'],
        ['Home', 'End'],
        ['Space'],
        ['Ctrl', 'A'],
        ['Enter'],
        ['Esc'],
      ],
      what: '移動、行の選択、開く',
    },
    {
      component: 'Excel',
      id: 'excel',
      keys: [
        keys.arrows,
        ['Shift', '→'],
        ['F2'],
        ['Del'],
        ['Ctrl', 'C'],
        ['Ctrl', 'V'],
        ['Shift', 'F10'],
      ],
      what: '移動、範囲選択、編集、コピー/貼り付け、コンテキストメニュー',
    },
    {
      component: 'Calendar / DatePicker',
      id: 'calendar',
      keys: [
        keys.arrows,
        ['PgUp', 'PgDn'],
        ['Shift', 'PgUp'],
        ['Home', 'End'],
        ['↓'],
      ],
      what: '日・月・年。↓ でカレンダーを開く',
    },
    {
      component: 'Dropdown',
      id: 'dropdown',
      keys: [['↑', '↓'], ['Enter'], ['Esc'], ['Tab']],
      what: '選択、入力で絞り込み',
    },
    {
      component: 'Menu / SplitButton',
      id: 'menu',
      keys: [['↑', '↓'], ['Home', 'End'], ['Enter'], ['Esc']],
      what: '操作を選ぶ',
    },
    {
      component: 'TabBar',
      id: 'tabbar',
      keys: [
        ['←', '→'],
        ['Home', 'End'],
      ],
      what: 'タブの切り替え（縦向きは ↑ ↓）',
    },
    {
      component: 'Slider',
      id: 'slider',
      keys: [keys.arrows, ['PgUp', 'PgDn'], ['Home', 'End']],
      what: 'step ごとに値を変更',
    },
    {
      component: 'Modal',
      id: 'modal',
      keys: [['Esc'], ['Tab']],
      what: '閉じる。フォーカスは中に留まる',
    },
    {
      component: 'Input',
      id: 'input',
      keys: [['Enter']],
      what: 'onPressEnter。パスワードの目はボタン',
    },
  ],
  operationPoints: [
    {
      title: '表計算の操作感',
      text: 'Excel は Microsoft Excel や Google スプレッドシートとタブ区切りでコピー・貼り付けでき、右クリックか Shift+F10 でメニューを開きます。',
    },
    {
      title: '密なフォーム',
      text: 'インラインラベル、内蔵ボタンと連結ボタン、ショートカット表示（Kbd）、入力できる日付。',
    },
    {
      title: '大きな操作対象',
      text: '行全体・ラベル・メニュー項目がクリックでき、単一値のスライダーはクリックした位置に移動します。',
    },
  ],
  nativeTitle: 'ネイティブのアクセシビリティに寄り添う',
  nativeText:
    'ブラウザに用途に合う要素があれば、basis104 は div で作り直さずにそれを使います。スクリーンリーダー、キーボードのフォーカス、フォーム送信、ブラウザの設定が、利用者の慣れたとおりに動き、ライブラリにもアプリにも追加のコードは要りません。',
  nativeHead: ['コンポーネント', 'ベース', 'もたらすもの'],
  nativeNotes: {
    button:
      'Enter と Space、フォーカス、無効状態、フォーム送信はブラウザが担当します。',
    input:
      'ラベル、自動入力、値の種類に合ったスマホのキーボード。エラーは role="alert" で読み上げます。',
    check:
      'チェック状態とキー操作はブラウザが担当。Switch は role="switch" でオン・オフとして読まれます。',
    radio: 'legend がグループに名前を付け、矢印キーで選択肢を移動します。',
    slider: '矢印・Page・Home/End キー、タッチとペン、値の読み上げ。',
    modal:
      'showModal() でトップレイヤーに置き、背後のページを inert にします。Esc で閉じます。',
    accordion: 'Enter か Space で開き、展開・折りたたみとして読まれます。',
    popover:
      'z-index なしで最前面に表示。外側のクリックか Esc でメニューが閉じます。',
    nav: 'ナビゲーションのランドマーク。現在のページは aria-current で示します。',
    dropdown:
      '絞り込みできるセレクトに合うネイティブ要素はないため ARIA を使用：フォーカスは入力欄のまま、選択中の項目を読み上げます。',
    grid: '仮想化グリッドに合うネイティブ要素はないため ARIA を使用：grid ロール、並べ替えた列の aria-sort、行数の読み上げ。',
  },
  nativePoints: [
    {
      title: 'コードが少なく、バグも少ない',
      text: 'フォーカス、キー処理、スクリーンリーダー向けの名前は、長年それを扱ってきたブラウザに任せます。ライブラリはブラウザがしないことだけを担います。',
    },
    {
      title: 'z-index ではなくトップレイヤー',
      text: 'Modal・Menu・Tooltip・DatePicker・Notice はブラウザのトップレイヤーに開くので、コンテナや overflow、z-index に隠されたり切られたりしません。',
    },
    {
      title: 'HTML にないものだけ ARIA',
      text: 'ロールと aria の状態は、ネイティブ要素のないもの（listbox・grid・tablist・menu）にだけ付けます。ネイティブ要素の上にロールを重ねることはしません。',
    },
    {
      title: 'ブラウザの設定が優先',
      text: '文字サイズ、ライト・ダーク、視差効果を減らす設定は、利用者がブラウザやシステムで選んだとおりに従います。',
    },
  ],
  nameTitle: '名前の由来',
  nameParagraphs: [
    'basis104 という名前は、『とある魔術の禁書目録』のオリアナ=トムソンの魔法名「Basis104」から取っています。基礎を大切にしながら何でもこなす魔術師、「基礎を担う者」です。',
    '彼女の魔導書は「{{速記原典|Shorthand}}」：一枚に一つの術式を書いた単語帳です。この UI ライブラリも速記原典のように使えることを目指しています。コンポーネントの一つひとつはシンプルな一枚のカードで、すぐに取り出せ、組み合わせればほとんどの画面をまかなえます。',
  ],
  usageTitle: '使い方',
  usageText:
    'エントリーでスタイルを一度読み込み、data-theme と data-scheme を body に、data-size をアプリのルート（または任意の要素、その領域だけ）に付けます。中国語や日本語のテキストには LocaleProvider でアプリを包みます。',
};

export const overviewText: Record<Locale, OverviewText> = {
  en,
  'zh-TW': zhTW,
  ja,
};
