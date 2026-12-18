import {
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import type {
  ClipboardEvent,
  FocusEvent,
  KeyboardEvent,
  MouseEvent,
} from 'react';
import { Grid } from 'react-virtualized';
import type { GridCellProps, ScrollParams } from 'react-virtualized';
import type { RowData } from 'types';
import { toText } from 'types';
import { RowHeightContext } from './config';
import ContextMenu from './ContextMenu';
import type {
  ContextMenuAction,
  ContextMenuState,
  SheetMenuAction,
} from './ContextMenu';
import { useLocale } from '../locale';
import { clampPosition, isInRange, normalizeRange } from './selection';
import type { CellPosition, CellRange } from './selection';
import { parseClipboardText, toClipboardText } from './clipboard';

export interface CellEdit {
  rowIndex: number;
  columnIndex: number;
  value: string;
}

export interface GridBodyProps {
  rows: RowData[];
  headerList: string[];
  /** Width of each column in px. */
  columnWidths: number[];
  width: number;
  height: number;
  editable: boolean;
  onScroll: (params: ScrollParams) => void;
  onEditCell: (rowIndex: number, columnIndex: number, value: string) => void;
  /** Several cells at once (a paste). Indexes are of the visible rows. */
  onEditCells: (edits: CellEdit[]) => void;
  onAction: (action: ContextMenuAction, range: CellRange) => void;
  onUndo?: () => void;
  onRedo?: () => void;
}

const ARROW_DELTA: Record<string, CellPosition> = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
};

function GridBody({
  rows,
  headerList,
  columnWidths,
  width,
  height,
  editable,
  onScroll,
  onEditCell,
  onEditCells,
  onAction,
  onUndo,
  onRedo,
}: GridBodyProps) {
  const { t } = useLocale();
  const rowHeight = useContext(RowHeightContext);
  const gridRef = useRef<HTMLDivElement>(null);
  const gridComponentRef = useRef<Grid>(null);
  // Widths come from a function, which Grid caches: re-read them when they change.
  useLayoutEffect(() => {
    gridComponentRef.current?.recomputeGridSize();
  }, [columnWidths]);
  const rowCount = rows.length;
  const columnCount = headerList.length;
  const [focused, setFocused] = useState(false);
  const [editing, setEditing] = useState(false);
  const [activeCell, setActiveCell] = useState<CellPosition>({ x: 0, y: 0 });
  const [selection, setSelection] = useState<CellRange | null>(null);
  const [dragging, setDragging] = useState(false);
  const [contextMenu, setContextMenu] = useState<ContextMenuState>({
    open: false,
  });
  // Rows can disappear (filtering, deleting), so keep the active cell inside the grid.
  const active = clampPosition(activeCell, columnCount, rowCount);
  const activeSelector = `.gridExcelCell[data-grid="${active.x}-${active.y}"]`;

  // A drag-select ends wherever the mouse is released, inside the grid or not.
  useEffect(() => {
    if (!dragging) return undefined;
    function endDrag() {
      setDragging(false);
    }
    document.addEventListener('pointerup', endDrag);
    return () => document.removeEventListener('pointerup', endDrag);
  }, [dragging]);

  useEffect(() => {
    const cell = gridRef.current?.querySelector<HTMLElement>(activeSelector);
    if (!cell) return;
    if (editing) {
      cell.focus();
      // Put the caret at the end of the text.
      const range = document.createRange();
      range.selectNodeContents(cell);
      range.collapse(false);
      const windowSelection = window.getSelection();
      windowSelection?.removeAllRanges();
      windowSelection?.addRange(range);
    } else {
      cell.blur();
    }
  }, [editing, activeSelector]);

  function moveTo(position: CellPosition, extend = false) {
    const next = clampPosition(position, columnCount, rowCount);
    if (extend) {
      setSelection((current) => ({
        anchor: current?.anchor ?? active,
        focus: next,
      }));
      return;
    }
    setActiveCell(next);
    setSelection({ anchor: next, focus: next });
  }

  function stopEditing() {
    setEditing(false);
    gridRef.current?.focus();
  }

  function currentRange(): CellRange {
    return selection ?? { anchor: active, focus: active };
  }

  /** The selected cells as spreadsheet clipboard text (TSV). */
  function selectionText() {
    const { top, bottom, left, right } = normalizeRange(currentRange());
    const headers = headerList.slice(left, right + 1);
    const matrix = rows
      .slice(top, bottom + 1)
      .map((row) => headers.map((header) => toText(row[header])));
    return toClipboardText(matrix);
  }

  function copySelection(e: globalThis.ClipboardEvent) {
    if (!rowCount || !columnCount || !e.clipboardData) return false;
    e.clipboardData.setData('text/plain', selectionText());
    e.preventDefault();
    return true;
  }

  function pasteIntoSelection(e: globalThis.ClipboardEvent) {
    if (!editable || !rowCount || !columnCount || !e.clipboardData) return;
    e.preventDefault();
    pasteText(e.clipboardData.getData('text/plain'));
  }

  function pasteText(text: string) {
    if (!editable || !rowCount || !columnCount || !text) return;
    const matrix = parseClipboardText(text);
    const sourceHeight = matrix.length;
    const sourceWidth = Math.max(...matrix.map((row) => row.length));
    const { top, bottom, left, right } = normalizeRange(currentRange());
    const selectedHeight = bottom - top + 1;
    const selectedWidth = right - left + 1;
    // Like Excel: when the selection is a whole multiple of the copied block (a single
    // value included), the block repeats to fill it; otherwise it is pasted once from
    // the top-left cell. Whatever falls past the last row or column is dropped.
    const repeat =
      selectedHeight % sourceHeight === 0 && selectedWidth % sourceWidth === 0;
    const pasteHeight = Math.min(
      repeat ? selectedHeight : sourceHeight,
      rowCount - top,
    );
    const pasteWidth = Math.min(
      repeat ? selectedWidth : sourceWidth,
      columnCount - left,
    );
    const edits: CellEdit[] = [];
    for (let y = 0; y < pasteHeight; y += 1) {
      const sourceRow = matrix[y % sourceHeight];
      for (let x = 0; x < pasteWidth; x += 1) {
        edits.push({
          rowIndex: top + y,
          columnIndex: left + x,
          value: sourceRow[x % sourceWidth] ?? '',
        });
      }
    }
    onEditCells(edits);
    const anchor = { x: left, y: top };
    setActiveCell(anchor);
    setSelection({
      anchor,
      focus: { x: left + pasteWidth - 1, y: top + pasteHeight - 1 },
    });
  }

  function cutSelection(e: globalThis.ClipboardEvent) {
    if (!editable) return;
    if (copySelection(e)) onAction('clearCells', currentRange());
  }

  // Copy, cut and paste events go to the document when the focused element is not
  // editable, so listen there and act only while the grid itself has focus (a cell
  // being edited has its own focus and keeps the browser's text handling).
  const clipboardRef = useRef({
    copySelection,
    cutSelection,
    pasteIntoSelection,
  });
  clipboardRef.current = { copySelection, cutSelection, pasteIntoSelection };
  useEffect(() => {
    function isGridFocused() {
      return !!gridRef.current && document.activeElement === gridRef.current;
    }
    function onCopy(e: globalThis.ClipboardEvent) {
      if (isGridFocused()) clipboardRef.current.copySelection(e);
    }
    function onCut(e: globalThis.ClipboardEvent) {
      if (isGridFocused()) clipboardRef.current.cutSelection(e);
    }
    function onPasteDocument(e: globalThis.ClipboardEvent) {
      if (isGridFocused()) clipboardRef.current.pasteIntoSelection(e);
    }
    document.addEventListener('copy', onCopy);
    document.addEventListener('cut', onCut);
    document.addEventListener('paste', onPasteDocument);
    return () => {
      document.removeEventListener('copy', onCopy);
      document.removeEventListener('cut', onCut);
      document.removeEventListener('paste', onPasteDocument);
    };
  }, []);

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const { key, shiftKey, ctrlKey, metaKey, altKey } = e;
    // The context-menu key, or Shift+F10, opens the menu at the active cell.
    if (!editing && (key === 'ContextMenu' || (shiftKey && key === 'F10'))) {
      e.preventDefault();
      const cell = gridRef.current?.querySelector<HTMLElement>(activeSelector);
      const container = gridRef.current;
      if (!cell || !container) return;
      // Viewport coordinates: the menu is a fixed popover in the top layer.
      const cellRect = cell.getBoundingClientRect();
      setContextMenu({
        open: true,
        left: cellRect.left + 8,
        top: cellRect.bottom,
      });
      return;
    }
    if (editing) {
      if (key === 'Escape' || (key === 'Enter' && !shiftKey)) {
        e.preventDefault();
        if (key === 'Escape') {
          // Put the original text back so the blur that follows commits nothing.
          const cell =
            gridRef.current?.querySelector<HTMLElement>(activeSelector);
          const row = rows[active.y];
          if (cell && row) cell.textContent = toText(row[headerList[active.x]]);
        }
        stopEditing();
        if (key === 'Enter') moveTo({ x: active.x, y: active.y + 1 });
      } else if ((key === 'ArrowUp' || key === 'ArrowDown') && !shiftKey) {
        e.preventDefault();
        stopEditing();
        moveTo({ x: active.x, y: active.y + ARROW_DELTA[key].y });
      }
      return;
    }
    const delta = ARROW_DELTA[key];
    if (delta) {
      e.preventDefault();
      const from = shiftKey ? (selection?.focus ?? active) : active;
      moveTo({ x: from.x + delta.x, y: from.y + delta.y }, shiftKey);
      return;
    }
    // Undo / redo of sheet edits. While a cell is being edited the browser's
    // own text undo applies instead (handled above by returning early).
    if ((ctrlKey || metaKey) && !altKey) {
      const lower = key.toLowerCase();
      if (lower === 'z' && !shiftKey && onUndo) {
        e.preventDefault();
        onUndo();
        return;
      }
      if ((lower === 'y' || (lower === 'z' && shiftKey)) && onRedo) {
        e.preventDefault();
        onRedo();
        return;
      }
    }
    if ((ctrlKey || metaKey) && key.toLowerCase() === 'a') {
      e.preventDefault();
      setSelection({
        anchor: { x: 0, y: 0 },
        focus: { x: columnCount - 1, y: rowCount - 1 },
      });
      return;
    }
    switch (key) {
      case 'Tab':
        e.preventDefault();
        moveTo({ x: active.x + (shiftKey ? -1 : 1), y: active.y });
        return;
      case 'Home':
        e.preventDefault();
        moveTo({ x: 0, y: ctrlKey ? 0 : active.y });
        return;
      case 'End':
        e.preventDefault();
        moveTo({ x: columnCount - 1, y: ctrlKey ? rowCount - 1 : active.y });
        return;
      case 'PageDown':
      case 'PageUp': {
        e.preventDefault();
        const page = Math.max(Math.floor(height / rowHeight) - 1, 1);
        moveTo({
          x: active.x,
          y: active.y + (key === 'PageDown' ? page : -page),
        });
        return;
      }
      case 'Enter':
      case 'F2':
        if (!editable || !rowCount) return;
        e.preventDefault();
        setEditing(true);
        return;
      case 'Delete':
      case 'Backspace':
        if (!editable || !rowCount) return;
        e.preventDefault();
        onAction('clearCells', selection ?? { anchor: active, focus: active });
        return;
      default:
    }
    // Typing a printable character starts editing, like a spreadsheet.
    if (
      editable &&
      rowCount &&
      key.length === 1 &&
      !ctrlKey &&
      !metaKey &&
      !altKey
    ) {
      setEditing(true);
    }
  }

  function onPaste(e: ClipboardEvent<HTMLDivElement>) {
    if (!editing) return;
    e.preventDefault();
    // Paste plain text only, never HTML from the clipboard.
    const text = e.clipboardData.getData('text/plain');
    const windowSelection = window.getSelection();
    if (!windowSelection?.rangeCount) return;
    const range = windowSelection.getRangeAt(0);
    range.deleteContents();
    range.insertNode(document.createTextNode(text));
    range.collapse(false);
  }

  function onContextMenu(e: MouseEvent<HTMLDivElement>) {
    const target = (e.target as HTMLElement).closest<HTMLElement>(
      '[data-grid]',
    );
    const container = gridRef.current;
    if (!target || !container) return;
    e.preventDefault();
    const [x, y] = (target.dataset.grid ?? '').split('-').map(Number);
    // Right-clicking outside the current selection selects that cell.
    if (!isInRange(selection, x, y)) moveTo({ x, y });
    setFocused(true);
    setEditing(false);
    // Viewport coordinates: the menu is a fixed popover in the top layer, so the
    // sheet's own size and overflow never cut it off.
    setContextMenu({
      open: true,
      left: e.clientX,
      top: e.clientY,
    });
  }

  // Focus leaving the sheet (the grid or a cell being edited) ends the interaction.
  // This replaces a document-wide outside-click listener.
  function onSheetBlur(e: FocusEvent<HTMLDivElement>) {
    const next = e.relatedTarget as Node | null;
    if (next && e.currentTarget.contains(next)) return;
    if (editing) setEditing(false);
    setFocused(false);
    setDragging(false);
    setContextMenu({ open: false });
  }

  function closeMenu() {
    setContextMenu({ open: false });
    gridRef.current?.focus();
  }

  function onMenuAction(action: SheetMenuAction) {
    closeMenu();
    // The menu has no clipboard event, so it uses the async Clipboard API.
    if (action === 'copy' || action === 'cut') {
      navigator.clipboard?.writeText(selectionText()).catch(() => {});
      if (action === 'cut' && editable) onAction('clearCells', currentRange());
      return;
    }
    if (action === 'paste') {
      navigator.clipboard
        ?.readText()
        .then(pasteText)
        .catch(() => {});
      return;
    }
    onAction(action, currentRange());
  }

  function renderBodyCell({
    columnIndex,
    key,
    rowIndex,
    style,
  }: GridCellProps) {
    const row = rows[rowIndex];
    const isActive = active.x === columnIndex && active.y === rowIndex;
    const isEditing = editing && isActive;
    function onDoubleClick(e: MouseEvent) {
      e.preventDefault();
      if (!editable) return;
      setFocused(true);
      setContextMenu({ open: false });
      setActiveCell({ x: columnIndex, y: rowIndex });
      setEditing(true);
    }
    function onBlur(e: FocusEvent<HTMLDivElement>) {
      if (!row || !isEditing) return;
      const text = e.currentTarget.textContent ?? '';
      if (text !== toText(row[headerList[columnIndex]])) {
        onEditCell(rowIndex, columnIndex, text);
      }
      setEditing(false);
    }
    function onMouseDown(e: MouseEvent) {
      if (e.button !== 0) return;
      setFocused(true);
      setContextMenu({ open: false });
      if (isEditing) return;
      if (editing) setEditing(false);
      if (e.shiftKey) {
        moveTo({ x: columnIndex, y: rowIndex }, true);
      } else {
        moveTo({ x: columnIndex, y: rowIndex });
        setDragging(true);
      }
    }
    function onMouseEnter() {
      if (!dragging || editing) return;
      moveTo({ x: columnIndex, y: rowIndex }, true);
    }
    // Focus stays on the grid container (it handles the keyboard); a cell only
    // takes focus while it is being edited. A focusable cell would also pick up
    // the :focus styles meant for editing.
    return (
      // eslint-disable-next-line jsx-a11y/interactive-supports-focus
      <div
        key={key}
        role="gridcell"
        style={{ ...style, minWidth: style.width }}
        className="gridExcelCell"
        data-grid={`${columnIndex}-${rowIndex}`}
        data-focus={focused && isActive}
        data-select={
          focused && !isActive && isInRange(selection, columnIndex, rowIndex)
        }
        onDoubleClick={onDoubleClick}
        onBlur={onBlur}
        contentEditable={isEditing}
        suppressContentEditableWarning
        spellCheck={false}
        onMouseDown={onMouseDown}
        onMouseEnter={onMouseEnter}
      >
        {row ? toText(row[headerList[columnIndex]]) : ''}
      </div>
    );
  }

  function noContentRenderer() {
    return <div className="gridEmpty">{t.noData}</div>;
  }

  return (
    <div className="excelSheet" onBlur={onSheetBlur}>
      <Grid
        ref={gridComponentRef}
        elementRef={gridRef}
        className="gridBody gridExcelBody"
        role="grid"
        aria-label={t.spreadsheet}
        containerProps={{ onKeyDown, onPaste, onContextMenu }}
        cellRenderer={renderBodyCell}
        noContentRenderer={noContentRenderer}
        width={width}
        height={height}
        rowHeight={rowHeight}
        columnWidth={({ index }) => columnWidths[index] ?? 0}
        onScroll={onScroll}
        rowCount={rowCount}
        columnCount={columnCount}
        scrollToRow={rowCount ? active.y : undefined}
        scrollToColumn={active.x}
        // Changing props re-render visible cells when state changes.
        activeCell={active}
        selection={selection}
        editing={editing}
        focused={focused}
        rows={rows}
      />
      <ContextMenu
        {...contextMenu}
        editable={editable}
        onAction={onMenuAction}
        onClose={closeMenu}
      />
    </div>
  );
}

export default GridBody;
