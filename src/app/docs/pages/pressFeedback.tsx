import { useEffect, useRef, useState } from 'react';
import type {
  ReactNode,
  Dispatch,
  MutableRefObject,
  SetStateAction,
} from 'react';
import { flushSync } from 'react-dom';
import { Button, Shimmer, useLocale } from 'components';
import type { Locale } from 'components';
import HeroStat from '../HeroStat';
import { benchTextsEn, overviewText } from './overviewText';
import type { BenchTexts } from './overviewText';

// ---- Pipeline diagram -----------------------------------------------------------

type Cost = 'full' | 'part' | 'none';

const stages = ['JavaScript', 'Style', 'Layout', 'Paint', 'Composite'];

interface PipelineText {
  label: string;
  head: string;
  costs: Record<Cost, string>;
  approaches: { name: string; note: string }[];
  hint: string;
}

const pipelineText: Record<Locale, PipelineText> = {
  en: {
    label: 'Rendering work per press',
    head: 'Press feedback',
    costs: { full: 'runs', part: 'small', none: 'skipped' },
    approaches: [
      {
        name: 'React state (useState)',
        note: 'The component and its children re-render and React commits to the DOM before the browser does anything.',
      },
      {
        name: 'Size change (padding, margin, border, width)',
        note: 'The box changes size, so the parent and the elements around it are laid out again.',
      },
      {
        name: 'Colour change (background, box-shadow)',
        note: 'No layout, but the button is painted again.',
      },
      {
        name: 'transform: scale (basis104)',
        note: 'One style is matched by :active. The box keeps its size, so nothing is laid out; the content is scaled when layers are composited.',
      },
    ],
    hint: "small: Style matches one element; Paint covers only the button's own pixels, or nothing when the browser has put it on its own layer. Layout for React state depends on what the new class changes.",
  },
  'zh-TW': {
    label: '每次按壓的渲染工作',
    head: '按壓回饋',
    costs: { full: '執行', part: '少量', none: '略過' },
    approaches: [
      {
        name: 'React state（useState）',
        note: '在瀏覽器做任何事之前，元件與它的子元件會重新渲染，React 再把結果寫進 DOM。',
      },
      {
        name: '改變尺寸（padding、margin、border、width）',
        note: '方框的大小改變了，所以父層與周圍的元素都要重新排版。',
      },
      {
        name: '改變顏色（background、box-shadow）',
        note: '不用排版，但按鈕要重新繪製。',
      },
      {
        name: 'transform: scale（basis104）',
        note: ':active 只比對一條樣式。方框大小不變，所以什麼都不用排版；內容在圖層合成時才縮放。',
      },
    ],
    hint: '少量：Style 只比對一個元素；Paint 只涵蓋按鈕自己的像素，若瀏覽器已把它放在獨立圖層則完全不用繪製。React state 是否需要 Layout，取決於新的 class 改了什麼。',
  },
  ja: {
    label: '押すたびの描画処理',
    head: '押したときの反応',
    costs: { full: '実行', part: 'わずか', none: 'なし' },
    approaches: [
      {
        name: 'React の state（useState）',
        note: 'ブラウザーが何かする前に、コンポーネントと子が再描画され、React が DOM に反映します。',
      },
      {
        name: 'サイズの変更（padding、margin、border、width）',
        note: 'ボックスの大きさが変わるので、親と周りの要素のレイアウトがやり直しになります。',
      },
      {
        name: '色の変更（background、box-shadow）',
        note: 'レイアウトはありませんが、ボタンが再描画されます。',
      },
      {
        name: 'transform: scale（basis104）',
        note: ':active に一致するスタイルは 1 つだけ。ボックスの大きさは変わらないのでレイアウトはなく、内容はレイヤーの合成時に縮小されます。',
      },
    ],
    hint: 'わずか：Style は 1 つの要素だけを照合し、Paint はボタン自身のピクセルだけ、ブラウザーが独立したレイヤーに置いていれば何もしません。React の state で Layout が起きるかは、新しいクラスが何を変えるかによります。',
  },
};

const approachCosts: { costs: Cost[]; ours?: boolean }[] = [
  { costs: ['full', 'full', 'part', 'full', 'full'] },
  { costs: ['none', 'full', 'full', 'full', 'full'] },
  { costs: ['none', 'full', 'none', 'full', 'full'] },
  { costs: ['none', 'part', 'none', 'part', 'full'], ours: true },
];

export function PressPipeline() {
  const { locale } = useLocale();
  const text = pipelineText[locale];
  return (
    <div className="docsPipeline" role="table" aria-label={text.label}>
      <div className="docsPipelineRow docsPipelineHead" role="row">
        <span role="columnheader">{text.head}</span>
        {stages.map((stage) => (
          <span key={stage} role="columnheader">
            {stage}
          </span>
        ))}
      </div>
      {approachCosts.map(({ costs, ours }, row) => (
        <div
          key={text.approaches[row].name}
          className="docsPipelineRow"
          data-ours={ours || undefined}
          role="row"
        >
          <span role="rowheader">
            <strong>{text.approaches[row].name}</strong>
            <small>{text.approaches[row].note}</small>
          </span>
          {costs.map((cost, index) => (
            <span
              key={stages[index]}
              role="cell"
              className="docsPipelineCell"
              data-cost={cost}
              title={`${stages[index]}: ${text.costs[cost]}`}
            >
              {text.costs[cost]}
            </span>
          ))}
        </div>
      ))}
      <p className="docsHint">{text.hint}</p>
    </div>
  );
}

// ---- Benchmark -------------------------------------------------------------------

const BUTTONS = 300;
const PRESSES = 60;
const ROUNDS = 5;
const indexes = Array.from({ length: BUTTONS }, (_, index) => index);

type SetPressed = Dispatch<SetStateAction<number>>;

/** The usual React way: a parent keeps the pressed index in state. */
function StateButtons({
  controlRef,
}: {
  controlRef: MutableRefObject<SetPressed | null>;
}) {
  const [pressed, setPressed] = useState(-1);
  useEffect(() => {
    // eslint-disable-next-line no-param-reassign
    controlRef.current = setPressed;
  }, [controlRef]);
  return (
    <>
      {indexes.map((index) => (
        <Button
          key={index}
          label={`#${index}`}
          className={index === pressed ? 'benchPressed' : undefined}
        />
      ))}
    </>
  );
}

function median(values: number[]) {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

/** Average ms per press and release, median of ROUNDS rounds. */
function measure(
  press: (index: number, down: boolean) => void,
  host: HTMLElement,
) {
  const rounds: number[] = [];
  for (let round = 0; round < ROUNDS; round += 1) {
    const start = performance.now();
    for (let i = 0; i < PRESSES; i += 1) {
      const index = (i * 37) % BUTTONS;
      press(index, true);
      // Reading a size forces style and layout to run now, inside the timer.
      host.getBoundingClientRect();
      press(index, false);
      host.getBoundingClientRect();
    }
    rounds.push((performance.now() - start) / PRESSES);
  }
  return median(rounds);
}

function formatRatio(ratio: number) {
  return ratio < 10 ? ratio.toFixed(1) : String(Math.round(ratio));
}

export type BenchKey = 'react' | 'layout' | 'fromNone' | 'transform';

const BENCH_ORDER: BenchKey[] = ['react', 'layout', 'fromNone', 'transform'];

export type BenchResult = Record<BenchKey, number>;

/** Results as bars: neutral for the alternatives, the theme tint for ours. */
export function BenchChart({
  results,
  texts,
  showHeadline = false,
}: {
  results: BenchResult;
  texts: BenchTexts;
  showHeadline?: boolean;
}) {
  const slowest = Math.max(...BENCH_ORDER.map((key) => results[key]));
  const ours = results.transform;
  return (
    <>
      {showHeadline && (
        <HeroStat
          value={
            ours > 0 ? texts.headline(formatRatio(results.react / ours)) : '–'
          }
          unit={texts.headlineUnit}
          label={texts.headlineNote}
          from={{
            name: texts.names.react,
            value: `${results.react.toFixed(3)} ms`,
          }}
          to={{
            name: texts.names.transform,
            value: `${ours.toFixed(3)} ms`,
          }}
        />
      )}
      <div className="docsBenchResults" role="table">
        {BENCH_ORDER.map((key) => {
          const ms = results[key];
          const isOurs = key === 'transform';
          const ratio = !isOurs && ours > 0 ? formatRatio(ms / ours) : '';
          return (
            <div
              key={key}
              className="docsBenchRow"
              data-ours={isOurs || undefined}
              role="row"
              title={`${texts.names[key]}: ${ms.toFixed(3)} ms${ratio ? ` · ${texts.slower(ratio)}` : ''}`}
            >
              <span className="docsBenchName" role="rowheader">
                {texts.names[key]}
              </span>
              <span className="docsBenchTrack" role="presentation">
                <span
                  className="docsBenchBar"
                  style={{ width: `${Math.max((ms / slowest) * 100, 0.5)}%` }}
                />
              </span>
              <span className="docsBenchValue" role="cell">
                {ms.toFixed(3)} ms
                {ratio && <small> · {texts.slower(ratio)}</small>}
              </span>
            </div>
          );
        })}
      </div>
    </>
  );
}

export function PressBenchmark({
  runs = 1,
  autoRun = false,
  texts = benchTextsEn,
  showHeadline = false,
}: {
  /** Runs to average; each run takes the median of ROUNDS rounds. */
  runs?: number;
  /** Run once, shortly after the page has settled. */
  autoRun?: boolean;
  texts?: BenchTexts;
  showHeadline?: boolean;
}) {
  const stateHostRef = useRef<HTMLDivElement>(null);
  const domHostRef = useRef<HTMLDivElement>(null);
  const setPressedRef = useRef<SetPressed | null>(null);
  const [results, setResults] = useState<BenchResult | null>(null);
  const [running, setRunning] = useState(autoRun);

  function measureOnce(): BenchResult | null {
    const stateHost = stateHostRef.current;
    const domHost = domHostRef.current;
    const setPressed = setPressedRef.current;
    if (!stateHost || !domHost || !setPressed) return null;
    const contents = [
      ...domHost.querySelectorAll<HTMLElement>('.buttonContent'),
    ];
    const react = measure((index, down) => {
      flushSync(() => setPressed(down ? index : -1));
    }, stateHost);
    const layout = measure((index, down) => {
      contents[index].classList.toggle('benchPadding', down);
    }, domHost);
    // The common mistake: no transform at rest, so each press adds one.
    contents.forEach((content) => content.classList.add('benchNoTransform'));
    const fromNone = measure((index, down) => {
      contents[index].classList.toggle('benchScale', down);
    }, domHost);
    contents.forEach((content) => content.classList.remove('benchNoTransform'));
    // basis104: the content keeps scale(1) at rest; a press changes the value.
    const transform = measure((index, down) => {
      contents[index].classList.toggle('benchScale', down);
    }, domHost);
    return { react, layout, fromNone, transform };
  }

  function run() {
    const all: BenchResult[] = [];
    for (let i = 0; i < runs; i += 1) {
      const once = measureOnce();
      if (once) all.push(once);
    }
    if (all.length) {
      const average = Object.fromEntries(
        BENCH_ORDER.map((key) => [
          key,
          all.reduce((sum, result) => sum + result[key], 0) / all.length,
        ]),
      ) as BenchResult;
      setResults(average);
    }
    setRunning(false);
  }

  function start() {
    setRunning(true);
    // Let the "Running…" label paint before the page is busy.
    window.setTimeout(run, 50);
  }

  const runRef = useRef(run);
  runRef.current = run;
  useEffect(() => {
    if (!autoRun) return undefined;
    // After the page has rendered and settled, so the first paint is not held up.
    const timer = window.setTimeout(() => runRef.current(), 700);
    return () => window.clearTimeout(timer);
  }, [autoRun]);

  let buttonLabel = texts.run;
  if (running) buttonLabel = texts.running;
  else if (results) buttonLabel = texts.runAgain;

  return (
    <div className="docsBench">
      <div className="docsInline">
        <Button
          outline={!!results}
          label={buttonLabel}
          disabled={running}
          onClick={start}
        />
        <span className="docsHint">{texts.meta(runs)}</span>
      </div>
      {running && !results && (
        <div className="docsBenchResults">
          {BENCH_ORDER.map((key) => (
            <Shimmer key={key} height={18} />
          ))}
        </div>
      )}
      {results && (
        <BenchChart
          results={results}
          texts={texts}
          showHeadline={showHeadline}
        />
      )}
      <p className="docsHint">{texts.note}</p>
      {/* The buttons being measured: real, laid out, scrolled out of sight. */}
      <div className="docsBenchStage" aria-hidden="true" inert>
        <div ref={stateHostRef} className="docsBenchGrid">
          <StateButtons controlRef={setPressedRef} />
        </div>
        <div ref={domHostRef} className="docsBenchGrid">
          {indexes.map((index) => (
            <Button key={index} label={`#${index}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function PressFeedback() {
  const { locale } = useLocale();
  const scale = <code>transform: scale(0.92)</code>;
  const active = <code>:active</code>;
  const rest = <code>transform: scale(1)</code>;
  let body: ReactNode;
  if (locale === 'zh-TW') {
    body = (
      <>
        <h2 className="docsSectionTitle">為什麼用 transform: scale</h2>
        <p className="docsText">
          每一次按下按鈕都是一次畫面變化，而每一次畫面變化都要經過瀏覽器的渲染流程。變化從越後面的步驟開始，花的工作就越少。basis104
          的按壓回饋是對按鈕內容套用 {scale}，由 CSS 的 {active} 狀態觸發：
        </p>
        <ul className="docsList">
          <li>
            <strong>不經過 React 渲染。</strong>
            按下時不會改變任何 props 或 state，所以 React
            完全不用做事：由瀏覽器的樣式引擎比對 {active}。
          </li>
          <li>
            <strong>不重新排版。</strong>
            transform
            從不改變方框的大小，所以不論頁面上有多少按鈕，父層與相鄰元素都不會移動，也不用重新排版。
          </li>
          <li>
            <strong>沒有 transition。</strong>
            按壓在下一個畫格就顯示，使用者繼續操作時不會有動畫畫格在跑。
          </li>
          <li>
            <strong>平時就帶著 transform。</strong>
            沒按下時內容保持 {rest}。從沒有 transform 變成有 transform
            會讓元素得到新的 containing block，瀏覽器就得重新排版；只改變既有
            transform 的值則不會。下方的測試會顯示兩者的差距。
          </li>
        </ul>
        <PressPipeline />
        <h3 className="docsExampleTitle">實際量測</h3>
        <p className="docsText">
          同樣的 {BUTTONS}{' '}
          個按鈕，用四種方式按下。每次測試都在這個頁面、這台裝置上執行。
        </p>
      </>
    );
  } else if (locale === 'ja') {
    body = (
      <>
        <h2 className="docsSectionTitle">なぜ transform: scale なのか</h2>
        <p className="docsText">
          ボタンを押すたびに見た目が変わり、見た目の変化はすべてブラウザーの描画パイプラインを通ります。変化が後の段階から始まるほど、処理は少なくて済みます。basis104
          は CSS の {active} 状態で、ボタンの内容に {scale}{' '}
          をかけて押した反応を示します。
        </p>
        <ul className="docsList">
          <li>
            <strong>React の描画なし。</strong>
            押しても props も state も変わらないので、React は何もしません。
            {active} の照合はブラウザーのスタイルエンジンが行います。
          </li>
          <li>
            <strong>レイアウトなし。</strong>
            transform
            はボックスの大きさを変えないので、ページにボタンがいくつあっても、親や隣の要素が動いたりレイアウトし直されたりしません。
          </li>
          <li>
            <strong>トランジションなし。</strong>
            押した反応は次のフレームに表示され、ユーザーが作業を続けている間に動くアニメーションのフレームはありません。
          </li>
          <li>
            <strong>普段から transform を持つ。</strong>
            押していないときも内容は {rest} を保ちます。transform なしから
            transform
            ありに変わると要素に新しい包含ブロックができ、ブラウザーはレイアウトをやり直しますが、既存の
            transform
            の値を変えるだけならそうなりません。下のベンチマークでその差がわかります。
          </li>
        </ul>
        <PressPipeline />
        <h3 className="docsExampleTitle">計測する</h3>
        <p className="docsText">
          同じ {BUTTONS} 個のボタンを 4
          通りの方法で押します。計測はこのページ、この端末で行います。
        </p>
      </>
    );
  } else {
    body = (
      <>
        <h2 className="docsSectionTitle">Why transform: scale</h2>
        <p className="docsText">
          Every press of a button is a visual change, and every visual change
          goes through the browser&apos;s rendering pipeline. The later the step
          a change starts at, the less work it costs. basis104 gives press
          feedback with {scale} on the button&apos;s content, matched by the CSS{' '}
          {active} state:
        </p>
        <ul className="docsList">
          <li>
            <strong>No React render.</strong> Pressing changes no props and no
            state, so React does nothing at all: the browser&apos;s style engine
            matches {active}.
          </li>
          <li>
            <strong>No layout.</strong> A transform never changes the size of
            the box, so the parent and the neighbouring elements never move or
            get laid out again, however many buttons the page has.
          </li>
          <li>
            <strong>No transition.</strong> The press shows in the next frame;
            there are no animation frames to run while the user keeps working.
          </li>
          <li>
            <strong>A transform at rest.</strong> The content keeps {rest} when
            not pressed. Going from no transform to a transform gives the
            element a new containing block, and the browser lays it out again;
            changing the value of an existing transform does not. The benchmark
            below shows the difference.
          </li>
        </ul>
        <PressPipeline />
        <h3 className="docsExampleTitle">Measure it</h3>
        <p className="docsText">
          The same {BUTTONS} buttons, pressed four ways. Each run happens in
          this page, on this device.
        </p>
      </>
    );
  }
  return (
    <section>
      {body}
      <PressBenchmark texts={overviewText[locale].bench} />
    </section>
  );
}
