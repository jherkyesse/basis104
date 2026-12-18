import { useState } from 'react';
import {
  IoAddOutline,
  IoChevronDown,
  IoCopyOutline,
  IoDownloadOutline,
  IoBarChartOutline,
  IoConstructOutline,
  IoEllipsisHorizontal,
  IoGridOutline,
  IoHomeOutline,
  IoLayersOutline,
  IoNotificationsOutline,
  IoSettingsOutline,
  IoTrashOutline,
} from 'react-icons/io5';
import {
  Accordion,
  Breadcrumbs,
  Button,
  Checkbox,
  Input,
  Kbd,
  Menu,
  Pagination,
  TabBar,
} from 'components';
import type {
  BreadcrumbItem,
  MenuItem,
  TabBarVariant,
  TabItem,
} from 'components';
import type { DocPageData } from '../types';
import { perLocale, tr } from '../localize';

// ---- TabBar -----------------------------------------------------------------

const tabs = perLocale(() => [
  { key: 'simulation', label: tr('Booking Simulation') },
  { key: 'apply', label: tr('Apply MPCS') },
  { key: 'history', label: tr('History'), disabled: true },
]);

function TabBarDemo() {
  const [active, setActive] = useState('simulation');
  return (
    <>
      <TabBar data={tabs()} activeTab={active} onTabClick={setActive} />
      <p className="docsHint">
        {tr('activeTab:')} <code>{active}</code>
      </p>
    </>
  );
}

const viewTabs = perLocale((): TabItem[] => [
  { key: 'day', label: tr('Day') },
  { key: 'week', label: tr('Week') },
  { key: 'month', label: tr('Month') },
  { key: 'quarter', label: tr('Quarter') },
]);

function VariantsDemo() {
  return (
    <div className="docsStackFull">
      {(['line', 'pills', 'segmented', 'card'] as TabBarVariant[]).map(
        (variant) => (
          <div key={variant}>
            <div className="docsHint">
              <code>{variant}</code>
            </div>
            <TabBar
              variant={variant}
              data={viewTabs()}
              defaultActiveTab="week"
              aria-label={`${tr('View')} (${variant})`}
            />
          </div>
        ),
      )}
    </div>
  );
}

const appTabs = perLocale((): TabItem[] => [
  { key: 'home', label: tr('Home'), icon: <IoHomeOutline /> },
  { key: 'lots', label: tr('Lots'), icon: <IoLayersOutline />, badge: 12 },
  {
    key: 'alerts',
    label: tr('Alerts'),
    icon: <IoNotificationsOutline />,
    badge: 3,
  },
  { key: 'settings', label: tr('Settings'), icon: <IoSettingsOutline /> },
]);

function NavbarDemo() {
  return (
    <div className="docsStackFull">
      <TabBar
        variant="navbar"
        data={appTabs()}
        defaultActiveTab="lots"
        aria-label={tr('App')}
      />
      <div className="docsPhone">
        <div className="docsPhoneScreen" />
        <TabBar
          variant="navbar"
          stacked
          fullWidth
          data={appTabs()}
          defaultActiveTab="home"
          aria-label={tr('App (phone)')}
        />
      </div>
    </div>
  );
}

const sideTabs = perLocale((): TabItem[] => [
  { key: 'dashboard', label: tr('Dashboard'), icon: <IoGridOutline /> },
  { key: 'lots', label: tr('Lots'), icon: <IoLayersOutline />, badge: 128 },
  { key: 'tools', label: tr('Tools'), icon: <IoConstructOutline /> },
  { key: 'reports', label: tr('Reports'), icon: <IoBarChartOutline /> },
  {
    key: 'alerts',
    label: tr('Alerts'),
    icon: <IoNotificationsOutline />,
    badge: 3,
  },
  { key: 'settings', label: tr('Settings'), icon: <IoSettingsOutline /> },
]);

function SidebarDemo() {
  const [active, setActive] = useState('lots');
  return (
    <div className="docsSideLayout">
      <TabBar
        variant="sidebar"
        data={sideTabs()}
        activeTab={active}
        onTabClick={setActive}
        aria-label={tr('Sections')}
      />
      <div className="docsSideContent">
        <strong>{sideTabs().find((tab) => tab.key === active)?.label}</strong>
        <p className="docsHint">
          {tr('↑ ↓ move between sections when the bar has focus.')}
        </p>
      </div>
      <TabBar
        variant="line"
        orientation="vertical"
        data={viewTabs()}
        defaultActiveTab="day"
        aria-label={tr('View (vertical line)')}
      />
      <TabBar
        variant="pills"
        orientation="vertical"
        data={viewTabs()}
        defaultActiveTab="month"
        aria-label={tr('View (vertical pills)')}
      />
    </div>
  );
}

export const tabBarPage: DocPageData = {
  id: 'tabbar',
  title: 'TabBar',
  group: 'Navigation',
  description:
    'Tabs, segmented controls, app navbars and sidebars from one component. Tabs are native buttons in a tablist: the arrow keys move and select (Left/Right, or Up/Down when vertical), Home/End jump to the ends, and only the active tab is in the Tab order. The active tab is drawn by CSS from aria-selected: no indicator slides, nothing animates, and a hidden bold copy of each label keeps the width the same when the selection moves.',
  importCode: "import { TabBar } from 'basis104';",
  examples: [
    {
      title: 'Basic',
      code: `const [active, setActive] = useState('simulation');
<TabBar
  data={[
    { key: 'simulation', label: 'Booking Simulation' },
    { key: 'apply', label: 'Apply MPCS' },
    { key: 'history', label: 'History', disabled: true },
  ]}
  activeTab={active}
  onTabClick={setActive}
/>`,
      Demo: TabBarDemo,
    },
    {
      title: 'Variants',
      description:
        'line (underline), pills (filled), segmented (one control, like a switch with several choices) and card (folder tabs joined to the content). Without activeTab a TabBar keeps its own selection; defaultActiveTab sets the first one.',
      code: `<TabBar variant="line" data={tabs} defaultActiveTab="week" />
<TabBar variant="pills" data={tabs} defaultActiveTab="week" />
<TabBar variant="segmented" data={tabs} defaultActiveTab="week" />
<TabBar variant="card" data={tabs} defaultActiveTab="week" />`,
      Demo: VariantsDemo,
    },
    {
      title: 'Rounded navbar',
      description:
        'variant="navbar": a floating rounded bar for app navigation, with icons and badges. stacked puts the icons above the labels and fullWidth shares the width, for a bottom bar on phones. By design, corners follow the density: Dense caps them at 1.5× the field padding, and Tight makes every corner square, so a corner never cuts into the text.',
      code: `const tabs = [
  { key: 'home', label: 'Home', icon: <IoHomeOutline /> },
  { key: 'lots', label: 'Lots', icon: <IoLayersOutline />, badge: 12 },
  { key: 'alerts', label: 'Alerts', icon: <IoNotificationsOutline />, badge: 3 },
  { key: 'settings', label: 'Settings', icon: <IoSettingsOutline /> },
];
<TabBar variant="navbar" data={tabs} defaultActiveTab="lots" />
<TabBar variant="navbar" stacked fullWidth data={tabs} />`,
      Demo: NavbarDemo,
    },
    {
      title: 'Sidebar and vertical',
      description:
        'variant="sidebar" is a vertical list for a side column, with icons and counts. Any variant can be vertical with orientation="vertical".',
      code: `<TabBar variant="sidebar" data={sections} activeTab={active} onTabClick={setActive} />
<TabBar variant="line" orientation="vertical" data={tabs} />
<TabBar variant="pills" orientation="vertical" data={tabs} />`,
      Demo: SidebarDemo,
    },
  ],
  api: [
    {
      title: 'TabBar props',
      rows: [
        {
          name: 'data',
          type: 'TabItem[]',
          default: '[]',
          description: 'The tabs.',
        },
        {
          name: 'activeTab',
          type: 'string',
          description: 'Key of the active tab (controlled).',
        },
        {
          name: 'defaultActiveTab',
          type: 'string',
          description:
            'First active tab when uncontrolled; the first enabled tab by default.',
        },
        {
          name: 'onTabClick',
          type: '(key: string) => void',
          description: 'Called when a tab is chosen (click or arrow keys).',
        },
        {
          name: 'variant',
          type: "'line' | 'pills' | 'segmented' | 'card' | 'navbar' | 'sidebar'",
          default: "'line'",
          description: 'Look of the bar.',
        },
        {
          name: 'orientation',
          type: "'horizontal' | 'vertical'",
          default: "'horizontal' ('vertical' for sidebar)",
          description: 'Direction; also which arrow keys move.',
        },
        {
          name: 'fullWidth',
          type: 'boolean',
          default: 'false',
          description: 'Tabs share the full width.',
        },
        {
          name: 'stacked',
          type: 'boolean',
          default: 'false',
          description: 'Icons above labels.',
        },
        {
          name: 'aria-label',
          type: 'string',
          description: 'Name of the tablist.',
        },
      ],
    },
    {
      title: 'TabItem',
      nameLabel: 'Field',
      rows: [
        {
          name: 'key',
          type: 'string',
          required: true,
          description: 'Unique key.',
        },
        {
          name: 'label',
          type: 'ReactNode',
          required: true,
          description: 'Tab content (a string also reserves its bold width).',
        },
        { name: 'icon', type: 'ReactNode', description: 'Before the label.' },
        {
          name: 'badge',
          type: 'ReactNode',
          description: 'A count or short text after the label.',
        },
        { name: 'disabled', type: 'boolean', description: 'Cannot be chosen.' },
      ],
    },
  ],
};

// ---- Accordion --------------------------------------------------------------

const faq = perLocale(() => [
  {
    key: 'what',
    title: tr('What is a booking simulation?'),
    content: tr(
      'A dry run of a request against current capacity; nothing is reserved until you apply it.',
    ),
  },
  {
    key: 'how-long',
    title: tr('How long does a simulation take?'),
    content: tr(
      'Usually a few seconds. Large batches are queued and run in order.',
    ),
  },
  {
    key: 'history',
    title: tr('Where can I see past requests?'),
    content: tr('In the History tab, once it is enabled for your account.'),
  },
]);

export const accordionPage: DocPageData = {
  id: 'accordion',
  title: 'Accordion',
  group: 'Navigation',
  description:
    'Collapsible panels on native <details>. The browser opens and closes them, so toggling never re-renders; single-open mode uses the native name grouping.',
  importCode: "import { Accordion } from 'basis104';",
  examples: [
    {
      title: 'One open at a time',
      description: 'Opening a panel closes the others (the default).',
      code: `<Accordion items={faq} defaultOpenKeys={['what']} />`,
      Demo: () => <Accordion items={faq()} defaultOpenKeys={['what']} />,
    },
    {
      title: 'Multiple open, with a disabled panel',
      code: `<Accordion
  multiple
  defaultOpenKeys={['filters', 'columns']}
  items={[
    { key: 'filters', title: 'Filters', content: <Input label="Keyword" /> },
    { key: 'columns', title: 'Columns', content: <Checkbox checked label="Request ID" /> },
    { key: 'advanced', title: 'Advanced', content: '…', disabled: true },
  ]}
/>`,
      Demo: () => (
        <Accordion
          multiple
          defaultOpenKeys={['filters', 'columns']}
          items={[
            {
              key: 'filters',
              title: tr('Filters'),
              content: (
                <Input
                  label={tr('Keyword')}
                  placeholder={tr('Type to filter...')}
                />
              ),
            },
            {
              key: 'columns',
              title: tr('Columns'),
              content: (
                <>
                  <Checkbox checked label={tr('Request ID')} />
                  <Checkbox checked label={tr('Created By')} />
                  <Checkbox label={tr('Remark')} />
                </>
              ),
            },
            {
              key: 'advanced',
              title: tr('Advanced (disabled)'),
              content: tr('Not available.'),
              disabled: true,
            },
          ]}
        />
      ),
    },
  ],
  api: [
    {
      title: 'Accordion props',
      rows: [
        {
          name: 'items',
          type: 'AccordionItem[]',
          required: true,
          description: 'The panels.',
        },
        {
          name: 'multiple',
          type: 'boolean',
          default: 'false',
          description: 'Allow several panels open at once.',
        },
        {
          name: 'defaultOpenKeys',
          type: 'string[]',
          default: '[]',
          description: 'Panels open on first render.',
        },
        {
          name: 'onToggle',
          type: '(key: string, open: boolean) => void',
          description: 'Called whenever a panel opens or closes.',
        },
        {
          name: 'className',
          type: 'string',
          description: 'Extra class names.',
        },
      ],
    },
    {
      title: 'AccordionItem',
      nameLabel: 'Field',
      rows: [
        {
          name: 'key',
          type: 'string',
          required: true,
          description: 'Unique key.',
        },
        {
          name: 'title',
          type: 'ReactNode',
          required: true,
          description: 'Panel header.',
        },
        {
          name: 'content',
          type: 'ReactNode',
          required: true,
          description: 'Panel body.',
        },
        { name: 'disabled', type: 'boolean', description: 'Cannot be opened.' },
      ],
    },
  ],
};

// ---- Menu -------------------------------------------------------------------

const fileItems = perLocale((): MenuItem[] => [
  {
    key: 'new',
    label: tr('New lot'),
    icon: <IoAddOutline />,
    extra: <Kbd keys={['Ctrl', 'N']} />,
  },
  {
    key: 'copy',
    label: tr('Duplicate'),
    icon: <IoCopyOutline />,
    extra: <Kbd keys={['Ctrl', 'D']} />,
  },
  { key: 'export', label: tr('Export CSV'), icon: <IoDownloadOutline /> },
  { type: 'divider', key: 'd1' },
  { key: 'archive', label: tr('Archive'), disabled: true },
  {
    key: 'delete',
    label: tr('Delete'),
    icon: <IoTrashOutline />,
    danger: true,
  },
]);

function MenuDemo() {
  const [last, setLast] = useState('');
  return (
    <>
      <Menu
        trigger={<Button label={tr('Actions')} icon={<IoChevronDown />} />}
        items={fileItems()}
        onSelect={setLast}
      />
      <p className="docsHint">
        {tr('last selected:')} <code>{last || '-'}</code>
      </p>
    </>
  );
}

export const menuPage: DocPageData = {
  id: 'menu',
  title: 'Menu',
  group: 'Navigation',
  description:
    'A dropdown menu of actions opened from a button. It is a native popover: the browser puts it in the top layer (never clipped by overflow), and closes it on Escape or a click outside. Arrow keys, Home and End move between items.',
  importCode: "import { Menu } from 'basis104';",
  examples: [
    {
      title: 'Basic',
      description:
        'icon and extra (e.g. a shortcut) are optional; danger marks destructive actions.',
      code: `<Menu
  trigger={<Button label="Actions" icon={<IoChevronDown />} />}
  onSelect={(key) => console.log(key)}
  items={[
    { key: 'new', label: 'New lot', icon: <IoAddOutline />, extra: <Kbd keys={['Ctrl', 'N']} /> },
    { key: 'copy', label: 'Duplicate', icon: <IoCopyOutline />, extra: <Kbd keys={['Ctrl', 'D']} /> },
    { key: 'export', label: 'Export CSV', icon: <IoDownloadOutline /> },
    { type: 'divider', key: 'd1' },
    { key: 'archive', label: 'Archive', disabled: true },
    { key: 'delete', label: 'Delete', icon: <IoTrashOutline />, danger: true },
  ]}
/>`,
      Demo: MenuDemo,
    },
    {
      title: 'Groups and placement',
      description:
        'Group headings split long menus. placement picks the side; the menu flips when it does not fit.',
      code: `<Menu
  placement="bottom-end"
  trigger={<Button outline icon={<IoEllipsisHorizontal />} aria-label="More" />}
  items={[
    { type: 'group', key: 'g1', label: 'View' },
    { key: 'compact', label: 'Compact' },
    { key: 'comfortable', label: 'Comfortable' },
    { type: 'group', key: 'g2', label: 'Sort' },
    { key: 'newest', label: 'Newest first' },
    { key: 'oldest', label: 'Oldest first' },
  ]}
/>`,
      Demo: () => (
        <div className="docsInline">
          {(
            ['bottom-start', 'bottom-end', 'top-start', 'right-start'] as const
          ).map((placement) => (
            <Menu
              key={placement}
              placement={placement}
              trigger={<Button outline label={placement} />}
              items={[
                { type: 'group', key: 'g1', label: tr('View') },
                { key: 'compact', label: tr('Compact') },
                { key: 'comfortable', label: tr('Comfortable') },
                { type: 'group', key: 'g2', label: tr('Sort') },
                { key: 'newest', label: tr('Newest first') },
                { key: 'oldest', label: tr('Oldest first') },
              ]}
            />
          ))}
          <Menu
            placement="bottom-end"
            trigger={
              <Button
                outline
                icon={<IoEllipsisHorizontal />}
                aria-label={tr('More')}
              />
            }
            items={fileItems()}
          />
        </div>
      ),
    },
  ],
  api: [
    {
      title: 'Menu props',
      rows: [
        {
          name: 'trigger',
          type: 'ReactElement',
          required: true,
          description:
            'The element that opens the menu, usually a Button. It gets popoverTarget and the aria attributes.',
        },
        {
          name: 'items',
          type: 'MenuItem[]',
          required: true,
          description: 'Items, dividers and group headings.',
        },
        {
          name: 'onSelect',
          type: '(key: string) => void',
          description: "Called with the chosen item's key, after its onClick.",
        },
        {
          name: 'placement',
          type: "'top' | 'bottom' | 'left' | 'right' + '-start' | '-end'",
          default: "'bottom-start'",
          description:
            'Preferred side and alignment; flips when it does not fit.',
        },
        {
          name: 'className',
          type: 'string',
          description: 'Extra class on the menu.',
        },
      ],
    },
    {
      title: 'MenuItem',
      nameLabel: 'Field',
      rows: [
        {
          name: 'key',
          type: 'string',
          required: true,
          description: 'Unique key, passed to onSelect.',
        },
        {
          name: 'label',
          type: 'ReactNode',
          description: 'Item text (or group heading).',
        },
        {
          name: 'icon / extra',
          type: 'ReactNode',
          description: 'Icon on the left / text on the right, e.g. a shortcut.',
        },
        {
          name: 'disabled / danger',
          type: 'boolean',
          description: 'Not selectable / red, for destructive actions.',
        },
        {
          name: 'onClick',
          type: '() => void',
          description: 'Called when the item is chosen.',
        },
        {
          name: 'type',
          type: "'divider' | 'group'",
          description: 'A separator line, or a group heading.',
        },
      ],
    },
  ],
};

// ---- Breadcrumbs --------------------------------------------------------------

const trail = perLocale((): BreadcrumbItem[] => [
  {
    key: 'home',
    label: tr('Home'),
    href: '#/breadcrumbs',
    icon: <IoHomeOutline />,
  },
  { key: 'fab', label: 'FAB12', href: '#/breadcrumbs' },
  { key: 'route', label: tr('Route N05'), href: '#/breadcrumbs' },
  { key: 'step', label: tr('Step 0002.000'), href: '#/breadcrumbs' },
  { key: 'lot', label: tr('Lot TMNK01.1') },
]);

export const breadcrumbsPage: DocPageData = {
  id: 'breadcrumbs',
  title: 'Breadcrumbs',
  group: 'Navigation',
  description:
    'Where the page sits in the hierarchy. A nav with an ordered list; the last item is the current page (aria-current). Separators are decoration, hidden from screen readers.',
  importCode: "import { Breadcrumbs } from 'basis104';",
  examples: [
    {
      title: 'Separators',
      code: `<Breadcrumbs items={trail} />                      // slash
<Breadcrumbs items={trail} separator="chevron" />
<Breadcrumbs items={trail} separator="greater" />
<Breadcrumbs items={trail} separator="arrow" />
<Breadcrumbs items={trail} separator="dot" />`,
      Demo: () => (
        <div className="docsStackFull">
          {(['slash', 'chevron', 'greater', 'arrow', 'dot'] as const).map(
            (separator) => (
              <Breadcrumbs
                key={separator}
                items={trail()}
                separator={separator}
              />
            ),
          )}
        </div>
      ),
    },
    {
      title: 'Collapsed and back link',
      description:
        'maxItems keeps the first item and the last ones, with an ellipsis between. variant="back" shows only a link to the parent, for narrow screens and detail pages.',
      code: `<Breadcrumbs items={trail} maxItems={3} />
<Breadcrumbs items={trail} variant="back" />`,
      Demo: () => (
        <div className="docsStackFull">
          <Breadcrumbs items={trail()} maxItems={3} separator="chevron" />
          <Breadcrumbs items={trail()} variant="back" />
        </div>
      ),
    },
  ],
  api: [
    {
      title: 'Breadcrumbs props',
      rows: [
        {
          name: 'items',
          type: '{ key; label; href?; icon?; onClick? }[]',
          required: true,
          description: 'From the root to the current page.',
        },
        {
          name: 'separator',
          type: "'slash' | 'chevron' | 'greater' | 'arrow' | 'dot' | ReactNode",
          default: "'slash'",
          description: 'Built-in separator, or any node.',
        },
        {
          name: 'variant',
          type: "'trail' | 'back'",
          default: "'trail'",
          description: 'Every level, or only a "‹ parent" link.',
        },
        {
          name: 'maxItems',
          type: 'number',
          description:
            'Collapse the middle levels into an ellipsis above this count.',
        },
      ],
    },
  ],
};

// ---- Pagination ---------------------------------------------------------------

function PaginationDemo() {
  const [page, setPage] = useState(6);
  return (
    <>
      <Pagination page={page} total={1500} pageSize={15} onChange={setPage} />
      <p className="docsHint">
        {tr('page:')} <code>{page}</code> {tr('· rows')} {(page - 1) * 15 + 1}–
        {page * 15} {tr('of 1,500')}
      </p>
    </>
  );
}

export const paginationPage: DocPageData = {
  id: 'pagination',
  title: 'Pagination',
  group: 'Navigation',
  description:
    'Moves between pages of a list. Native buttons in a nav; the current page is marked with aria-current. The number of buttons stays the same as the page moves, so the control never changes width.',
  importCode: "import { Pagination } from 'basis104';",
  examples: [
    {
      title: 'Controlled',
      code: `const [page, setPage] = useState(6);
<Pagination page={page} total={1500} pageSize={15} onChange={setPage} />`,
      Demo: PaginationDemo,
    },
    {
      title: 'Variants',
      description:
        'siblingCount and boundaryCount set how many pages show around the current one and at the ends; simple shows only "page / count".',
      code: `<Pagination pageCount={50} defaultPage={25} siblingCount={2} />
<Pagination pageCount={50} variant="simple" />
<Pagination pageCount={8} rounded />`,
      Demo: () => (
        <div className="docsStackFull">
          <Pagination pageCount={50} defaultPage={25} siblingCount={2} />
          <Pagination pageCount={50} variant="simple" />
          <Pagination pageCount={8} rounded />
        </div>
      ),
    },
  ],
  api: [
    {
      title: 'Pagination props',
      rows: [
        {
          name: 'page',
          type: 'number',
          description: 'Controlled current page, from 1.',
        },
        {
          name: 'defaultPage',
          type: 'number',
          default: '1',
          description: 'Initial page when uncontrolled.',
        },
        {
          name: 'pageCount',
          type: 'number',
          description: 'Number of pages (or give total and pageSize).',
        },
        {
          name: 'total / pageSize',
          type: 'number',
          default: '– / 10',
          description: 'Item count and page size, to compute pageCount.',
        },
        {
          name: 'onChange',
          type: '(page: number) => void',
          description: 'Called with the new page.',
        },
        {
          name: 'siblingCount / boundaryCount',
          type: 'number',
          default: '1 / 1',
          description: 'Pages beside the current one / at each end.',
        },
        {
          name: 'variant',
          type: "'default' | 'simple'",
          default: "'default'",
          description: 'Page buttons, or only "page / count".',
        },
        {
          name: 'rounded',
          type: 'boolean',
          default: 'false',
          description:
            'Fully rounded (pill) ends. By design, Dense caps the corners and Tight makes them square.',
        },
      ],
    },
  ],
};
