export type Side = 'top' | 'bottom' | 'left' | 'right';
export type Align = 'start' | 'center' | 'end';
export type Placement = Side | `${Side}-${Align}`;

const VIEWPORT_MARGIN = 8;

const opposite: Record<Side, Side> = {
  top: 'bottom',
  bottom: 'top',
  left: 'right',
  right: 'left',
};

function coordinates(
  anchor: DOMRect,
  width: number,
  height: number,
  side: Side,
  align: Align,
  offset: number,
) {
  const vertical = side === 'top' || side === 'bottom';
  let top: number;
  let left: number;
  if (vertical) {
    top =
      side === 'bottom' ? anchor.bottom + offset : anchor.top - height - offset;
    if (align === 'start') left = anchor.left;
    else if (align === 'end') left = anchor.right - width;
    else left = anchor.left + (anchor.width - width) / 2;
  } else {
    left =
      side === 'right' ? anchor.right + offset : anchor.left - width - offset;
    if (align === 'start') top = anchor.top;
    else if (align === 'end') top = anchor.bottom - height;
    else top = anchor.top + (anchor.height - height) / 2;
  }
  return { top, left };
}

function fits(
  { top, left }: { top: number; left: number },
  width: number,
  height: number,
) {
  return (
    top >= VIEWPORT_MARGIN &&
    left >= VIEWPORT_MARGIN &&
    top + height <= window.innerHeight - VIEWPORT_MARGIN &&
    left + width <= window.innerWidth - VIEWPORT_MARGIN
  );
}

/**
 * Places a fixed-position floating element (a shown popover) next to its anchor:
 * on the requested side, flipped to the opposite side when it does not fit, and
 * kept inside the viewport. Measures once; call it again to follow the anchor.
 * Returns the side that was used (for an arrow, say).
 */
export function placeFloating(
  anchorElement: Element,
  floating: HTMLElement,
  placement: Placement = 'bottom',
  offset = 6,
): Side {
  const [side, align = 'center'] = placement.split('-') as [Side, Align?];
  const anchor = anchorElement.getBoundingClientRect();
  const { offsetWidth: width, offsetHeight: height } = floating;

  let usedSide = side;
  let position = coordinates(anchor, width, height, side, align, offset);
  if (!fits(position, width, height)) {
    const flipped = coordinates(
      anchor,
      width,
      height,
      opposite[side],
      align,
      offset,
    );
    if (fits(flipped, width, height)) {
      position = flipped;
      usedSide = opposite[side];
    }
  }
  const maxLeft = window.innerWidth - width - VIEWPORT_MARGIN;
  const maxTop = window.innerHeight - height - VIEWPORT_MARGIN;
  const left = Math.max(VIEWPORT_MARGIN, Math.min(position.left, maxLeft));
  const top = Math.max(VIEWPORT_MARGIN, Math.min(position.top, maxTop));
  Object.assign(floating.style, {
    left: `${Math.round(left)}px`,
    top: `${Math.round(top)}px`,
  });
  return usedSide;
}
