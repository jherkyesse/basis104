import type { DocPageData } from './types';
import { themingPage } from './pages/gettingStarted';
import { overviewPage } from './pages/overview';
import { installationPage } from './pages/installation';
import { buttonPage, dividerPage, layoutPage } from './pages/general';
import {
  calendarPage,
  checkboxPage,
  datePickerPage,
  dropdownPage,
  inputPage,
  radioPage,
  sliderPage,
  switchPage,
  textareaPage,
} from './pages/form';
import {
  accordionPage,
  breadcrumbsPage,
  menuPage,
  paginationPage,
  tabBarPage,
} from './pages/navigation';
import {
  drawerPage,
  messagePage,
  modalPage,
  noticePage,
  progressPage,
  shimmerPage,
  tooltipPage,
} from './pages/feedback';
import { excelPage, gridPage, tablePage } from './pages/dataDisplay';
import { tagPage } from './pages/tag';

export { docGroups } from './types';
export type { DocPageData } from './types';

/** Every page, in sidebar order within each group. */
export const docPages: DocPageData[] = [
  overviewPage,
  installationPage,
  themingPage,
  buttonPage,
  layoutPage,
  dividerPage,
  tagPage,
  inputPage,
  textareaPage,
  checkboxPage,
  radioPage,
  switchPage,
  dropdownPage,
  sliderPage,
  calendarPage,
  datePickerPage,
  tabBarPage,
  menuPage,
  breadcrumbsPage,
  paginationPage,
  accordionPage,
  modalPage,
  drawerPage,
  noticePage,
  messagePage,
  progressPage,
  shimmerPage,
  tooltipPage,
  tablePage,
  excelPage,
  gridPage,
];
