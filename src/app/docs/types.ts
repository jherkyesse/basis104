import type { ComponentType, ReactNode } from 'react';

/** One row of a props (or methods, options, CSS variables) table. */
export interface PropDoc {
  name: string;
  type: string;
  default?: string;
  required?: boolean;
  description: ReactNode;
}

export interface ApiTable {
  title: string;
  /** Header of the first column; defaults to "Prop". */
  nameLabel?: string;
  rows: PropDoc[];
}

export interface Example {
  title: string;
  description?: ReactNode;
  /** Source shown under the demo. */
  code: string;
  Demo: ComponentType;
}

export interface DocPageData {
  id: string;
  title: string;
  group: DocGroup;
  description: ReactNode;
  /** Shown as the import line at the top of the page. */
  importCode?: string;
  /**
   * How the component is virtualized. Pages with it get a "Virtualized" badge
   * in the sidebar and a note under the title.
   */
  virtualized?: ReactNode;
  /** Free content shown before the examples (overview pages). */
  content?: ReactNode;
  /** Free content shown after the examples, before the API tables. */
  extra?: ReactNode;
  examples?: Example[];
  api?: ApiTable[];
}

export type DocGroup =
  | 'Getting started'
  | 'General'
  | 'Form'
  | 'Navigation'
  | 'Feedback'
  | 'Data display';

export const docGroups: DocGroup[] = [
  'Getting started',
  'General',
  'Form',
  'Navigation',
  'Feedback',
  'Data display',
];
