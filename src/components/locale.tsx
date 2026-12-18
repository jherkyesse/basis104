import { createContext, use } from 'react';
import type { ReactNode } from 'react';

/** Languages with built-in texts: English, Traditional Chinese, Japanese. */
export const locales = ['en', 'zh-TW', 'ja'] as const;
export type Locale = (typeof locales)[number];

/** Every text a component shows or announces by itself. */
export interface LocaleMessages {
  clear: string;
  close: string;
  /** Label of a Tag's close button: "Remove Urgent". */
  removeTag: (label: string) => string;
  showPassword: string;
  hidePassword: string;
  noOptions: string;
  noData: string;
  noMatchingRows: string;
  loading: string;
  /** Busy button text, e.g. while a request is sent. */
  processing: string;
  loadingMore: string;
  filter: string;
  filterColumn: (column: string) => string;
  sort: string;
  clearSort: string;
  clearFilters: string;
  notifications: string;
  breadcrumb: string;
  pagination: string;
  previousPage: string;
  nextPage: string;
  page: (page: number) => string;
  previousMonth: string;
  nextMonth: string;
  previousYear: string;
  nextYear: string;
  previousYears: string;
  nextYears: string;
  chooseMonth: string;
  chooseYear: string;
  chooseDate: string;
  today: string;
  progress: string;
  value: string;
  rangeFrom: (label: string) => string;
  rangeTo: (label: string) => string;
  moreActions: string;
  spreadsheet: string;
  insertRowAbove: string;
  insertRowBelow: string;
  deleteRows: string;
  clearCells: string;
  copy: string;
  cut: string;
  paste: string;
  rows: (count: number) => string;
  rowsOf: (shown: number, total: number) => string;
  moreAvailable: string;
  selected: (count: number) => string;
  selectAll: string;
  selectRow: (row: number) => string;
  undo: string;
  redo: string;
}

const number = (value: number, locale: string) => value.toLocaleString(locale);

const en: LocaleMessages = {
  clear: 'Clear',
  close: 'Close',
  removeTag: (label) => `Remove ${label}`,
  showPassword: 'Show password',
  hidePassword: 'Hide password',
  noOptions: 'No options',
  noData: 'No data',
  noMatchingRows: 'No matching rows',
  loading: 'Loading…',
  processing: 'Processing…',
  loadingMore: 'Loading more…',
  filter: 'Filter…',
  filterColumn: (column) => `Filter ${column}`,
  sort: 'Sort',
  clearSort: 'Clear sort',
  clearFilters: 'Clear filters',
  notifications: 'Notifications',
  breadcrumb: 'Breadcrumb',
  pagination: 'Pagination',
  previousPage: 'Previous page',
  nextPage: 'Next page',
  page: (page) => `Page ${page}`,
  previousMonth: 'Previous month',
  nextMonth: 'Next month',
  previousYear: 'Previous year',
  nextYear: 'Next year',
  previousYears: 'Previous years',
  nextYears: 'Next years',
  chooseMonth: 'Choose month and year',
  chooseYear: 'Choose year',
  chooseDate: 'Choose date',
  today: 'Today',
  progress: 'Progress',
  value: 'Value',
  rangeFrom: (label) => `${label} from`,
  rangeTo: (label) => `${label} to`,
  moreActions: 'More actions',
  spreadsheet: 'Spreadsheet',
  insertRowAbove: 'Insert row above',
  insertRowBelow: 'Insert row below',
  deleteRows: 'Delete selected rows',
  clearCells: 'Clear selected cells',
  copy: 'Copy',
  cut: 'Cut',
  paste: 'Paste',
  rows: (count) => `${number(count, 'en')} rows`,
  rowsOf: (shown, total) =>
    `${number(shown, 'en')} of ${number(total, 'en')} rows`,
  moreAvailable: ' (more available)',
  selected: (count) => `${number(count, 'en')} selected`,
  selectAll: 'Select all rows',
  selectRow: (row) => `Select row ${row}`,
  undo: 'Undo',
  redo: 'Redo',
};

const zhTW: LocaleMessages = {
  clear: '清除',
  close: '關閉',
  removeTag: (label) => `移除「${label}」`,
  showPassword: '顯示密碼',
  hidePassword: '隱藏密碼',
  noOptions: '沒有選項',
  noData: '沒有資料',
  noMatchingRows: '沒有符合的資料',
  loading: '載入中…',
  processing: '處理中…',
  loadingMore: '載入更多…',
  filter: '篩選…',
  filterColumn: (column) => `篩選 ${column}`,
  sort: '排序',
  clearSort: '清除排序',
  clearFilters: '清除篩選',
  notifications: '通知',
  breadcrumb: '導覽路徑',
  pagination: '分頁',
  previousPage: '上一頁',
  nextPage: '下一頁',
  page: (page) => `第 ${page} 頁`,
  previousMonth: '上個月',
  nextMonth: '下個月',
  previousYear: '前一年',
  nextYear: '後一年',
  previousYears: '前十二年',
  nextYears: '後十二年',
  chooseMonth: '選擇年月',
  chooseYear: '選擇年份',
  chooseDate: '選擇日期',
  today: '今天',
  progress: '進度',
  value: '數值',
  rangeFrom: (label) => `${label} 起`,
  rangeTo: (label) => `${label} 迄`,
  moreActions: '更多動作',
  spreadsheet: '試算表',
  insertRowAbove: '在上方插入列',
  insertRowBelow: '在下方插入列',
  deleteRows: '刪除選取的列',
  clearCells: '清除選取的儲存格',
  copy: '複製',
  cut: '剪下',
  paste: '貼上',
  rows: (count) => `共 ${number(count, 'zh-TW')} 筆`,
  rowsOf: (shown, total) =>
    `${number(shown, 'zh-TW')} / ${number(total, 'zh-TW')} 筆`,
  moreAvailable: '（還有更多）',
  selected: (count) => `已選 ${number(count, 'zh-TW')} 筆`,
  selectAll: '選取全部',
  selectRow: (row) => `選取第 ${row} 列`,
  undo: '復原',
  redo: '重做',
};

const ja: LocaleMessages = {
  clear: 'クリア',
  close: '閉じる',
  removeTag: (label) => `「${label}」を削除`,
  showPassword: 'パスワードを表示',
  hidePassword: 'パスワードを隠す',
  noOptions: '選択肢がありません',
  noData: 'データがありません',
  noMatchingRows: '一致する行がありません',
  loading: '読み込み中…',
  processing: '処理中…',
  loadingMore: 'さらに読み込み中…',
  filter: '絞り込み…',
  filterColumn: (column) => `${column} で絞り込み`,
  sort: '並べ替え',
  clearSort: '並べ替えを解除',
  clearFilters: '絞り込みを解除',
  notifications: '通知',
  breadcrumb: 'パンくずリスト',
  pagination: 'ページ送り',
  previousPage: '前のページ',
  nextPage: '次のページ',
  page: (page) => `${page} ページ`,
  previousMonth: '前の月',
  nextMonth: '次の月',
  previousYear: '前の年',
  nextYear: '次の年',
  previousYears: '前の12年',
  nextYears: '次の12年',
  chooseMonth: '年月を選択',
  chooseYear: '年を選択',
  chooseDate: '日付を選択',
  today: '今日',
  progress: '進捗',
  value: '値',
  rangeFrom: (label) => `${label}（開始）`,
  rangeTo: (label) => `${label}（終了）`,
  moreActions: 'その他の操作',
  spreadsheet: 'スプレッドシート',
  insertRowAbove: '上に行を挿入',
  insertRowBelow: '下に行を挿入',
  deleteRows: '選択した行を削除',
  clearCells: '選択したセルをクリア',
  copy: 'コピー',
  cut: '切り取り',
  paste: '貼り付け',
  rows: (count) => `${number(count, 'ja')} 行`,
  rowsOf: (shown, total) =>
    `${number(shown, 'ja')} / ${number(total, 'ja')} 行`,
  moreAvailable: '（続きあり）',
  selected: (count) => `${number(count, 'ja')} 行を選択中`,
  selectAll: 'すべての行を選択',
  selectRow: (row) => `${row} 行目を選択`,
  undo: '元に戻す',
  redo: 'やり直し',
};

export const localeMessages: Record<Locale, LocaleMessages> = {
  en,
  'zh-TW': zhTW,
  ja,
};

const LocaleContext = createContext<Locale>('en');

export interface LocaleProviderProps {
  locale: Locale;
  children: ReactNode;
}

/**
 * Sets the language of every component's own texts (aria labels, empty
 * states, menus) and of Calendar's month and weekday names. Without a
 * provider, components use English. Changing it re-renders only the
 * components that show such a text.
 */
export function LocaleProvider({ locale, children }: LocaleProviderProps) {
  return <LocaleContext value={locale}>{children}</LocaleContext>;
}

/** The current locale and its texts. */
export function useLocale() {
  const locale = use(LocaleContext);
  return { locale, t: localeMessages[locale] };
}
