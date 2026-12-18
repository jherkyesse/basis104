import { useMemo, useRef, useState } from 'react';
import { IoCheckmark, IoCopyOutline } from 'react-icons/io5';
import { useLocale } from 'components';
import classNames from 'utils/classNames';
import { highlight } from './highlight';

const copiedText = { en: 'Copied', 'zh-TW': '已複製', ja: 'コピーしました' };

/** A code sample with a copy button in its top-right corner. */
function CodeBlock({ code, className }: { code: string; className?: string }) {
  const { locale, t } = useLocale();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(0);
  const text = code.trim();
  const highlighted = useMemo(() => highlight(text), [text]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return;
    }
    setCopied(true);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className={classNames('docsCodeBlock', className)}>
      <pre className="docsCode">
        <code>{highlighted}</code>
      </pre>
      <button
        type="button"
        className="docsCopyButton"
        aria-label={copied ? copiedText[locale] : t.copy}
        title={copied ? copiedText[locale] : t.copy}
        data-copied={copied || undefined}
        onClick={copy}
      >
        {copied ? <IoCheckmark aria-hidden /> : <IoCopyOutline aria-hidden />}
        <span className="docsCopyLabel">
          {copied ? copiedText[locale] : t.copy}
        </span>
      </button>
    </div>
  );
}

export default CodeBlock;
