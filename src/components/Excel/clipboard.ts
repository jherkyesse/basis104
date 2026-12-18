// Spreadsheet clipboard format: tab-separated cells, CRLF between rows. A cell that
// contains a tab, a line break or a quote is wrapped in quotes, with quotes doubled.
// This is what Microsoft Excel and Google Sheets write and read.

function quoteCell(value: string): string {
  return /[\t\r\n"]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
}

export function toClipboardText(matrix: string[][]): string {
  return matrix.map((row) => row.map(quoteCell).join('\t')).join('\r\n');
}

export function parseClipboardText(text: string): string[][] {
  // Excel ends the copied block with a line break; it is not an extra empty row.
  const source = text.replace(/\r?\n$/, '');
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let index = 0;
  let cellStart = true;
  while (index < source.length) {
    const char = source[index];
    if (cellStart && char === '"') {
      // Quoted cell: runs to the next quote that is not doubled.
      index += 1;
      while (index < source.length) {
        if (source[index] === '"') {
          if (source[index + 1] === '"') {
            cell += '"';
            index += 2;
          } else {
            index += 1;
            break;
          }
        } else {
          cell += source[index];
          index += 1;
        }
      }
      cellStart = false;
    } else if (char === '\t') {
      row.push(cell);
      cell = '';
      cellStart = true;
      index += 1;
    } else if (char === '\r' || char === '\n') {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
      cellStart = true;
      index += char === '\r' && source[index + 1] === '\n' ? 2 : 1;
    } else {
      cell += char;
      cellStart = false;
      index += 1;
    }
  }
  row.push(cell);
  rows.push(row);
  return rows;
}
