import { useState } from 'react';
import { TabBar } from 'components';
import CodeBlock from '../CodeBlock';
import { tr } from '../localize';
import type { DocPageData } from '../types';

type Manager = 'npm' | 'pnpm' | 'yarn' | 'bun';

const managers: Manager[] = ['npm', 'pnpm', 'yarn', 'bun'];

const addCommand: Record<Manager, string> = {
  npm: 'npm install basis104',
  pnpm: 'pnpm add basis104',
  yarn: 'yarn add basis104',
  bun: 'bun add basis104',
};

const createCommand: Record<Manager, string> = {
  npm: 'npm create vite@latest my-app -- --template react-ts',
  pnpm: 'pnpm create vite my-app --template react-ts',
  yarn: 'yarn create vite my-app --template react-ts',
  bun: 'bun create vite my-app --template react-ts',
};

const runCommand: Record<Manager, string> = {
  npm: 'npm run dev',
  pnpm: 'pnpm dev',
  yarn: 'yarn dev',
  bun: 'bun run dev',
};

const managerTabs = managers.map((key) => ({ key, label: key }));

function Installation() {
  // One choice for every command on the page.
  const [manager, setManager] = useState<Manager>('npm');

  return (
    <>
      <h2 className="docsSectionTitle">{tr('1. Install')}</h2>
      <p className="docsText">
        {tr(
          'Pick your package manager; every command on this page follows the choice. React 19 and react-dom 19 are peer dependencies. TypeScript types ship with the package, so there is no @types package to add.',
        )}
      </p>
      <TabBar
        data={managerTabs}
        activeTab={manager}
        onTabClick={(key) => setManager(key as Manager)}
      />
      <CodeBlock code={addCommand[manager]} />

      <h3 className="docsExampleTitle">{tr('Starting a new project')}</h3>
      <p className="docsText">
        {tr(
          'No project yet? Vite creates a React + TypeScript app in a few seconds. Then add basis104 to it and start the dev server.',
        )}
      </p>
      <CodeBlock
        code={`${createCommand[manager]}
cd my-app
${addCommand[manager]}
${runCommand[manager]}`}
      />

      <h2 className="docsSectionTitle">{tr('2. Import the styles once')}</h2>
      <p className="docsText">
        {tr(
          'One stylesheet holds every theme, size, density and component style. Import it once, in the entry file, before your own styles.',
        )}
      </p>
      <CodeBlock
        code={`// src/main.tsx
import 'basis104/basis104.css';
import './index.css'; // your own styles after it`}
      />

      <h2 className="docsSectionTitle">{tr('3. Choose a theme')}</h2>
      <p className="docsText">
        {tr(
          'Themes and colour schemes are attributes on body; size and density are attributes on any element and apply to everything inside it. Changing them later re-renders nothing.',
        )}
      </p>
      <CodeBlock
        code={`// src/main.tsx
document.body.dataset.theme = 'basic';
document.body.dataset.scheme = 'auto'; // light, dark or auto (follows the OS)`}
      />

      <h2 className="docsSectionTitle">{tr('4. Use the components')}</h2>
      <p className="docsText">
        {tr(
          'Import components by name. LocaleProvider sets the language of the built-in texts; without it they are in English.',
        )}
      </p>
      <CodeBlock
        code={`// src/App.tsx
import { Button, LocaleProvider, NoticeHost, notice } from 'basis104';

export default function App() {
  return (
    <LocaleProvider locale="en">{/* 'en' | 'zh-TW' | 'ja' */}
      <div data-size="md" data-density="compact">
        <Button label="Save" onClick={() => notice.success('Saved.')} />
        <NoticeHost />
      </div>
    </LocaleProvider>
  );
}`}
      />

      <h2 className="docsSectionTitle">{tr('More')}</h2>
      <h3 className="docsExampleTitle">{tr('Sass source')}</h3>
      <p className="docsText">
        {tr(
          'To change the styles at the source, import the Sass files instead of the CSS file, in this order. Sass must be installed in your project.',
        )}
      </p>
      <CodeBlock
        code={`@use 'basis104/scss/theme.scss';
@use 'basis104/scss/size.scss';
@use 'basis104/scss/common.scss';
@use 'basis104/scss/grid.scss';
@use 'basis104/scss/custom.scss';`}
      />
      <h3 className="docsExampleTitle">{tr('Server rendering')}</h3>
      <p className="docsText">
        {tr(
          'The components run in the browser. In Next.js or another server-rendering framework, use them in client components. Grid, Table and Excel measure the page, so render them only on the client.',
        )}
      </p>
      <CodeBlock
        code={`'use client';

import { Grid } from 'basis104';`}
      />
    </>
  );
}

export const installationPage: DocPageData = {
  id: 'installation',
  title: 'Installation',
  group: 'Getting started',
  description:
    'Add basis104 to a React project in a few steps: install the package, import the stylesheet once, choose a theme and use the components.',
  content: <Installation />,
};
