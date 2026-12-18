import type { CSSProperties, ReactNode } from 'react';
import classNames from 'utils/classNames';
import type { ButtonColor } from './Button';
import { useLocale } from './locale';

export interface ProgressProps {
  /** Current value; leave it undefined for an indeterminate bar. */
  value?: number;
  max?: number;
  /** Text above the bar, e.g. "Uploading". */
  label?: ReactNode;
  /** Show the percentage on the right of the label. */
  showValue?: boolean;
  color?: ButtonColor;
  /** Bar height in px. */
  height?: number;
  rounded?: boolean;
  className?: string;
}

/**
 * A progress bar. The fill is scaled with transform: scaleX(), so updating the
 * value changes one CSS variable and the browser neither lays out nor paints
 * the bar again. An indeterminate bar sweeps with transform only, and stops
 * for users who prefer reduced motion.
 */
function Progress({
  value,
  max = 100,
  label,
  showValue = false,
  color = 'tint',
  height = 6,
  rounded = true,
  className,
}: ProgressProps) {
  const { t } = useLocale();
  const indeterminate = value === undefined;
  const ratio = indeterminate ? 0 : Math.min(Math.max(value / max, 0), 1);
  const percent = Math.round(ratio * 100);
  const style = {
    '--progress': ratio,
    '--progress-color': `var(--${color === 'tint' ? 'tint-color' : color})`,
    '--progress-height': `${height}px`,
  } as CSSProperties;
  return (
    <div
      className={classNames('progress', className)}
      data-rounded={rounded || undefined}
      data-indeterminate={indeterminate || undefined}
      style={style}
    >
      {(label !== undefined || (showValue && !indeterminate)) && (
        <div className="progressHeader">
          <span>{label}</span>
          {showValue && !indeterminate && <span>{percent}%</span>}
        </div>
      )}
      <div
        className="progressTrack"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={indeterminate ? undefined : value}
        aria-label={typeof label === 'string' ? label : t.progress}
      >
        <div className="progressFill" />
      </div>
    </div>
  );
}

export default Progress;
