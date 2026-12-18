import { memo } from 'react';
import { Message } from 'components';
import type { Locale } from 'components';
import CodeBlock from './CodeBlock';
import LazyMount from './LazyMount';
import { docsText } from './i18n';
import { translate } from './localize';
import type { DocsText } from './i18n';
import type { ApiTable, DocPageData, Example } from './types';

/** Placeholder height for a demo not yet mounted (a typical grid demo). */
const LAZY_DEMO_HEIGHT = 340;

function ExampleBlock({
  example,
  text,
  locale,
  lazy,
}: {
  example: Example;
  text: DocsText;
  locale: Locale;
  /** Mount the demo after the first paint, when it nears the viewport. */
  lazy: boolean;
}) {
  const { title, description, code, Demo } = example;
  const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return (
    <section className="docsExample" aria-labelledby={id}>
      <h3 id={id} className="docsExampleTitle">
        {translate(title, locale)}
      </h3>
      {description && (
        <p className="docsText">{translate(description, locale)}</p>
      )}
      <div className="docsPreview">
        {lazy ? (
          <LazyMount minHeight={LAZY_DEMO_HEIGHT}>
            <Demo />
          </LazyMount>
        ) : (
          <Demo />
        )}
      </div>
      {/* Native disclosure: showing the code re-renders nothing. */}
      <details className="docsCodeToggle">
        <summary>{text.showCode}</summary>
        <CodeBlock code={code} />
      </details>
    </section>
  );
}

function ApiTableView({
  table,
  text,
  locale,
}: {
  table: ApiTable;
  text: DocsText;
  locale: Locale;
}) {
  const hasDefault = table.rows.some((row) => row.default !== undefined);
  return (
    <section className="docsApi">
      <h3 className="docsExampleTitle">{translate(table.title, locale)}</h3>
      <div className="docsTableWrap">
        <table className="docsTable">
          <thead>
            <tr>
              <th>
                {table.nameLabel
                  ? translate(table.nameLabel, locale)
                  : text.prop}
              </th>
              <th>{text.type}</th>
              {hasDefault && <th>{text.default}</th>}
              <th>{text.description}</th>
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row.name}>
                <td>
                  <code className="docsPropName">{row.name}</code>
                  {row.required && <span className="docsRequired">*</span>}
                </td>
                <td>
                  <code className="docsType">{row.type}</code>
                </td>
                {hasDefault && (
                  <td>{row.default ? <code>{row.default}</code> : '–'}</td>
                )}
                <td>{translate(row.description, locale)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/**
 * One documentation page. Memoized on the page object and the locale, so
 * state changes in the header (theme, size) never re-render a page full of
 * demos.
 */
function DocPage({ page, locale }: { page: DocPageData; locale: Locale }) {
  const text = docsText[locale];
  return (
    <article className="docsPage">
      <header className="docsPageHeader">
        <div className="docsGroupLabel">{text.groups[page.group]}</div>
        <h1 className="docsPageTitle">{translate(page.title, locale)}</h1>
        <p className="docsLead">{translate(page.description, locale)}</p>
        {page.virtualized && (
          <Message tag={text.virtualized} className="docsVirtualNote">
            {translate(page.virtualized, locale)}{' '}
            <a href="#/overview">{text.howVirtualizationWorks}</a>
          </Message>
        )}
        {page.importCode && <CodeBlock code={page.importCode} />}
      </header>
      {page.content}
      {!!page.examples?.length && (
        <>
          <h2 className="docsSectionTitle">{text.examples}</h2>
          {page.examples.map((example) => (
            <ExampleBlock
              key={example.title}
              example={example}
              text={text}
              locale={locale}
              lazy={!!page.virtualized}
            />
          ))}
        </>
      )}
      {page.virtualized && page.extra ? (
        <LazyMount minHeight={LAZY_DEMO_HEIGHT}>{page.extra}</LazyMount>
      ) : (
        page.extra
      )}
      {!!page.api?.length && (
        <>
          <h2 className="docsSectionTitle">{text.api}</h2>
          {page.api.map((table) => (
            <ApiTableView
              key={table.title}
              table={table}
              text={text}
              locale={locale}
            />
          ))}
        </>
      )}
    </article>
  );
}

export default memo(DocPage);
