import type { ReactNode } from 'react';

/**
 * A small syntax highlighter for the code samples (TSX, TS and CSS), so the
 * docs need no highlighting library. It is a single left-to-right scan with
 * sticky regular expressions; the colours come from CSS classes.
 */

type Kind =
  | 'comment'
  | 'string'
  | 'number'
  | 'keyword'
  | 'tag'
  | 'component'
  | 'attr'
  | 'type'
  | 'fn'
  | 'prop'
  | 'punct';

interface Token {
  kind: Kind | null;
  text: string;
}

const KEYWORDS = new Set([
  'import',
  'from',
  'export',
  'default',
  'const',
  'let',
  'var',
  'function',
  'return',
  'if',
  'else',
  'for',
  'of',
  'in',
  'new',
  'typeof',
  'interface',
  'type',
  'extends',
  'as',
  'async',
  'await',
  'true',
  'false',
  'null',
  'undefined',
  'this',
]);

const TS_RULES: [Kind | 'ident' | 'jsxOpen' | 'other', RegExp][] = [
  ['comment', /\/\/[^\n]*|\/\*[\s\S]*?\*\//y],
  ['string', /'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`/y],
  ['jsxOpen', /<\/?(?=[A-Za-z])/y],
  ['number', /\b\d[\d_]*(?:\.\d+)?\b/y],
  ['ident', /[A-Za-z_$][\w$]*/y],
  ['other', /\s+|[^\sA-Za-z_$\d'"`/<]+|[/<]/y],
];

/** The first rule that matches at `index`, with the matched text. */
function matchAt<R>(
  rules: [R, RegExp][],
  code: string,
  index: number,
): [R, string] | null {
  let found: [R, string] | null = null;
  rules.some(([rule, pattern]) => {
    // eslint-disable-next-line no-param-reassign -- sticky regexps need it
    pattern.lastIndex = index;
    const match = pattern.exec(code);
    if (!match || !match[0]) return false;
    found = [rule, match[0]];
    return true;
  });
  return found;
}

const CALL = /\s*(?:=\s*(?:async\s*)?)?\(/y;

/** Whether a call or a function assignment follows at `index`. */
function callsAt(code: string, index: number) {
  CALL.lastIndex = index;
  return CALL.test(code);
}

function tokenizeTs(code: string): Token[] {
  const tokens: Token[] = [];
  let index = 0;
  // Inside a JSX tag (between `<Name` and `>`), at brace depth 0.
  let inTag = false;
  let tagName = false;
  let depth = 0;
  while (index < code.length) {
    const found = matchAt(TS_RULES, code, index);
    if (!found) {
      tokens.push({ kind: null, text: code[index] });
      index += 1;
    } else {
      const [rule, text] = found;
      let kind: Kind | null = null;
      if (rule === 'jsxOpen') {
        kind = 'punct';
        inTag = true;
        tagName = true;
        depth = 0;
      } else if (rule === 'ident') {
        if (tagName) {
          kind = /^[A-Z]/.test(text) ? 'component' : 'tag';
          tagName = false;
        } else if (inTag && depth === 0) {
          kind = 'attr';
        } else if (KEYWORDS.has(text)) {
          kind = 'keyword';
        } else if (callsAt(code, index + text.length)) {
          kind = 'fn';
        } else if (/^[A-Z]/.test(text)) {
          kind = 'type';
        }
      } else if (rule === 'other') {
        depth = Math.max(
          depth +
            (text.match(/\{/g)?.length ?? 0) -
            (text.match(/\}/g)?.length ?? 0),
          0,
        );
        // `>` at depth 0 ends the tag; `=>` inside braces does not.
        if (inTag && depth === 0 && text.includes('>')) inTag = false;
        tagName = false;
      } else {
        kind = rule;
      }
      tokens.push({ kind, text });
      index += text.length;
    }
  }
  return tokens;
}

const CSS_RULES: [Kind | null, RegExp][] = [
  ['comment', /\/\*[\s\S]*?\*\//y],
  ['string', /'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"/y],
  // A property name: at the start of a declaration, before a colon.
  ['prop', /--?[A-Za-z][\w-]*(?=\s*:)|[a-z-]+(?=\s*:[^:{]*;)/y],
  ['fn', /[A-Za-z-]+(?=\()/y],
  ['number', /#[\da-fA-F]{3,8}\b|-?\d*\.?\d+(?:px|em|rem|%|ms|s|deg)?/y],
  ['tag', /[.#]?[A-Za-z_][\w-]*|\[[^\]]*\]/y],
  [null, /\s+|[^\s]/y],
];

function tokenizeCss(code: string): Token[] {
  const tokens: Token[] = [];
  let index = 0;
  let depth = 0;
  while (index < code.length) {
    // The last rule matches any character, so there is always a match.
    const [kind, text] = matchAt(CSS_RULES, code, index) ?? [null, code[index]];
    if (text === '{') depth += 1;
    if (text === '}') depth = Math.max(depth - 1, 0);
    // Selectors only outside blocks; words inside are values.
    tokens.push({ kind: kind === 'tag' && depth > 0 ? null : kind, text });
    index += text.length;
  }
  return tokens;
}

function isCss(code: string) {
  return (
    !/\bimport\b|=>|<[A-Za-z]/.test(code) &&
    /[^{}]+\{\s*\n?\s*-{0,2}[a-z-]+\s*:/.test(code)
  );
}

/** The code as spans with a class per token kind. */
export function highlight(code: string): ReactNode[] {
  const tokens = isCss(code) ? tokenizeCss(code) : tokenizeTs(code);
  // Merge neighbours of the same kind to keep the DOM small.
  const merged: Token[] = [];
  tokens.forEach((token) => {
    const last = merged[merged.length - 1];
    if (last && last.kind === token.kind) last.text += token.text;
    else merged.push({ ...token });
  });
  return merged.map((token, i) =>
    token.kind ? (
      // Tokens never reorder: the index is a stable key.
      // eslint-disable-next-line react/no-array-index-key
      <span key={i} className={`tok-${token.kind}`}>
        {token.text}
      </span>
    ) : (
      token.text
    ),
  );
}
