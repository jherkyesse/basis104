import type { Locale } from 'components';
import type { DocGroup } from './types';
import type { Density } from './settings';

/** Text of the documentation site itself (not of the components). */
export interface DocsText {
  groups: Record<DocGroup, string>;
  examples: string;
  api: string;
  showCode: string;
  prop: string;
  type: string;
  default: string;
  description: string;
  virtualized: string;
  howVirtualizationWorks: string;
  theme: string;
  scheme: string;
  size: string;
  density: string;
  densityNames: Record<Density, string>;
  language: string;
  light: string;
  dark: string;
  auto: string;
  components: string;
  settings: string;
  close: string;
}

export const docsText: Record<Locale, DocsText> = {
  en: {
    groups: {
      'Getting started': 'Getting started',
      General: 'General',
      Form: 'Form',
      Navigation: 'Navigation',
      Feedback: 'Feedback',
      'Data display': 'Data display',
    },
    examples: 'Examples',
    api: 'API',
    showCode: 'Show code',
    prop: 'Prop',
    type: 'Type',
    default: 'Default',
    description: 'Description',
    virtualized: 'Virtualized',
    howVirtualizationWorks: 'How virtualization works',
    theme: 'Theme',
    scheme: 'Light or dark',
    size: 'Size',
    density: 'Density',
    densityNames: {
      spacious: 'Spacious',
      comfortable: 'Comfortable',
      compact: 'Compact',
      dense: 'Dense',
      tight: 'Tight',
    },
    language: 'Language',
    light: 'Light',
    dark: 'Dark',
    auto: 'Follow the system',
    components: 'Components',
    settings: 'Settings',
    close: 'Close',
  },
  'zh-TW': {
    groups: {
      'Getting started': '入門',
      General: '一般',
      Form: '表單',
      Navigation: '導覽',
      Feedback: '回饋',
      'Data display': '資料顯示',
    },
    examples: '範例',
    api: 'API',
    showCode: '顯示程式碼',
    prop: '屬性',
    type: '型別',
    default: '預設值',
    description: '說明',
    virtualized: '虛擬化',
    howVirtualizationWorks: '虛擬化如何運作',
    theme: '主題',
    scheme: '亮色或暗色',
    size: '尺寸',
    density: '密度',
    densityNames: {
      spacious: '寬鬆',
      comfortable: '舒適',
      compact: '緊湊',
      dense: '密集',
      tight: '極密',
    },
    language: '語言',
    light: '亮色',
    dark: '暗色',
    auto: '跟隨系統',
    components: '元件',
    settings: '設定',
    close: '關閉',
  },
  ja: {
    groups: {
      'Getting started': 'はじめに',
      General: '一般',
      Form: 'フォーム',
      Navigation: 'ナビゲーション',
      Feedback: 'フィードバック',
      'Data display': 'データ表示',
    },
    examples: '例',
    api: 'API',
    showCode: 'コードを表示',
    prop: 'プロパティ',
    type: '型',
    default: '既定値',
    description: '説明',
    virtualized: '仮想化',
    howVirtualizationWorks: '仮想化の仕組み',
    theme: 'テーマ',
    scheme: 'ライト/ダーク',
    size: 'サイズ',
    density: '密度',
    densityNames: {
      spacious: 'ゆったり',
      comfortable: '標準',
      compact: 'コンパクト',
      dense: '高密度',
      tight: '最密',
    },
    language: '言語',
    light: 'ライト',
    dark: 'ダーク',
    auto: 'システムに合わせる',
    components: 'コンポーネント',
    settings: '設定',
    close: '閉じる',
  },
};

/** Labels of the language switch, in their own language. */
export const localeNames: Record<Locale, string> = {
  en: 'EN',
  'zh-TW': '中文',
  ja: '日本語',
};
