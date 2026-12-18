import {
  useEffect,
  useLayoutEffect,
  useState,
  useSyncExternalStore,
} from 'react';
import type { ReactNode } from 'react';
import { useLocalStorage } from 'react-use';
import {
  IoCloseOutline,
  IoContrastOutline,
  IoLogoGithub,
  IoLogoNpm,
  IoMenuOutline,
  IoMoonOutline,
  IoSettingsOutline,
  IoSunnyOutline,
} from 'react-icons/io5';
import { Dropdown, LocaleProvider, NoticeHost, locales } from 'components';
import type { Locale } from 'components';
import { docGroups, docPages } from './docs';
import DocPage from './docs/DocPage';
import { docsText, localeNames } from './docs/i18n';
import { setDocsLocale, translate } from './docs/localize';
import { densities, schemes, sizeFontPx, sizes, themes } from './docs/settings';
import type { Density, Scheme, Size, Theme } from './docs/settings';
import './docs/docs.scss';

const themeOptions = themes.map((theme) => ({ value: theme, text: theme }));
const sizeOptions = sizes.map((size) => ({
  value: size,
  text: `${size} (${sizeFontPx[size]}px)`,
}));
const schemeIcons: Record<Scheme, ReactNode> = {
  light: <IoSunnyOutline />,
  dark: <IoMoonOutline />,
  auto: <IoContrastOutline />,
};

function pick<T extends string>(
  list: readonly T[],
  value: unknown,
  fallback: T,
) {
  return list.includes(value as T) ? (value as T) : fallback;
}

function browserLocale(): Locale {
  const language = navigator.language.toLowerCase();
  if (language.startsWith('zh')) return 'zh-TW';
  if (language.startsWith('ja')) return 'ja';
  return 'en';
}

// ---- Hash routing: #/button → the Button page --------------------------------

function subscribeToHash(listener: () => void) {
  window.addEventListener('hashchange', listener);
  return () => window.removeEventListener('hashchange', listener);
}
function getHash() {
  return window.location.hash;
}
function usePageId() {
  const hash = useSyncExternalStore(subscribeToHash, getHash, getHash);
  const id = hash.replace(/^#\/?/, '');
  return docPages.some((page) => page.id === id) ? id : docPages[0].id;
}

/**
 * One setting in the toolbar. The caption shows only in the phone settings
 * drawer; in the desktop header the controls sit in one row without it.
 */
function ToolbarItem({
  caption,
  children,
}: {
  caption: string;
  children: ReactNode;
}) {
  return (
    <div className="docsToolbarItem">
      <span className="docsToolbarCaption" aria-hidden>
        {caption}
      </span>
      {children}
    </div>
  );
}

/** A row of toggle buttons; the chosen one is aria-pressed. */
function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
  render,
  title,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  render: (option: T) => ReactNode;
  title?: (option: T) => string;
}) {
  return (
    <div className="docsSegmented" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === value}
          title={title?.(option)}
          aria-label={title?.(option)}
          onClick={() => onChange(option)}
        >
          {render(option)}
        </button>
      ))}
    </div>
  );
}

/**
 * Theme, scheme, size, density and language. All but the language are attributes:
 * changing them re-renders only this toolbar, and CSS restyles the page.
 */
function Toolbar({
  locale,
  onLocaleChange,
}: {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
}) {
  const text = docsText[locale];
  const [storedTheme, setTheme] = useLocalStorage<Theme>('theme', 'basic');
  const [storedScheme, setScheme] = useLocalStorage<Scheme>('scheme', 'light');
  const [storedSize, setSize] = useLocalStorage<Size>('size', 'md');
  const theme = pick(themes, storedTheme, 'basic');
  const scheme = pick(schemes, storedScheme, 'light');
  const size = pick(sizes, storedSize, 'md');
  const [storedDensity, setDensity] = useLocalStorage<Density>(
    'density',
    'compact',
  );
  const density = pick(densities, storedDensity, 'compact');

  useLayoutEffect(() => {
    document.body.dataset.theme = theme;
  }, [theme]);
  useLayoutEffect(() => {
    document.body.dataset.scheme = scheme;
  }, [scheme]);
  useLayoutEffect(() => {
    const app = document.getElementById('app');
    if (app) app.dataset.size = size;
  }, [size]);
  useLayoutEffect(() => {
    const app = document.getElementById('app');
    if (app) app.dataset.density = density;
  }, [density]);

  return (
    <div className="docsToolbar">
      <ToolbarItem caption={text.language}>
        <Segmented
          label={text.language}
          options={locales}
          value={locale}
          onChange={onLocaleChange}
          render={(option) => localeNames[option]}
        />
      </ToolbarItem>
      <ToolbarItem caption={text.scheme}>
        <Segmented
          label={text.scheme}
          options={schemes}
          value={scheme}
          onChange={setScheme}
          render={(option) => schemeIcons[option]}
          title={(option) => text[option]}
        />
      </ToolbarItem>
      <ToolbarItem caption={text.theme}>
        <Dropdown
          className="docsToolbarTheme"
          labelPosition="left"
          label={text.theme}
          options={themeOptions}
          value={theme}
          onChange={(value) => setTheme(pick(themes, value, 'basic'))}
        />
      </ToolbarItem>
      <ToolbarItem caption={text.size}>
        <Dropdown
          className="docsToolbarSize"
          labelPosition="left"
          label={text.size}
          options={sizeOptions}
          value={size}
          onChange={(value) => setSize(pick(sizes, value, 'md'))}
        />
      </ToolbarItem>
      <ToolbarItem caption={text.density}>
        <Dropdown
          className="docsToolbarDensity"
          labelPosition="left"
          label={text.density}
          options={densities.map((value) => ({
            value,
            text: text.densityNames[value],
          }))}
          value={density}
          onChange={(value) => setDensity(pick(densities, value, 'compact'))}
        />
      </ToolbarItem>
    </div>
  );
}

function Sidebar({
  activeId,
  locale,
  id,
}: {
  activeId: string;
  locale: Locale;
  id: string;
}) {
  const text = docsText[locale];
  return (
    <nav id={id} className="docsSidebar" aria-label={text.components}>
      {docGroups.map((group) => (
        <div key={group} className="docsNavGroup">
          <div className="docsNavGroupTitle">{text.groups[group]}</div>
          {docPages
            .filter((page) => page.group === group)
            .map((page) => (
              <a
                key={page.id}
                href={`#/${page.id}`}
                className="docsNavLink"
                aria-current={page.id === activeId ? 'page' : undefined}
              >
                {translate(page.title, locale)}
                {page.virtualized && (
                  <span className="docsNavTag" title={text.virtualized}>
                    V
                  </span>
                )}
              </a>
            ))}
        </div>
      ))}
    </nav>
  );
}

export default function App() {
  const pageId = usePageId();
  const page = docPages.find(({ id }) => id === pageId) ?? docPages[0];
  const [storedLocale, setLocale] = useLocalStorage<Locale>(
    'locale',
    browserLocale(),
  );
  const locale = pick(locales, storedLocale, 'en');
  // Demo text (tr) reads the language while the page renders; the page is
  // keyed by it below, so a language change builds the demos again.
  setDocsLocale(locale);

  // Phones: the sidebar is a drawer behind the menu button on the left, the
  // settings a drawer behind the gear on the right. One is open at a time.
  const [navOpen, setNavOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  useEffect(() => {
    window.scrollTo(0, 0);
    setNavOpen(false);
    setSettingsOpen(false);
  }, [page]);
  useEffect(() => {
    if (!navOpen && !settingsOpen) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setNavOpen(false);
      setSettingsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [navOpen, settingsOpen]);
  useEffect(() => {
    document.title = `${translate(page.title, locale)} · basis104 UI`;
  }, [page, locale]);
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <LocaleProvider locale={locale}>
      {/* data-size is set by the Toolbar, straight on the element. */}
      <div
        id="app"
        data-nav-open={navOpen || undefined}
        data-settings-open={settingsOpen || undefined}
      >
        <header className="docsHeader">
          <button
            type="button"
            className="docsMenuButton"
            aria-label={docsText[locale].components}
            aria-expanded={navOpen}
            aria-controls="docs-sidebar"
            onClick={() => {
              setSettingsOpen(false);
              setNavOpen((open) => !open);
            }}
          >
            {navOpen ? <IoCloseOutline /> : <IoMenuOutline />}
          </button>
          <a href="#/overview" className="docsBrand">
            <span className="docsLogo" aria-hidden>
              b
            </span>
            basis104 <span className="docsBrandMuted">UI</span>
          </a>
          <nav className="docsHeaderLinks" aria-label="basis104">
            <a
              className="docsHeaderLink"
              href="https://github.com/jherkyesse/basis104"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <IoLogoGithub aria-hidden />
            </a>
            <a
              className="docsHeaderLink"
              href="https://www.npmjs.com/package/basis104"
              target="_blank"
              rel="noreferrer"
              aria-label="npm"
              title="npm"
            >
              <IoLogoNpm aria-hidden />
            </a>
          </nav>
          <button
            type="button"
            className="docsMenuButton docsSettingsButton"
            aria-label={docsText[locale].settings}
            aria-expanded={settingsOpen}
            aria-controls="docs-settings"
            onClick={() => {
              setNavOpen(false);
              setSettingsOpen((open) => !open);
            }}
          >
            <IoSettingsOutline />
          </button>
          {settingsOpen && (
            // A tap outside the drawer closes it; Escape does too.
            // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
            <div
              className="docsNavBackdrop docsSettingsBackdrop"
              onClick={() => setSettingsOpen(false)}
            />
          )}
          {/* Desktop: the pickers in the header row. Phones: a drawer on the right. */}
          <div
            id="docs-settings"
            className="docsSettings"
            role="group"
            aria-label={docsText[locale].settings}
          >
            <div className="docsSettingsHead">
              <span>{docsText[locale].settings}</span>
              <button
                type="button"
                className="docsMenuButton"
                aria-label={docsText[locale].close}
                onClick={() => setSettingsOpen(false)}
              >
                <IoCloseOutline />
              </button>
            </div>
            <Toolbar locale={locale} onLocaleChange={setLocale} />
          </div>
        </header>
        <div className="docsLayout">
          <Sidebar id="docs-sidebar" activeId={page.id} locale={locale} />
          {navOpen && (
            // A tap outside the drawer closes it; Escape does too.
            // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
            <div
              className="docsNavBackdrop"
              onClick={() => setNavOpen(false)}
            />
          )}
          <main className="docsMain">
            {/* key: a new page mounts its own demos and unmounts the old ones. */}
            <DocPage key={`${page.id}:${locale}`} page={page} locale={locale} />
          </main>
        </div>
        <NoticeHost />
      </div>
    </LocaleProvider>
  );
}
