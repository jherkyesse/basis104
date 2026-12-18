// Translations of the component pages' text, keyed by the English text.
// A string missing here is shown in English.

export const zhTW: Record<string, string> = {
  'Rows: built on react-virtualized Table, so only the rows in view are in the DOM. Fixed rowHeight; the width comes from the parent (AutoSizer), the height from the height prop.':
    '列：以 react-virtualized Table 為基礎，只有畫面內的列在 DOM 中。rowHeight 固定；寬度來自父層（AutoSizer），高度來自 height 屬性。',
  'A light virtualized table for reading data. Columns share the width evenly; drag the line between two headers to resize (it turns into an accent bar under the pointer). Width moves between neighbours, and keeps going into the next column once one reaches its minimum.':
    '輕量的虛擬化表格，用來閱讀資料。各欄平分寬度；拖曳兩個表頭之間的線即可調整寬度。寬度在相鄰欄之間移動，當一欄縮到最小值後會繼續往下一欄推。',
  '100,000 rows': '100,000 筆資料',
  'reorderable: drag a header onto another to move the column; a line shows where it will land. Drag the edge between two headers to resize.':
    'reorderable：把表頭拖到另一個表頭上即可移動欄位，會有一條線標示放下的位置。拖曳兩個表頭之間的邊界可調整寬度。',
  'Header styles and row height': '表頭樣式與列高',
  'headerStyleList sets, per column, the header text (title), background, color, fontWeight and fontStyle. rowHeight and headerHeight make the table denser or roomier.':
    'headerStyleList 可逐欄設定表頭文字（title）、背景、color、fontWeight 與 fontStyle。rowHeight 與 headerHeight 可讓表格更緊密或更寬鬆。',
  'Alignment, borders and stripes': '對齊、框線與條紋',
  "Header text is always centred vertically, whatever the header height. align sets left, center or right for headers and cells; a column's own align in headerStyleList wins (here Request is always left and Priority right). bordered draws no lines, rows, columns or all.":
    '無論表頭多高，表頭文字一律垂直置中。align 設定表頭與儲存格靠左、置中或靠右；headerStyleList 裡欄位自己的 align 優先（這裡 Request 永遠靠左、Priority 永遠靠右）。bordered 可選擇不畫線、列線、欄線或全部。',
  'Filter and row selection': '篩選與列選取',
  'filterable puts an input under each header; rows that contain the text stay, and typing stays responsive because the filtering is deferred. selectable adds a checkbox column with select-all (over the filtered rows) and Shift+click ranges. Selection is kept as indexes into data, so it survives filtering.':
    'filterable 會在每個表頭下放一個輸入框，包含該文字的列會保留；篩選是延後執行的，所以打字不會卡。selectable 加上一個核取方塊欄，支援全選（針對篩選後的列）與 Shift+點擊選取範圍。選取以 data 的索引保存，因此篩選後仍會保留。',
  'Table props': 'Table 屬性',
  'Row fields shown as columns, in order.': '要顯示為欄位的列欄位，依序排列。',
  'Rows.': '資料列。',
  'Height in px.': '高度（px）。',
  'Per column: header text and look, and an align that overrides the table align.':
    '逐欄設定：表頭文字與外觀，以及會覆蓋表格 align 的 align。',
  'Row and header heights in px. Header text is centred vertically.':
    '列與表頭的高度（px）。表頭文字垂直置中。',
  'Horizontal alignment of headers and cells.': '表頭與儲存格的水平對齊。',
  'Lines between rows, between columns, or both plus a frame.':
    '列之間的線、欄之間的線，或兩者再加上外框。',
  'Shade every other row.': '每隔一列加上底色。',
  'A filter input under each header (case-insensitive contains).':
    '每個表頭下的篩選輸入框（不分大小寫的包含比對）。',
  'A checkbox column with select-all; Shift+click selects a range.':
    '含全選的核取方塊欄；Shift+點擊可選取範圍。',
  'Selected rows as indexes into data (controlled). Leave it out and the table keeps its own.':
    '已選取的列，以 data 的索引表示（受控）。不傳時由表格自行管理。',
  'Called with the new selection.': '以新的選取呼叫。',
  'Drag a header onto another to move the column (native drag and drop; renders once, on drop).':
    '把表頭拖到另一個表頭上以移動欄位（原生拖放；只在放下時渲染一次）。',
  'Called with the new column order.': '以新的欄位順序呼叫。',
  'Rows and columns: three react-virtualized Grids (header, row numbers, body) kept in step by ScrollSync. Column widths are measured on a canvas from a 500-row sample. Selection, copy and paste work on the data, so they reach cells that are not rendered.':
    '列與欄：三個 react-virtualized Grid（表頭、列號、內容）以 ScrollSync 同步捲動。欄寬是從 500 列的樣本用 canvas 量測。選取、複製與貼上都作用在資料上，所以也能處理沒有渲染出來的儲存格。',
  'An editable, virtualized sheet. Select ranges with the mouse or Shift + arrows, edit in place, filter by column, copy, cut and paste blocks to and from Microsoft Excel or Google Sheets, and use the right-click menu for clipboard and row actions.':
    '可編輯的虛擬化試算表。用滑鼠或 Shift + 方向鍵選取範圍、直接在格內編輯、依欄篩選，與 Microsoft Excel 或 Google 試算表互相複製、剪下、貼上整塊資料，右鍵選單則提供剪貼簿與列的操作。',
  'Editable, 100,000 rows': '可編輯，100,000 筆資料',
  'Double-click or type to edit. Ctrl+C / Ctrl+X / Ctrl+V work with real spreadsheets; drag to select a range, Shift-click to extend it. toolbar adds Undo and Redo (also Ctrl+Z / Ctrl+Y) with up to historyLimit steps; reorderable lets you drag headers to move columns, and edits follow the moved column.':
    '雙擊或直接打字即可編輯。Ctrl+C / Ctrl+X / Ctrl+V 可與真正的試算表互通；拖曳選取範圍，Shift+點擊延伸範圍。toolbar 會加上復原與重做（也可用 Ctrl+Z / Ctrl+Y），最多 historyLimit 步；reorderable 可拖曳表頭移動欄位，編輯會跟著移動後的欄位。',
  'Right-click menu': '右鍵選單',
  'Copy, Cut and Paste (with their shortcuts), Insert row above / below, Clear cells and Delete rows. The actions apply to the whole selection. The menu opens with a right-click or, from the keyboard, Shift+F10 or the context-menu key; arrows move, Enter runs, Escape closes. In a read-only sheet only Copy is enabled.':
    '複製、剪下與貼上（附快捷鍵）、在上方／下方插入列、清除儲存格與刪除列。操作會套用到整個選取範圍。選單可用右鍵開啟，或用鍵盤的 Shift+F10 或選單鍵；方向鍵移動、Enter 執行、Escape 關閉。唯讀試算表只能使用複製。',
  'Header styles': '表頭樣式',
  'headerStyleList sets, per column, the header text (title), background, color, fontWeight, fontStyle and a fixed width (otherwise the width fits the content).':
    'headerStyleList 可逐欄設定表頭文字（title）、背景、color、fontWeight、fontStyle 以及固定寬度（否則寬度依內容調整）。',
  'Read-only, no filters': '唯讀，無篩選',
  'Without onChangeValue the sheet can be selected and copied, but not edited. filterable={false} hides the filter row.':
    '沒有 onChangeValue 時，試算表可以選取與複製，但不能編輯。filterable={false} 會隱藏篩選列。',
  'Excel props': 'Excel 屬性',
  'Row fields shown as columns.': '要顯示為欄位的列欄位。',
  'Receives the whole data set after every edit. Without it the sheet is read-only.':
    '每次編輯後接收完整的資料。不傳時試算表為唯讀。',
  'Show a filter input under each header.': '在每個表頭下顯示篩選輸入框。',
  'Body height in px.': '內容區高度（px）。',
  'Per column: header text, fixed width, header look.':
    '逐欄設定：表頭文字、固定寬度、表頭外觀。',
  "Drag a header's right edge to resize the column (at most one update per frame, min 40px). Double-click the edge to fit the text again.":
    '拖曳表頭右緣調整欄寬（每個畫格最多更新一次，最小 40px）。雙擊邊緣會重新依文字調整寬度。',
  'Called while a column is dragged, with its new width.':
    '拖曳欄位時以新寬度呼叫。',
  'A row above the sheet with Undo and Redo buttons and the history count.':
    '試算表上方的一列，包含復原、重做按鈕與歷史筆數。',
  'More controls at the end of the toolbar.': '放在工具列尾端的其他控制項。',
  'How many edits Undo can step back through (N). Snapshots share unchanged rows, so each costs one array of references. Ctrl+Z / Ctrl+Y (Ctrl+Shift+Z) work with or without the toolbar; 0 turns history off.':
    '復原最多可回溯幾次編輯（N）。快照會共用沒有改變的列，因此每份只佔一個參照陣列。不論有沒有工具列，Ctrl+Z / Ctrl+Y（Ctrl+Shift+Z）都能使用；0 會關閉歷史紀錄。',
  'Drag a header onto another to move the column.':
    '把表頭拖到另一個表頭上以移動欄位。',
  Keyboard: '鍵盤',
  Keys: '按鍵',
  'Move the active cell (Ctrl+Home / Ctrl+End: first / last cell).':
    '移動作用中的儲存格（Ctrl+Home / Ctrl+End：第一格／最後一格）。',
  'Extend the selection.': '延伸選取範圍。',
  'Select all cells.': '選取所有儲存格。',
  'Edit the active cell; Escape cancels, Enter commits.':
    '編輯作用中的儲存格；Escape 取消，Enter 確認。',
  'Clear the selected cells.': '清除選取的儲存格。',
  'Copy, cut and paste tab-separated blocks (Excel, Google Sheets).':
    '複製、剪下與貼上以 Tab 分隔的資料（Excel、Google 試算表）。',
  'Open the right-click menu at the active cell; arrows, Enter, Escape inside it.':
    '在作用中的儲存格開啟右鍵選單；選單內可用方向鍵、Enter、Escape。',
  'Rows and columns: built on react-virtualized MultiGrid, with overscanRowCount (10) rows and 2 columns rendered past each edge. Sort and filter run on the data; only the visible part of the result is rendered. Scroll with the GridHandle (scrollToRow), not the DOM.':
    '列與欄：以 react-virtualized MultiGrid 為基礎，在每個邊緣外多渲染 overscanRowCount（10）列與 2 欄。排序與篩選在資料上執行，只渲染結果中看得見的部分。捲動請用 GridHandle（scrollToRow），不要直接操作 DOM。',
  'The full data grid: sorting, filtering, row selection, pinned columns, resizable columns, header and cell styles, keyboard navigation and infinite loading, all virtualized. Row hover is one CSS rule, never a re-render.':
    '完整的資料表格：排序、篩選、列選取、固定欄、可調整欄寬、表頭與儲存格樣式、鍵盤導覽與無限載入，全部虛擬化。列的 hover 是一條 CSS 規則，從不重新渲染。',
  Basic: '基本',
  'Strings are shorthand for { key }. Click a header to sort; widths fit the content; drag a header edge to resize.':
    '字串是 { key } 的簡寫。點擊表頭排序；欄寬依內容調整；拖曳表頭邊緣調整寬度。',
  'headerStyle on a column styles its header cell: background, color, fontWeight, fontStyle… Any CSS works, theme variables included.':
    '欄位上的 headerStyle 會套用到它的表頭儲存格：background、color、fontWeight、fontStyle……任何 CSS 都可以，包括主題變數。',
  'Cell styles and custom cells': '儲存格樣式與自訂儲存格',
  'cellStyle is a style object, or a function of the value and row (here a light wash by priority). getValue derives a value from the row (it is also used to sort and filter); render draws any content, here a status tag.':
    'cellStyle 可以是樣式物件，或是值與列的函式（這裡依優先度加上淡淡的底色）。getValue 從列推導出值（也用於排序與篩選）；render 可繪製任何內容，這裡是一個狀態標籤。',
  'Row selection': '列選取',
  'selectable adds a checkbox column. Click a checkbox (Shift-click for a range), press Space on the active row, or Ctrl+A for all rows in view; the header checkbox selects everything shown. The flag lives in the data (row.select), so it survives scrolling, sorting and filtering, and code can set it too.':
    'selectable 會加上核取方塊欄。點擊核取方塊（Shift+點擊選範圍）、在作用中的列按空白鍵，或按 Ctrl+A 選取畫面中所有列；表頭的核取方塊會選取所有顯示的列。選取狀態存在資料裡（row.select），所以捲動、排序與篩選後都會保留，程式也能直接設定。',
  'Sorting and filtering': '排序與篩選',
  'defaultSort sets the first sort; a header click cycles ascending, descending, none. filterable adds a filter row; each column can bring its own filter (here ">= 80" on Priority) and compare (a custom order on Tech), or opt out.':
    'defaultSort 設定初始排序；點擊表頭會在遞增、遞減、不排序之間循環。filterable 加上篩選列；每一欄都可以有自己的 filter（這裡 Priority 用「>= 80」）和 compare（Tech 用自訂順序），也可以關閉。',
  'Pinned columns, row numbers, sizes': '固定欄、列號、尺寸',
  'fixedColumnCount pins columns on the left (here two, after the row numbers). width, minWidth and maxWidth set or limit a column; resizable: false locks it. rowHeight makes rows denser; striped can be turned off.':
    'fixedColumnCount 把欄位固定在左側（這裡是列號之後的兩欄）。width、minWidth 與 maxWidth 設定或限制欄寬；resizable: false 鎖定欄寬。rowHeight 讓列更緊密；striped 可以關閉。',
  'Row events and the handle': '列事件與 handle',
  'onRowClick and onRowDoubleClick (Enter on the active row does the same). The ref gives scrollToRow, scrollToTop, focus, clearFilters, clearSort, getVisibleRows and getSelectedRows.':
    'onRowClick 與 onRowDoubleClick（在作用中的列按 Enter 效果相同）。ref 提供 scrollToRow、scrollToTop、focus、clearFilters、clearSort、getVisibleRows 與 getSelectedRows。',
  'Empty and loading': '空資料與載入中',
  'All features, 100,000 rows': '所有功能，100,000 筆資料',
  'Selection, filters, a pinned column, row numbers, a footer, a cell style, draggable headers (reorderable) and infinite loading up to 50,000 rows. Double-click a row.':
    '選取、篩選、固定欄、列號、頁尾、儲存格樣式、可拖曳的表頭（reorderable），以及最多 50,000 筆的無限載入。雙擊任一列試試。',
  'Stress test: millions of rows': '壓力測試：數百萬筆資料',
  'Nothing runs until you press a button. Generate 100,000, 1,000,000 or 3,000,000 rows, then time the first render, a sort over every row, and a scroll from the first row to the last, frame by frame. The DOM keeps the same few hundred cells whatever the row count.':
    '按下按鈕之前什麼都不會執行。產生 100,000、1,000,000 或 3,000,000 筆資料，然後逐格計時首次渲染、對所有列排序，以及從第一列捲到最後一列。無論資料有多少筆，DOM 裡都維持同樣幾百個儲存格。',
  'Grid props': 'Grid 屬性',
  'Column definitions; a string is shorthand for { key }.':
    '欄位定義；字串是 { key } 的簡寫。',
  'Body height in px (headers and footer are extra).':
    '內容區高度（px，不含表頭與頁尾）。',
  'Row and header heights in px.': '列與表頭的高度（px）。',
  'Alternate row background.': '交替的列背景。',
  'Filter input under each header.': '每個表頭下的篩選輸入框。',
  'Checkbox column; selection is stored in row[selectKey].':
    '核取方塊欄；選取狀態存在 row[selectKey]。',
  'Row field that holds the selection.': '存放選取狀態的列欄位。',
  'Whole data set with updated flags, and the selected rows.':
    '更新選取旗標後的完整資料，以及已選取的列。',
  'Row number column.': '列號欄。',
  'Data columns pinned on the left.': '固定在左側的資料欄。',
  'Row counts, selection count, clear buttons.': '列數、選取數、清除按鈕。',
  'Controlled / initial sort.': '受控／初始排序。',
  'Sort changed.': '排序改變時。',
  'Filters changed.': '篩選改變時。',
  'Row events (double-click also on Enter).': '列事件（雙擊也可用 Enter）。',
  'Infinite loading: onLoadMore fires near the end while hasMore.':
    '無限載入：hasMore 為真時，接近尾端會觸發 onLoadMore。',
  'Rows from the end that trigger onLoadMore.':
    '距離尾端幾列時觸發 onLoadMore。',
  'Rows rendered outside the view.': '在畫面外多渲染的列數。',
  'Shown when there are no rows.': '沒有資料時顯示。',
  'Drag a header onto another to move the column; widths, sorting and filters follow it.':
    '把表頭拖到另一個表頭上以移動欄位；寬度、排序與篩選都會跟著移動。',
  'Called with the column keys in their new order.':
    '以新順序的欄位 key 呼叫。',
  'Imperative methods, below.': '命令式方法，見下方。',
  Field: '欄位',
  'Row field.': '列欄位。',
  'Header.': '表頭。',
  'Fixed starting width and limits; measured from the content otherwise.':
    '固定的初始寬度與限制；否則依內容量測。',
  'Cell alignment.': '儲存格對齊。',
  'Per-column features.': '逐欄開關功能。',
  'Header cell style: background, color, fontWeight…':
    '表頭儲存格樣式：background、color、fontWeight……',
  'Body cell style, fixed or per cell.': '內容儲存格樣式，固定或逐格。',
  'Value for display, sorting and filtering.': '用於顯示、排序與篩選的值。',
  'Custom cell content.': '自訂儲存格內容。',
  'Custom sort order.': '自訂排序順序。',
  'Custom filter.': '自訂篩選。',
  Method: '方法',
  'Scroll a row of the current view into sight.':
    '把目前檢視中的某一列捲進畫面。',
  'Scroll to the first row.': '捲到第一列。',
  'Reset filters or sort.': '重設篩選或排序。',
  'Rows after filtering and sorting / selected rows.':
    '篩選與排序後的列／已選取的列。',
  'Focus the grid for keyboard use.': '讓表格取得焦點以使用鍵盤。',
  'Move the active row.': '移動作用中的列。',
  'Toggle the active row (Shift: range).': '切換作用中的列（Shift：範圍）。',
  'Select all rows in view.': '選取畫面中所有列。',
  'Same as double-clicking the active row.': '等同雙擊作用中的列。',
  'Clear the active row.': '清除作用中的列。',
  'A native modal <dialog>. The browser puts it in the top layer, makes the page behind it inert, keeps focus inside and closes it on Escape: no portal, focus trap or scroll lock in JavaScript. The body only renders while open.':
    '原生的 modal <dialog>。瀏覽器會把它放進頂層（top layer）、讓背後的頁面無法互動、把焦點留在裡面，並在按 Escape 時關閉：不需要 portal、focus trap 或 JavaScript 鎖定捲動。內容只在開啟時渲染。',
  Confirmation: '確認',
  'Actions go in footer. With closeOnBackdrop={false} only the buttons, the close button and Escape close it.':
    '操作按鈕放在 footer。設定 closeOnBackdrop={false} 時，只有按鈕、關閉鈕與 Escape 能關閉它。',
  Form: '表單',
  'The first field of the body is focused when the modal opens.':
    '開啟時會自動聚焦內容的第一個欄位。',
  'Modal props': 'Modal 屬性',
  'Whether the dialog is shown.': '是否顯示對話框。',
  'Called on Escape, the close button and a backdrop click.':
    '按 Escape、關閉鈕或點擊背景時呼叫。',
  'Heading; also labels the dialog.': '標題；也作為對話框的標籤。',
  'Body.': '內容。',
  'Actions, right-aligned under the body.': '操作按鈕，靠右放在內容下方。',
  'Dialog width; never wider than the viewport.':
    '對話框寬度；不會超過視窗寬度。',
  'Close when the backdrop is clicked.': '點擊背景時關閉。',
  'Extra class names.': '額外的 class 名稱。',
  'Toast notifications, called from anywhere (no provider or hook). The state shows as a tinted background and an icon: info, success, warning, error and loading. Only <NoticeHost> re-renders when one appears. The stack is a popover in the top layer, so it shows above modals and stays clickable.':
    '可從任何地方呼叫的通知（不需要 provider 或 hook）。狀態以淡色背景與圖示呈現：info、success、warning、error 與 loading。出現新通知時只有 <NoticeHost> 會重新渲染。通知堆疊是頂層的 popover，所以會顯示在 modal 之上，而且仍可點擊。',
  Types: '類型',
  Duration: '持續時間',
  'Notices close after 4 seconds; duration: 0 keeps one until it is closed.':
    '通知 4 秒後關閉；duration: 0 會一直保留到被關閉。',
  Loading: '載入中',
  'notice.loading stays until it is updated; notice.update turns it into success or error in place. notice.promise does both for a promise.':
    'notice.loading 會一直顯示到被更新；notice.update 會在原地把它變成 success 或 error。notice.promise 會對一個 promise 同時做這兩件事。',
  'Loading notice with a spinner; stays until updated or closed.':
    '附轉圈圖示的載入通知；保留到被更新或關閉。',
  'Changes a notice in place; a new type restarts its timer.':
    '在原地修改通知；換成新類型會重新計時。',
  'Loading while the promise runs, then success or error (messages can be functions of the result).':
    'promise 執行時顯示載入中，之後顯示成功或錯誤（訊息可以是結果的函式）。',
  'Shows an info notice; returns its id.': '顯示 info 通知；回傳它的 id。',
  'Success notice.': '成功通知。',
  'Warning notice.': '警告通知。',
  'Error notice (announced as an alert).': '錯誤通知（以 alert 播報）。',
  'Closes one notice.': '關閉一則通知。',
  'Closes all notices.': '關閉所有通知。',
  Options: '選項',
  Option: '選項',
  'Bold first line.': '粗體的第一行。',
  'Milliseconds before it closes; 0 keeps it open.':
    '關閉前的毫秒數；0 會保持開啟。',
  'A short hint next to an element. It is a native popover, so it is never clipped by a scrolling or overflow-hidden parent; showing and hiding call showPopover() / hidePopover() directly, without React state, so hovering re-renders nothing.':
    '元素旁邊的簡短提示。它是原生 popover，所以不會被會捲動或 overflow-hidden 的父層裁切；顯示與隱藏直接呼叫 showPopover() / hidePopover()，不經過 React state，所以 hover 時什麼都不會重新渲染。',
  Triggers: '觸發方式',
  'hover shows after a short delay (and on keyboard focus); active only while the pointer is pressed; click toggles and closes on Escape or a click outside.':
    'hover 在短暫延遲後顯示（鍵盤聚焦時也會）；active 只在按住指標時顯示；click 會切換顯示，按 Escape 或點擊外面時關閉。',
  Placement: '位置',
  'The tooltip flips to the other side when it does not fit, and stays inside the window.':
    '放不下時，提示會翻到另一側，並保持在視窗內。',
  'On any element': '用在任何元素上',
  'children can be text, an icon or a field. Long content wraps at 280px.':
    'children 可以是文字、圖示或欄位。長內容會在 280px 換行。',
  'Tooltip props': 'Tooltip 屬性',
  'What the tooltip shows.': '提示要顯示的內容。',
  'The element the tooltip belongs to.': '提示所屬的元素。',
  'hover: pointer over or focus inside. active: while pressed. click: toggled by clicks.':
    'hover：指標移到上面或內部聚焦時。active：按住時。click：點擊切換。',
  'Preferred side and alignment.': '偏好的方向與對齊。',
  'Delay before showing on hover, in ms.': 'hover 時顯示前的延遲（ms）。',
  'Never show.': '永不顯示。',
  'A static message in the page flow: a note, a hint or a warning that stays where it is. For messages that appear and go away, use notice. Plain markup and CSS, no state.':
    '頁面流程中的靜態訊息：留在原地的備註、提示或警告。會出現又消失的訊息請用 notice。只有標記與 CSS，沒有 state。',
  Tag: 'Tag',
  'A short tag on the left names what the message is about; this is how the docs mark virtualized components.':
    '左側的短標籤說明訊息的主題；本文件就是用它標示虛擬化元件。',
  'info follows the theme tint; success, warning and error use the status colours.':
    'info 跟隨主題色；success、warning 與 error 使用狀態色。',
  'Title and action': '標題與操作',
  'Message props': 'Message 屬性',
  'Colour. info follows the theme tint.': '顏色。info 跟隨主題色。',
  'A small filled label on the left.': '左側的小型實心標籤。',
  'An icon on the left, in the message colour.': '左側的圖示，使用訊息的顏色。',
  'The message text.': '訊息文字。',
  'Shown on the right, e.g. a link or a Button.':
    '顯示在右側，例如連結或 Button。',
  'Extra class on the box.': '方框的額外 class。',
  'A placeholder in the shape of the content that is still loading, so the page does not jump when it arrives. The highlight is a pseudo-element moved with transform: it animates on the compositor, with no layout, no paint and no React render per frame, and it stops for users who prefer reduced motion.':
    '在內容載入前，以內容的形狀佔位，讓頁面在內容到來時不會跳動。亮光是用 transform 移動的偽元素：在合成器上執行動畫，每一格都沒有排版、沒有重繪、也沒有 React 渲染；對偏好減少動態效果的使用者則會停止。',
  Shapes: '形狀',
  'line for text (lines adds more, the last one shorter), rect for images and blocks, circle for avatars.':
    'line 用於文字（lines 可增加行數，最後一行較短），rect 用於圖片與區塊，circle 用於頭像。',
  'Wrap the real content: it replaces the placeholder when loading turns false, in the same place.':
    '包住真正的內容：loading 變成 false 時，內容會在原位置取代佔位。',
  Static: '靜態',
  'animated={false} draws the shapes without the moving highlight, e.g. for many placeholders at once.':
    'animated={false} 只畫形狀，不畫移動的亮光，適合同時有大量佔位時使用。',
  'Shimmer props': 'Shimmer 屬性',
  'Text lines, a block, or an avatar.': '文字行、區塊或頭像。',
  'Number of lines (line only); the last one is 60% wide.':
    '行數（僅限 line）；最後一行寬 60%。',
  'px for numbers. Defaults: line 100% × 1em, rect 100% × 120px, circle 40px.':
    '數字為 px。預設：line 100% × 1em、rect 100% × 120px、circle 40px。',
  'The moving highlight. Always off with prefers-reduced-motion.':
    '移動的亮光。在 prefers-reduced-motion 時一律關閉。',
  'When false, children are rendered instead.':
    '為 false 時改為渲染 children。',
  'The real content, shown when loading is false.':
    '真正的內容，loading 為 false 時顯示。',
  'How far a task has got. The fill is scaled with transform: scaleX(), so a new value changes one CSS variable and the bar is neither laid out nor painted again. Without a value the bar is indeterminate: a band sweeps with transform only, and stops for users who prefer reduced motion.':
    '任務的進度。填充部分以 transform: scaleX() 縮放，所以新的值只會改變一個 CSS 變數，進度條不會重新排版或重繪。沒有 value 時為不確定進度：一條色帶只用 transform 來回掃動，對偏好減少動態效果的使用者則會停止。',
  Value: '數值',
  'Colours, heights and indeterminate': '顏色、高度與不確定進度',
  'Progress props': 'Progress 屬性',
  'Current value; undefined makes the bar indeterminate.':
    '目前的值；undefined 會讓進度條變成不確定進度。',
  'Value of a full bar.': '進度條全滿時的值。',
  'Text above the bar (also its accessible name).':
    '進度條上方的文字（也是它的無障礙名稱）。',
  'Percentage on the right of the label.': '在標籤右側顯示百分比。',
  'Fill colour.': '填充顏色。',
  'Bar height in px.': '進度條高度（px）。',
  'Rounded track ends.': '軌道兩端為圓角。',
  'A text field with a label, built-in validation and a clear button. The focus ring is pure CSS (:focus-within); uncontrolled inputs keep their text in the DOM, so typing does not re-render.':
    '帶標籤、內建驗證與清除按鈕的文字欄位。焦點外框是純 CSS（:focus-within）；非受控輸入框的文字留在 DOM 裡，所以打字不會重新渲染。',
  Uncontrolled: '非受控',
  'Without onChange the input keeps its own text; value is only the initial text.':
    '沒有 onChange 時，輸入框自己保存文字；value 只是初始文字。',
  Controlled: '受控',
  'With onChange the input shows value and reports every change.':
    '有 onChange 時，輸入框顯示 value 並回報每次變更。',
  Validation: '驗證',
  'keyboardType checks the text as it is typed and shows the message under the field. Try typing letters into Quantity.':
    'keyboardType 會在輸入時檢查文字，並在欄位下方顯示訊息。試著在 Quantity 輸入字母。',
  States: '狀態',
  'Prefix and suffix': '前綴與後綴',
  'Text or an icon inside the box, such as a currency, a unit or a search icon.':
    '框內的文字或圖示，例如貨幣、單位或搜尋圖示。',
  Addon: '附加元件（Addon）',
  'addonBefore / addonAfter join text or a Button to the edge of the box, full height. With an uncontrolled input, read the text through ref; onPressEnter fires on Enter.':
    'addonBefore / addonAfter 把文字或 Button 以全高接在框的邊緣。非受控輸入框請透過 ref 讀取文字；按 Enter 時會觸發 onPressEnter。',
  'Built-in button': '內建按鈕',
  'A Button in suffix (or prefix) sits inside the box: two size steps smaller, inset from the border, and it never makes the box taller. Use it for an action on the text itself; use addonAfter for the main action of the field.':
    '放在 suffix（或 prefix）的 Button 會位於框內：小兩級尺寸、與邊框保持距離，而且不會讓框變高。用於針對文字本身的操作；欄位的主要操作請用 addonAfter。',
  Password: '密碼',
  'Text or an icon inside the box, such as a currency, a unit or a search icon. Values like these are short, so the fields can be narrow: eight fit on one line and the form stays dense yet easy to read.':
    '框內的文字或圖示，例如貨幣、單位或搜尋圖示。這類數值都很短，欄位可以做得窄：一行剛好放滿八個，表單既緊湊又容易閱讀。',
  Tolerance: '公差',
  '↑ ↓ move between sections when the bar has focus.':
    '當列取得焦點時，用 ↑ ↓ 在區段之間移動。',
  '· rows': '· 每頁筆數',
  '100,000 rows imported.': '已匯入 100,000 筆資料。',
  '25 pcs waiting at 0002.000 for 3 h 12 min.':
    '25 片在 0002.000 等待了 3 小時 12 分。',
  '3 lots wait more than 4 hours.': '有 3 批等待超過 4 小時。',
  '6-digit code': '6 位數驗證碼',
  'A dry run of a request against current capacity; nothing is reserved until you apply it.':
    '以目前產能試算一筆需求；在套用之前不會保留任何資源。',
  'A text suffix can be a keyboard shortcut: Kbd renders native <kbd> keys. On phones and tablets (no hover, a coarse pointer) the hint is removed automatically, suffix included, since there is no keyboard to press it on; showOnTouch keeps keys that are content, like the keyboard table on the overview.':
    '文字後綴可以是鍵盤快捷鍵：Kbd 會渲染原生的 <kbd> 按鍵。在手機與平板（無 hover、粗略指標）上，提示會連同後綴自動移除，因為沒有鍵盤可按；若按鍵本身是內容（例如總覽的鍵盤操作表），可用 showOnTouch 保留。',
  'About queue time': '關於等待時間',
  'About this page': '關於此頁',
  Actions: '動作',
  'activeTab:': 'activeTab：',
  Activity: '動態',
  Add: '新增',
  Address: '地址',
  'Advanced (disabled)': '進階（停用）',
  Alerts: '警示',
  Align: '對齊',
  'All channels': '所有管道',
  App: '應用程式',
  'App (phone)': '應用程式（手機）',
  Applied: '已套用',
  Apply: '套用',
  'Apply MPCS': '申請 MPCS',
  Archive: '封存',
  'Auto refresh': '自動重新整理',
  'Batch size': '批量大小',
  'Beta features': '測試版功能',
  'Booking period': '預約期間',
  'Booking Simulation': '預約模擬',
  'Busy state: spinner, loadingLabel, aria-busy; acts disabled but keeps focus.':
    '忙碌狀態：轉圈、loadingLabel、aria-busy；行為如同停用，但保留焦點。',
  'Busy while the Promise returned by onClick is pending. false turns it off.':
    'onClick 回傳的 Promise 尚未完成時呈忙碌狀態。設為 false 可關閉。',
  Cancel: '取消',
  Center: '置中',
  Checked: '已勾選',
  'Checked, disabled': '已勾選、停用',
  'checked:': 'checked：',
  'Clear all': '全部清除',
  'Clear filters': '清除篩選',
  'Clear selection': '清除選取',
  'Clear sort': '清除排序',
  Click: '點擊',
  'Click again or outside to close': '再點一次或點擊外部即可關閉',
  'Click handler. Return a Promise and the button stays busy until it settles (see autoLoading).':
    '點擊處理函式。回傳 Promise 時，按鈕會保持忙碌直到它完成（見 autoLoading）。',
  Columns: '欄位',
  Comfortable: '舒適',
  Command: '指令',
  Compact: '緊湊',
  'Compact rows': '緊湊列',
  Container: '容器',
  'Content of the segment.': '區塊的內容。',
  Coupon: '優惠券',
  'Coupon code': '優惠碼',
  Create: '建立',
  'Created By': '建立者',
  'Dark mode': '深色模式',
  Dashboard: '儀表板',
  Date: '日期',
  Day: '日',
  'Day shift': '日班',
  Delete: '刪除',
  'Delete 3 requests': '刪除 3 筆需求',
  'Delete 3 requests?': '要刪除 3 筆需求嗎？',
  Deleted: '已刪除',
  'Description ({count} characters)': '說明（{count} 個字元）',
  'Disabled outline': '停用（外框）',
  'Discard changes': '捨棄變更',
  'Dispatch rule': '派工規則',
  Download: '下載',
  'Due date': '到期日',
  Duplicate: '複製',
  'Earliest due date': '最早到期優先',
  Email: '電子郵件',
  'Email notifications': '電子郵件通知',
  Error: '錯誤',
  'Excel (.xlsx)': 'Excel（.xlsx）',
  Export: '匯出',
  'Export CSV': '匯出 CSV',
  Fab: '廠區',
  Filters: '篩選',
  'First in, first out': '先進先出',
  'Focus grid': '聚焦表格',
  From: '起',
  'From Ope No': '起始站別',
  'Highest priority first': '優先權高者優先',
  History: '歷史',
  Hold: '暫停',
  Home: '首頁',
  'How long does a simulation take?': '模擬需要多久？',
  'How virtualization works': '虛擬化的運作方式',
  'In the History tab, once it is enabled for your account.':
    '在「歷史」分頁，帳號啟用後即可查看。',
  Info: '資訊',
  'Inside a container': '在容器內',
  'JS heap': 'JS 堆積',
  Keyword: '關鍵字',
  'last selected:': '最後選取：',
  Left: '靠左',
  'Loading → success': '載入中 → 成功',
  'loading prop': 'loading 屬性',
  'Loading state': '載入狀態',
  Locked: '鎖定',
  'Locked off': '鎖定為關',
  'Locked on': '鎖定為開',
  'Lot ID': '批號',
  'Lot TMNK01.1': '批號 TMNK01.1',
  'Lot TMNK01.1 is waiting at step 0002.000.':
    '批號 TMNK01.1 正在站點 0002.000 等待。',
  Lots: '批次',
  'Lots that wait more than 4 hours are flagged in red. The limit is set per route in Settings.':
    '等待超過 4 小時的批次會以紅色標示。上限可在「設定」中依流程設定。',
  Merge: '合併',
  Month: '月',
  More: '更多',
  Name: '名稱',
  'New lot': '新批次',
  'New request': '新需求',
  'Newest first': '最新優先',
  Newsletter: '電子報',
  'Next step: 0003.000 (Etch)': '下一站：0003.000（蝕刻）',
  'Next step: 0003.000 (Etch).': '下一站：0003.000（蝕刻）。',
  'Night shift': '夜班',
  'Not available.': '無法使用。',
  Notes: '備註',
  'of 1,500': '／共 1,500',
  'Oldest first': '最舊優先',
  Opacity: '不透明度',
  'Open modal': '開啟對話框',
  Operator: '作業員',
  Owner: '負責人',
  'Owner (uncontrolled)': '負責人（非受控）',
  'Owner: JHERK.': '負責人：JHERK。',
  'page:': '頁數：',
  'Part number, then Enter or Search': '輸入料號，按 Enter 或「搜尋」',
  'Part prefix': '料號前綴',
  'PIN (no eye)': 'PIN（無顯示按鈕）',
  'Please enter address...': '請輸入地址…',
  'Please enter description...': '請輸入說明…',
  'Press and hold': '按住',
  Price: '價格',
  Primary: '主要',
  Priority: '優先權',
  'Priority (try >= 80)': '優先權（試試 >= 80）',
  Product: '產品',
  'Promise (fails)': 'Promise（失敗）',
  Push: '推播',
  Quantity: '數量',
  Quarter: '季',
  Query: '查詢',
  'Queue time': '等待時間',
  'Quick (1s)': '快速（1 秒）',
  'Reason for hold': '暫停原因',
  'Rebase and merge': 'Rebase 後合併',
  Redo: '重做',
  Remark: '備註',
  'Remember me': '記住我',
  Reports: '報表',
  Request: '需求',
  'Request (100,000 options)': '需求（100,000 個選項）',
  'Request failed': '請求失敗',
  'Request ID': '需求編號',
  'Request name...': '需求名稱…',
  'Request that fails': '會失敗的請求',
  Required: '必填',
  Right: '靠右',
  'Route N05': '流程 N05',
  Row: '列',
  'Rows and columns are virtualized.': '列與欄都經過虛擬化。',
  Run: '執行中',
  'Run a command': '執行指令',
  Save: '儲存',
  'Saved.': '已儲存。',
  'Save a copy': '另存副本',
  'Save as draft': '儲存為草稿',
  'Scroll to row': '捲動到列',
  'Scroll to top': '捲動到頂端',
  Search: '搜尋',
  'Search docs': '搜尋文件',
  'searched:': '搜尋內容：',
  Sections: '區段',
  'Select a fab...': '選擇廠區…',
  'Select urgent': '選取緊急項目',
  'Send code': '傳送驗證碼',
  Settings: '設定',
  Shift: '班別',
  'Ship date (weekdays, from today)': '出貨日（平日，從今天起）',
  'Shown on hover or focus': '滑鼠移入或取得焦點時顯示',
  'Shown while pressed': '按住時顯示',
  Sort: '排序',
  Speed: '速度',
  'Squash and merge': 'Squash 後合併',
  Status: '狀態',
  'Step 0002.000': '站點 0002.000',
  'Sticky error': '常駐錯誤',
  'Street, city': '街道、城市',
  'Striped rows': '條紋列',
  'Submit order': '送出訂單',
  Submitted: '送出時間',
  'Submitting…': '送出中…',
  Subscribe: '訂閱',
  Success: '成功',
  Tech: '製程',
  'Tech (custom order)': '製程（自訂順序）',
  'Tech (N + 2 digits)': '製程（N + 2 位數字）',
  Temperature: '溫度',
  'Text beside the spinner while busy; true shows the localized "Processing…". Without it the spinner alone replaces the label.':
    '忙碌時顯示在轉圈旁的文字；設為 true 會顯示依語系翻譯的「處理中…」。不設定則只以轉圈取代標籤。',
  'The route N05 could not be loaded.': '無法載入流程 N05。',
  'The server did not answer. Try again.': '伺服器沒有回應，請再試一次。',
  'The simulation uses the WIP snapshot from yesterday.':
    '此模擬使用昨天的在製品快照。',
  'This cannot be undone.': '此動作無法復原。',
  'This dialog is a native <dialog>: Escape, the close button or a click on the backdrop closes it, and focus stays inside while it is open.':
    '這個對話框是原生的 <dialog>：按 Escape、關閉按鈕或點擊背景都能關閉，開啟期間焦點會留在框內。',
  To: '迄',
  'To Ope No': '目標站別',
  Tool: '機台',
  Tools: '工具',
  'Type to filter...': '輸入以篩選…',
  'Typing here re-renders nothing.': '在這裡輸入不會造成任何重新渲染。',
  Undo: '復原',
  'Unsaved changes': '尚未儲存的變更',
  Upload: '上傳',
  'Uploading lots.csv': '正在上傳 lots.csv',
  Username: '使用者名稱',
  'Usually a few seconds. Large batches are queued and run in order.':
    '通常只要幾秒。大量批次會排隊依序執行。',
  'value:': 'value：',
  Verification: '驗證',
  'Very long label name wraps': '很長的標籤名稱會自動換行',
  View: '檢視',
  'View (vertical line)': '檢視（垂直線條）',
  'View (vertical pills)': '檢視（垂直膠囊）',
  Volume: '音量',
  'Waiting for the scheduler': '等待排程器',
  Warning: '警告',
  Website: '網站',
  Week: '週',
  Weekend: '週末',
  'What is a booking simulation?': '什麼是預約模擬？',
  'When onClick returns a Promise (an async handler, an API call), the button is busy until it settles, whether it resolves or fails: a spinner, loadingLabel if given, aria-busy, and it acts disabled, so a second click sends nothing and a form is not submitted twice. It keeps focus. The label and the busy content share one grid cell, so the width never jumps. loading sets the state yourself.':
    '當 onClick 回傳 Promise（async 處理函式、API 呼叫）時，按鈕會在它完成前保持忙碌，不論成功或失敗：顯示轉圈、有設定時顯示 loadingLabel、加上 aria-busy，並且行為如同停用，所以再點一次不會重送，表單也不會送出兩次。焦點會保留。標籤與忙碌內容共用同一個 grid 格，寬度不會跳動。loading 則讓你自行設定狀態。',
  'Where can I see past requests?': '在哪裡可以看到過去的需求？',
  'You edited 12 cells. Save them before leaving this page.':
    '你編輯了 12 個儲存格，離開此頁前請先儲存。',
  Zip: '郵遞區號',
  '3 requests were deleted.': '已刪除 3 筆需求。',
  'Please enter a name first.': '請先輸入名稱。',
  'Request "{name}" was created.': '已建立需求「{name}」。',
  'Simulation queued.': '模擬已排入佇列。',
  'Booking applied to FAB12.': '預約已套用到 FAB12。',
  'Capacity is above 90% for N05 next week.': 'N05 下週產能使用率超過 90%。',
  'Could not reach the scheduler.': '無法連線到排程器。',
  'Connection lost. Reconnecting…': '連線中斷，正在重新連線…',
  'Copied.': '已複製。',
  'Applying booking…': '正在套用預約…',
  'Booking applied.': '預約已套用。',
  'Running simulation…': '正在執行模擬…',
  'Done:': '完成：',
  'Simulation failed: the scheduler timed out.': '模擬失敗：排程器逾時。',
  'Chose {key}.': '已選擇 {key}。',
  Opened: '已開啟',
  'Clicked row': '點擊列',
  'Created by': '建立者',
  'rounded gives the field and its addons pill ends. Textarea and Dropdown take it too. By design, corners follow the density: Dense caps them at 1.5× the field padding, and Tight makes every corner square, so a corner never cuts into the text.':
    'rounded 讓欄位與附加元件兩端變成膠囊形。Textarea 與 Dropdown 也支援。這是系統設計：圓角會跟著緊密程度變化，「密集」時圓角上限為欄位內距的 1.5 倍，「極密」時所有圓角都變成直角，避免圓角切到文字。',
  'variant="navbar": a floating rounded bar for app navigation, with icons and badges. stacked puts the icons above the labels and fullWidth shares the width, for a bottom bar on phones. By design, corners follow the density: Dense caps them at 1.5× the field padding, and Tight makes every corner square, so a corner never cuts into the text.':
    'variant="navbar"：用於應用程式導覽的浮動圓角列，可放圖示與徽章。stacked 把圖示放在標籤上方，fullWidth 平分寬度，適合手機的底部導覽列。這是系統設計：圓角會跟著緊密程度變化，「密集」時圓角上限為欄位內距的 1.5 倍，「極密」時所有圓角都變成直角，避免圓角切到文字。',
  'rounded gives pill ends; ButtonGroup and SplitButton take it too. By design, corners follow the density: Dense caps them at 1.5× the field padding, and Tight makes every corner square, so a corner never cuts into the text.':
    'rounded 讓按鈕兩端變成膠囊形；ButtonGroup 與 SplitButton 也適用。這是系統設計：圓角會跟著緊密程度變化，「密集」時圓角上限為欄位內距的 1.5 倍，「極密」時所有圓角都變成直角，避免圓角切到文字。',
  'Fully rounded (pill) ends. By design, Dense caps the corners and Tight makes them square.':
    '兩端完全圓角（膠囊形）。依系統設計，「密集」會限制圓角大小，「極密」會變成直角。',
  'Rounded track ends. By design, Dense caps the corners and Tight makes them square.':
    '軌道兩端為圓角。依系統設計，「密集」會限制圓角大小，「極密」會變成直角。',
  'Corner radius of buttons / of inputs and dropdowns (default 6px). By design, Dense caps every radius at 1.5× the field padding and Tight sets it to 0 (--radius-cap), so a corner never cuts into the text.':
    '按鈕／輸入框與下拉選單的圓角（預設 6px）。依系統設計，「密集」時所有圓角上限為欄位內距的 1.5 倍，「極密」時設為 0（--radius-cap），避免圓角切到文字。',
  'Density is the room around the text, separate from its size. compact is the default, because data-heavy screens want as much on screen as possible; comfortable and spacious add room, dense and tight take it away, down to 1px of padding in tight. Padding, gaps and the row height of Grid, Excel and Table all follow; virtualized rows are measured again when the attribute changes. Corners follow too, by design: in dense every radius is capped at 1.5× the field padding (pills become slightly rounded), and in tight every corner is square, so a corner never cuts into the text. This applies to every component with corners: Button, ButtonGroup, SplitButton, Input, Textarea, Dropdown, DatePicker, Pagination, TabBar, Progress, Segment and the rest.':
    '密度是文字周圍的空間，和字級各自獨立。預設是 compact（緊湊），因為資料密集的畫面希望一次看到越多越好；comfortable 與 spacious 增加空間，dense 與 tight 則再縮小，tight 的內距只剩 1px。內距、間距以及 Grid、Excel、Table 的列高都會跟著改變；屬性改變時，虛擬化的列高會重新量測。圓角也會跟著變化，這是系統設計：dense（密集）時所有圓角上限為欄位內距的 1.5 倍（膠囊形會變成小圓角），tight（極密）時所有角都是直角，避免圓角切到文字。所有有圓角的元件都適用：Button、ButtonGroup、SplitButton、Input、Textarea、Dropdown、DatePicker、Pagination、TabBar、Progress、Segment 等。',
  Installation: '安裝',
  'Add basis104 to a React project in a few steps: install the package, import the stylesheet once, choose a theme and use the components.':
    '只要幾個步驟就能把 basis104 加進 React 專案：安裝套件、匯入一次樣式、選擇主題，然後使用元件。',
  '1. Install': '1. 安裝',
  'Pick your package manager; every command on this page follows the choice. React 19 and react-dom 19 are peer dependencies. TypeScript types ship with the package, so there is no @types package to add.':
    '選擇你的套件管理工具，這一頁所有指令都會跟著切換。React 19 與 react-dom 19 是 peer dependencies。套件已內建 TypeScript 型別，不需要另外安裝 @types 套件。',
  'Starting a new project': '從新專案開始',
  'No project yet? Vite creates a React + TypeScript app in a few seconds. Then add basis104 to it and start the dev server.':
    '還沒有專案嗎？Vite 幾秒內就能建立 React + TypeScript 應用程式。接著加入 basis104，啟動開發伺服器即可。',
  '2. Import the styles once': '2. 匯入一次樣式',
  'One stylesheet holds every theme, size, density and component style. Import it once, in the entry file, before your own styles.':
    '一個樣式檔就包含所有主題、尺寸、密度與元件樣式。在入口檔案匯入一次，放在你自己的樣式之前。',
  '3. Choose a theme': '3. 選擇主題',
  'Themes and colour schemes are attributes on body; size and density are attributes on any element and apply to everything inside it. Changing them later re-renders nothing.':
    '主題與亮暗配色是 body 上的屬性；尺寸與密度可以放在任何元素上，套用到它裡面的所有內容。之後切換也不會重新渲染。',
  '4. Use the components': '4. 使用元件',
  'Import components by name. LocaleProvider sets the language of the built-in texts; without it they are in English.':
    '依名稱匯入元件。LocaleProvider 設定內建文字的語言；沒有它時為英文。',
  'Sass source': 'Sass 原始檔',
  'To change the styles at the source, import the Sass files instead of the CSS file, in this order. Sass must be installed in your project.':
    '想從原始碼修改樣式時，改為依下列順序匯入 Sass 檔案，取代 CSS 檔。專案中需要安裝 Sass。',
  'Server rendering': '伺服器端渲染',
  'The components run in the browser. In Next.js or another server-rendering framework, use them in client components. Grid, Table and Excel measure the page, so render them only on the client.':
    '元件在瀏覽器中執行。在 Next.js 或其他伺服器端渲染框架中，請在 client component 裡使用。Grid、Table 與 Excel 需要量測頁面，只能在用戶端渲染。',
  'Fixed, from data-size and data-density':
    '固定，由 data-size 與 data-density 決定',
  'Fixed: rowHeight (30px here), or from data-size and data-density':
    '固定：rowHeight（此範例為 30px），未指定時由 data-size 與 data-density 決定',
  Drawer: 'Drawer',
  'Open drawer': '開啟抽屜',
  'Request NTO_20202': '需求單 NTO_20202',
  'A drawer keeps the page in view while you look at one record. It is a native <dialog>: Escape, the close button or a click on the backdrop closes it.':
    '抽屜讓你查看單筆資料時仍看得到原本的頁面。它是原生的 <dialog>：按 Esc、關閉按鈕或點擊背景都會關閉。',
  'Step {n}: checked and passed.': '步驟 {n}：已檢查並通過。',
  'Opens from the chosen edge, full length along it.':
    '從選擇的那一側開啟，沿著該邊佔滿整個長度。',
  'Filters applied.': '已套用篩選。',
  'Urgent only': '只顯示急件',
  'A panel along one edge of the screen, for details, filters or a form beside the page. Like Modal it is a native modal <dialog>: the browser puts it in the top layer, makes the page behind it inert, keeps focus inside and closes it on Escape. It appears in place, without a slide. The header and footer stay put while the body scrolls.':
    '沿著螢幕一側的面板，用來在頁面旁顯示詳細資料、篩選條件或表單。和 Modal 一樣是原生的 modal <dialog>：瀏覽器把它放進 top layer、讓背後的頁面變成 inert、焦點留在裡面，並在按 Esc 時關閉。它直接出現，沒有滑入動畫。內容捲動時，標題列與底部按鈕列固定不動。',
  'Opens from the right, 400px wide. A long body scrolls on its own; the header stays.':
    '從右側開啟，寬 400px。內容很長時只有內容區捲動，標題列固定。',
  'placement picks the edge. size is the width for left and right, the height for top and bottom; it never exceeds the screen.':
    'placement 選擇從哪一側開啟。size 在左右時是寬度、在上下時是高度，永遠不會超出螢幕。',
  'Filters with actions': '附操作按鈕的篩選',
  'Actions go in footer, which stays at the bottom. The first field of the body is focused when the drawer opens.':
    '操作按鈕放在 footer，固定在底部。抽屜開啟時，內容的第一個欄位會取得焦點。',
  'Whether the drawer is shown.': '是否顯示抽屜。',
  'Heading; also labels the drawer.': '標題；同時作為抽屜的標籤。',
  'Actions, right-aligned at the bottom of the panel.':
    '操作按鈕，靠右固定在面板底部。',
  'The edge it opens from.': '從哪一側開啟。',
  'Width for left and right, height for top and bottom; never larger than the screen.':
    '左右時為寬度、上下時為高度；不會大於螢幕。',
  'Drawer props': 'Drawer props',
  Urgent: '急件',
  Queued: '排隊中',
  'No filters.': '沒有篩選條件。',
  'The site filter cannot be removed.': '廠區篩選無法移除。',
  'Site: Hsinchu': '廠區：新竹',
  'Removed {name}.': '已移除 {name}。',
  'A short label with a border: a status, a category, a filter in use. Colour, size and corners are pure CSS. A tag can show a number at its end, or a close button whose click does only what you decide.':
    '有邊框的簡短標籤，用來表示狀態、分類或正在使用的篩選條件。顏色、尺寸與圓角都是純 CSS。標籤尾部可以顯示數字，或一個關閉按鈕，點擊後的行為完全由你決定。',
  Colours: '顏色',
  'The same colours as Button. One colour drives the border, the pale fill and the text; the text is mixed toward the normal text colour, so even yellow stays readable in light and dark. neutral, the default, follows the text colour.':
    '顏色和 Button 相同。一個顏色同時決定邊框、淡色底與文字；文字會往一般文字色混合，所以即使是黃色，在亮色與暗色下都清楚好讀。預設的 neutral 跟隨文字顏色。',
  'Sizes and corners': '尺寸與圓角',
  'sm, md and lg are relative to the text around the tag, so data-size scales them too. rounded gives pill ends. By design, corners follow the density: Dense caps them at 1.5× the field padding, and Tight makes every corner square, so a corner never cuts into the text.':
    'sm、md、lg 以標籤周圍的文字為基準，所以也會跟著 data-size 縮放。rounded 讓兩端變成膠囊形。系統設計：圓角會跟著密度改變，Dense（密集）時圓角上限為欄位內距的 1.5 倍，Tight（極密）時所有角都變成直角，避免圓角吃掉文字。',
  'Icon and count': '圖示與數字',
  'icon goes before the text; count shows a number at the end, such as how many rows a status has.':
    'icon 放在文字前面；count 在尾部顯示數字，例如某個狀態有幾筆資料。',
  Closable: '可關閉',
  'onClose adds a close button at the end. The tag never hides itself: here the click removes the filter from the list. The button is named "Remove N05" for screen readers.':
    'onClose 會在尾部加上關閉按鈕。標籤不會自己隱藏：這裡點擊後是把篩選條件從清單移除。螢幕閱讀器會把按鈕讀成「移除「N05」」。',
  'You decide what closing does': '點擊關閉後做什麼由你決定',
  'The click can do anything: the site filter refuses and explains why, the others are removed and a notice confirms it.':
    '點擊後可以做任何事：廠區篩選會拒絕並說明原因，其他標籤則被移除，並跳出通知確認。',
  'Tag props': 'Tag props',
  'The text.': '文字。',
  'Border, fill and text colour.': '邊框、底色與文字顏色。',
  'Relative to the surrounding text.': '以周圍文字為基準。',
  'An icon before the text.': '文字前面的圖示。',
  'A number after the text.': '文字後面的數字。',
  'Shows a close button at the end and is called on its click. The tag does nothing else on its own.':
    '在尾部顯示關閉按鈕，點擊時呼叫。標籤本身不會做其他事。',
  'Text for the close button\'s name when children is not plain text ("Remove …").':
    'children 不是純文字時，關閉按鈕要讀出的名稱（「移除…」）。',
  Done: '完成',
  'type="password" gets an eye button that shows and hides the text. It is a real button: reachable with Tab, announced as "Show password" / "Hide password" (in the current language) with aria-pressed. revealable={false} removes it.':
    'type="password" 會加上一個顯示／隱藏文字的眼睛按鈕。它是真正的按鈕：可用 Tab 到達，會以目前語言播報「顯示密碼」／「隱藏密碼」並帶有 aria-pressed。revealable={false} 可移除它。',
  'Shortcut hint': '快捷鍵提示',
  'A text suffix can be a keyboard shortcut: Kbd renders native <kbd> keys.':
    '文字後綴可以是鍵盤快捷鍵：Kbd 會渲染原生的 <kbd> 按鍵。',
  Rounded: '圓角',
  'rounded gives the field and its addons pill ends. Textarea and Dropdown take it too.':
    'rounded 讓欄位與附加元件兩端變成膠囊形。Textarea 與 Dropdown 也支援。',
  'Inline label (dense layout)': '同行標籤（緊密排版）',
  'labelPosition="left" keeps the label and the field on one line, so more fields fit on screen. labelWidth gives every label the same column; long labels wrap onto more lines inside that column, and the field stays level with the first line. Textarea and Dropdown take the same props.':
    'labelPosition="left" 讓標籤與欄位在同一行，畫面上能放更多欄位。labelWidth 讓所有標籤佔同樣寬的一欄；過長的標籤會在這欄內換行，欄位則與第一行對齊。Textarea 與 Dropdown 使用相同的屬性。',
  'Input props': 'Input 屬性',
  'Label above the field.': '欄位上方的標籤。',
  'Shown text (controlled) or initial text (uncontrolled).':
    '顯示的文字（受控）或初始文字（非受控）。',
  'Called with the new text. Giving it makes the input controlled.':
    '以新文字呼叫。傳入它會讓輸入框變成受控。',
  'Force controlled or uncontrolled mode.': '強制使用受控或非受控模式。',
  'Validation rule.': '驗證規則。',
  'Pattern for keyboardType="custom".':
    'keyboardType="custom" 時使用的正規表示式。',
  'Native input type.': '原生 input 的 type。',
  'Marks the label with * and sets required.': '在標籤加上 * 並設定 required。',
  'Disables the field and hides the clear button.': '停用欄位並隱藏清除按鈕。',
  'Show the clear button.': '顯示清除按鈕。',
  'type="password" only: the eye button that shows the text.':
    '僅限 type="password"：顯示文字的眼睛按鈕。',
  'Placeholder text.': '佔位文字。',
  'Share of a Row (out of 12) per breakpoint.':
    '在 Row 中各斷點佔的份數（共 12）。',
  'left puts the label and the field on one line, for dense forms.':
    'left 讓標籤與欄位在同一行，適合緊密的表單。',
  'Fully rounded (pill) ends.': '兩端完全圓角（膠囊形）。',
  'Label column width when labelPosition is left (px for numbers), so fields in a column line up.':
    'labelPosition 為 left 時標籤欄的寬度（數字為 px），讓同一欄的欄位對齊。',
  'Inside the box, before / after the text: a unit, a currency, an icon, or a built-in Button (shown two sizes smaller, inset from the border).':
    '框內、文字前／後：單位、貨幣、圖示，或內建的 Button（小兩級尺寸、與邊框保持距離）。',
  'Joined to the left / right edge of the box, full height: text, or a suffix Button such as Search.':
    '以全高接在框的左／右邊緣：文字，或像搜尋這樣的後綴 Button。',
  'Called with the current text when Enter is pressed.':
    '按下 Enter 時以目前文字呼叫。',
  'The native <input>, e.g. to read an uncontrolled value from an addon button.':
    '原生 <input>，例如從附加按鈕讀取非受控的值。',
  'Passed to the <input>.': '傳給 <input>。',
  'A multi-line text field. Like Input, it is uncontrolled unless value is given.':
    '多行文字欄位。和 Input 一樣，除非給了 value，否則是非受控。',
  'Inline label': '同行標籤',
  'labelPosition="left" puts the label beside the textarea, level with its first line. Use the same labelWidth as the inputs around it so the fields line up.':
    'labelPosition="left" 把標籤放在文字區塊旁，與第一行對齊。和周圍的輸入框使用相同的 labelWidth，欄位就會對齊。',
  'Textarea props': 'Textarea 屬性',
  'Controlled text.': '受控的文字。',
  'Initial text when uncontrolled.': '非受控時的初始文字。',
  'Called with the new text.': '以新文字呼叫。',
  'Visible lines; the user can resize vertically.':
    '可見的行數；使用者可垂直調整大小。',
  'Native states.': '原生狀態。',
  'Share of a Row.': '在 Row 中佔的份數。',
  'A native checkbox tinted with accent-color. The browser draws it and handles the keyboard; no icons are rendered.':
    '以 accent-color 上色的原生核取方塊。由瀏覽器繪製並處理鍵盤，不渲染任何圖示。',
  Indeterminate: '部分選取',
  'A parent checkbox shows a partial selection with indeterminate.':
    '父層核取方塊以 indeterminate 表示部分選取。',
  Disabled: '停用',
  'Checkbox props': 'Checkbox 屬性',
  'Checked state (controlled).': '勾選狀態（受控）。',
  'New state, and whether Shift was held (for range selection).':
    '新狀態，以及是否按住 Shift（用於範圍選取）。',
  'Shows the partially-checked mark.': '顯示部分勾選的符號。',
  'Text next to the box.': '方框旁的文字。',
  'Accessible name when there is no label.': '沒有標籤時的無障礙名稱。',
  'Disables the checkbox.': '停用核取方塊。',
  'Options: the menu is a react-virtualized List, so 100,000 options open as fast as 5. Filtering runs on the options array; the arrow keys scroll the list by index.':
    '選項：選單是 react-virtualized List，所以 100,000 個選項打開的速度和 5 個一樣快。篩選在選項陣列上執行；方向鍵依索引捲動清單。',
  'A combobox: type to filter, arrows and Page Up/Down to move, Enter to pick, Escape to close. The list is virtualized, so thousands of options open instantly; hover highlighting is CSS only.':
    '下拉選單（combobox）：打字篩選，方向鍵與 Page Up/Down 移動，Enter 選取，Escape 關閉。清單已虛擬化，數千個選項也能瞬間打開；hover 的醒目提示只用 CSS。',
  'Large lists': '大量清單',
  '100,000 options, filtered as you type.': '100,000 個選項，邊打字邊篩選。',
  Groups: '分組',
  'Give options a group field and they are shown under a title per group (groups in order of first appearance, so ETCH03 joins Etch). Typing filters inside the groups and keeps a title while any of its options match; the arrow keys skip the titles. itemGroup names another field.':
    '給選項一個 group 欄位，就會依組別顯示在各自的標題下（組別依第一次出現的順序，所以 ETCH03 會歸入 Etch）。打字會在組內篩選，只要組內還有符合的選項就保留標題；方向鍵會跳過標題。itemGroup 可指定其他欄位。',
  'Custom fields': '自訂欄位',
  'itemText and itemValue pick the fields of your option objects.':
    'itemText 與 itemValue 指定選項物件中要用的欄位。',
  'labelPosition="left" puts the label beside the field. With the same labelWidth, dropdowns line up with the inputs around them; the menu still opens under the field only.':
    'labelPosition="left" 把標籤放在欄位旁。使用相同的 labelWidth，下拉選單就會與周圍的輸入框對齊；選單仍然只在欄位下方展開。',
  'Dropdown props': 'Dropdown 屬性',
  'Options to choose from.': '可選的選項。',
  'Selected value (controlled).': '已選的值（受控）。',
  'Initial value when uncontrolled.': '非受控時的初始值。',
  'Called with the new value and its option (null when cleared).':
    '以新值與其選項呼叫（清除時為 null）。',
  'Option field shown as text.': '作為文字顯示的選項欄位。',
  'Option field naming its group; grouped options get a title row.':
    '表示組別的選項欄位；分組的選項會有標題列。',
  'Option field used as the value.': '作為值的選項欄位。',
  'Marks the label with *.': '在標籤加上 *。',
  'An on/off switch for settings that apply at once. It is a native checkbox with role="switch" drawn in CSS: the browser handles Space and forms, and the thumb moves with a transform, without a transition.':
    '用於立即生效設定的開關。它是 role="switch" 的原生核取方塊，以 CSS 繪製：瀏覽器處理空白鍵與表單，圓鈕以 transform 移動，沒有 transition。',
  'Without checked the switch keeps its own state; defaultChecked sets where it starts.':
    '沒有 checked 時開關自己保存狀態；defaultChecked 設定初始位置。',
  'Disabled and without label': '停用與無標籤',
  'Switch props': 'Switch 屬性',
  'On or off. Giving it makes the switch controlled.':
    '開或關。傳入它會讓開關變成受控。',
  'Initial state when uncontrolled.': '非受控時的初始狀態。',
  'Called with the new state.': '以新狀態呼叫。',
  'Text after the switch; clicking it toggles too.':
    '開關後面的文字；點它也會切換。',
  'Accessible name when there is no visible label.':
    '沒有可見標籤時的無障礙名稱。',
  'One choice out of a few. Native radio buttons in a fieldset: the browser draws them (tinted with accent-color), moves and selects with the arrow keys, and submits the value with the form.':
    '從少數選項中選一個。fieldset 裡的原生單選按鈕：由瀏覽器繪製（以 accent-color 上色），用方向鍵移動與選取，並隨表單送出值。',
  'Column, uncontrolled': '直排、非受控',
  'Without value the browser keeps the choice; defaultValue sets the first one.':
    '沒有 value 時由瀏覽器保存選擇；defaultValue 設定第一個選擇。',
  'RadioGroup props': 'RadioGroup 屬性',
  'The choices.': '選項。',
  'Controlled choice.': '受控的選擇。',
  'Initial choice when uncontrolled.': '非受控時的初始選擇。',
  'Called with the chosen value.': '以選到的值呼叫。',
  'Group title (fieldset legend).': '群組標題（fieldset 的 legend）。',
  'Side by side, or one per line.': '並排，或每行一個。',
  'Passed to the inputs (disabled to the fieldset).':
    '傳給各個 input（disabled 傳給 fieldset）。',
  'Pick a number, or a range, by dragging. Native range inputs: the browser handles dragging and the keyboard (arrows, Page Up/Down, Home/End). While dragging, the fill and the value text are updated in the DOM with a transform: an uncontrolled slider re-renders nothing.':
    '拖曳選取一個數字或範圍。原生的 range input：瀏覽器處理拖曳與鍵盤（方向鍵、Page Up/Down、Home/End）。拖曳時，填充與數值文字以 transform 直接在 DOM 更新：非受控的滑桿完全不會重新渲染。',
  'Single value': '單一數值',
  Range: '範圍',
  'An array value makes two thumbs. They never cross; the one moved last stays on top.':
    '陣列值會產生兩個圓鈕。它們不會交錯；最後移動的那個會在上層。',
  'Steps and marks': '步進與刻度',
  'step snaps the thumb to fixed intervals; marks draws a tick at every step (true) or at chosen values with labels (an array). Ticks inside the selection take the fill colour: that is computed in CSS from the same variables the drag sets, so there is still no re-render.':
    'step 讓圓鈕吸附到固定間隔；marks 在每一步畫刻度（true），或在指定的值畫刻度與標籤（陣列）。選取範圍內的刻度會使用填充色：這是在 CSS 中以拖曳所設定的同一組變數計算的，所以仍然不會重新渲染。',
  'Inline label and disabled': '同行標籤與停用',
  'Slider props': 'Slider 屬性',
  'Controlled value; an array makes a range slider.':
    '受控的值；陣列會變成範圍滑桿。',
  'Called on every move, with the same shape as value.':
    '每次移動都會呼叫，形狀與 value 相同。',
  'Bounds and step.': '邊界與步進。',
  'Show the value on the right of the label.': '在標籤右側顯示數值。',
  'Ticks: true for one per step, or values (with labels) to mark.':
    '刻度：true 代表每一步一個，或指定要標示的值（可附標籤）。',
  'Format of the shown value.': '顯示數值的格式。',
  'As other fields.': '同其他欄位。',
  'Layout, as Input.': '排版，同 Input。',
  'A month calendar for one date or a range. Click the title to pick a month, and the year to pick a year. Days are native buttons in a grid with one tab stop; the arrow keys move by day and week, Page Up/Down by month (with Shift: by year), Home/End to the start and end of the week. The grid always has six weeks, and the month and year pickers fill the same box, so it never changes size. Month and weekday names follow the LocaleProvider.':
    '用於選擇單一日期或範圍的月曆。點擊標題選月份，再點年份選年份。日期是格子中的原生按鈕，只有一個 Tab 停駐點；方向鍵以日與週移動，Page Up/Down 以月移動（加 Shift 以年），Home/End 到週的開頭與結尾。格子固定六週，月份與年份選擇器也填滿同一個框，所以大小永遠不變。月份與星期名稱跟隨 LocaleProvider。',
  'Single date': '單一日期',
  'mode="range": the first click starts the range, the second ends it (in either order).':
    'mode="range"：第一次點擊開始範圍，第二次結束（順序不拘）。',
  'Limits and locale': '限制與語系',
  'min, max and isDateDisabled block days; locale changes month and weekday names.':
    'min、max 與 isDateDisabled 會封鎖日期；locale 改變月份與星期名稱。',
  'Calendar props': 'Calendar 屬性',
  'One date, or a [from, to] range.': '單一日期，或 [from, to] 範圍。',
  'Controlled value (shape follows mode).': '受控的值（形狀依 mode 而定）。',
  'Called with the new date or range.': '以新日期或範圍呼叫。',
  'Earliest and latest selectable days.': '可選的最早與最晚日期。',
  'Days that cannot be picked.': '不能選的日期。',
  'First day of the week: Sunday or Monday.': '每週的第一天：星期日或星期一。',
  'Month shown first when there is no value.': '沒有值時先顯示的月份。',
  "Names of months and weekdays; the LocaleProvider's locale by default.":
    '月份與星期名稱；預設為 LocaleProvider 的語系。',
  'Content under the grid, e.g. Today and Clear buttons.':
    '格子下方的內容，例如「今天」與「清除」按鈕。',
  "Focus the selected (or today's) day when mounted.":
    '掛載時聚焦已選（或今天）的日期。',
  'An input with a Calendar in a popover. Type a date (2026-12-17, 2026/12/17 or 20261217) and press Enter, or open the calendar with the button or ArrowDown; the title of the calendar picks the month, then the year. Escape closes it and returns focus to the field. The calendar is only mounted while it is open.':
    '在 popover 中帶 Calendar 的輸入框。輸入日期（2026-12-17、2026/12/17 或 20261217）後按 Enter，或用按鈕或向下鍵開啟月曆；月曆標題可選月份，再選年份。Escape 會關閉並把焦點還給欄位。月曆只在開啟時掛載。',
  'Typed text is checked when you press Enter or leave the field: an invalid or blocked date goes back to the last value. Today and Clear are in the calendar footer.':
    '輸入的文字會在按 Enter 或離開欄位時檢查：無效或被封鎖的日期會回到上一個值。「今天」與「清除」在月曆底部。',
  'mode="range": the first click starts the range, the second ends it and closes the calendar.':
    'mode="range"：第一次點擊開始範圍，第二次結束並關閉月曆。',
  'Inline label, rounded, custom format': '同行標籤、圓角、自訂格式',
  'format changes how a date is shown; a format other than year-month-day order can still be picked from the calendar.':
    'format 改變日期的顯示方式；即使格式不是年-月-日順序，仍可從月曆選取。',
  'DatePicker props': 'DatePicker 屬性',
  'Controlled / initial value (shape follows mode).':
    '受控／初始值（形狀依 mode 而定）。',
  'Called with the new date (or null) or range.':
    '以新日期（或 null）或範圍呼叫。',
  'Text of a date in the field.': '日期在欄位中的文字。',
  'Days that cannot be picked or typed.': '不能選或輸入的日期。',
  'As Calendar.': '同 Calendar。',
  'Clear button when there is a value.': '有值時顯示清除按鈕。',
  'As Input.': '同 Input。',
  'Open the calendar from the field.': '從欄位開啟月曆。',
  'Read the typed date.': '讀取輸入的日期。',
  'Inside the calendar, as Calendar.': '在月曆內，同 Calendar。',
  'Close the calendar; focus returns to the field.': '關閉月曆；焦點回到欄位。',
  'A native button. Pressing it scales the content with a CSS transform: no state, no re-render, no layout (see Why transform: scale below, with a live benchmark). Every other button attribute (type, title, aria-*, form…) passes through.':
    '原生按鈕。按下時以 CSS transform 縮放內容：沒有 state、不重新渲染、不排版（請見下方的「為什麼用 transform: scale」，附即時效能測試）。其他按鈕屬性（type、title、aria-*、form……）都會直接傳下去。',
  Colors: '顏色',
  'Eight colours from the theme. tint is the theme accent.':
    '主題中的八種顏色。tint 是主題的強調色。',
  Outline: '外框',
  'With an icon': '帶圖示',
  'Any node works as icon, e.g. from react-icons.':
    '任何節點都可以當圖示，例如 react-icons。',
  'Buttons joined into one control: inner corners squared, borders overlapping. Each button stays native and focusable.':
    '把按鈕合併成一個控制項：內側直角、邊框重疊。每個按鈕仍是原生且可聚焦的。',
  'A main action plus an arrow that opens a Menu of related actions.':
    '一個主要操作，加上一個開啟相關操作 Menu 的箭頭。',
  'Button props': 'Button 屬性',
  'Button text (children work too).': '按鈕文字（也可以用 children）。',
  'Colour from the theme.': '主題中的顏色。',
  'Transparent background, coloured border and text.':
    '透明背景，彩色的邊框與文字。',
  'Shown before the label.': '顯示在標籤前面。',
  'Native button type; button by default so it never submits a form by accident.':
    '原生按鈕 type；預設為 button，所以不會意外送出表單。',
  'Disables the button.': '停用按鈕。',
  'Click handler.': '點擊處理函式。',
  'Any other native button attribute.': '其他任何原生按鈕屬性。',
  'ButtonGroup props': 'ButtonGroup 屬性',
  'Buttons (or a Menu whose trigger is a Button).':
    '按鈕（或觸發元素是 Button 的 Menu）。',
  'Accessible name of the group.': '群組的無障礙名稱。',
  'SplitButton props': 'SplitButton 屬性',
  'The main action.': '主要操作。',
  'Main action handler.': '主要操作的處理函式。',
  'Actions in the menu (see Menu).': '選單中的操作（請見 Menu）。',
  'Called with the chosen menu item key.': '以選到的選單項目 key 呼叫。',
  'Applied to both parts.': '套用到兩個部分。',
  'Accessible name of the arrow button.': '箭頭按鈕的無障礙名稱。',
  Layout: '版面配置',
  'Container pads the page, Segment is a flat card, Title and Hr head a section, and Row lines fields and buttons up on one line.':
    'Container 為頁面加上內距，Segment 是扁平的卡片，Title 與 Hr 作為區段標題，Row 把欄位與按鈕排成一行。',
  'Segment with a title': '帶標題的 Segment',
  'A card with a hairline border and no shadow. Hr runs from edge to edge.':
    '有細邊框、沒有陰影的卡片。Hr 從一邊延伸到另一邊。',
  'Children sit on one line, bottom-aligned, with an even gap. sm/md/lg on fields give their share of the row (out of 12).':
    '子元素排在同一行、底部對齊、間距一致。欄位上的 sm/md/lg 決定它在這一行佔的份數（共 12）。',
  'Page padding that follows the size setting.': '跟隨尺寸設定的頁面內距。',
  'Segment / Container props': 'Segment / Container 屬性',
  'Content.': '內容。',
  'Title props': 'Title 屬性',
  'Heading text.': '標題文字。',
  'Hr props': 'Hr 屬性',
  'Row props': 'Row 屬性',
  'Fields and buttons on one line.': '排成一行的欄位與按鈕。',
  'A line between sections, with or without a short text in it. The text can sit on the left, in the centre or on the right.':
    '區段之間的分隔線，可以帶或不帶短文字。文字可以放在左邊、中間或右邊。',
  Plain: '純線條',
  'With text': '帶文字',
  'Divider props': 'Divider 屬性',
  'Text in the line; without it the divider is a plain <hr>.':
    '線中的文字；沒有文字時就是單純的 <hr>。',
  'Where the text sits.': '文字的位置。',
  'Dashed line.': '虛線。',
  'Themes & sizes': '主題與尺寸',
  'Several built-in themes, or a look that is 100% your own: every colour, the corner radius and the sizes are CSS custom properties. Each theme has a light and a dark half, and theme (colour family) and scheme (light, dark or auto) are separate attributes. Switch either with one attribute; nothing re-renders. All three attributes also work on any element to style one region.':
    '多種內建主題，或 100% 自訂的外觀：所有顏色、圓角與尺寸都是 CSS 自訂屬性。每個主題都有亮色與暗色兩半，theme（色系）與 scheme（亮色、暗色或自動）是各自獨立的屬性。只要改一個屬性就能切換，什麼都不會重新渲染。這三個屬性也能用在任何元素上，只改變某一個區域的樣式。',
  Themes: '主題',
  'Each theme has a light and a dark half: a neutral base and one accent each. Every colour variable is written as light-dark(light, dark), so the browser picks the half from the color-scheme that data-scheme sets. Add a theme in $themes (colors.scss).':
    '每個主題都有亮色與暗色兩半：一個中性底色加一個強調色。每個顏色變數都寫成 light-dark(亮色, 暗色)，瀏覽器會依 data-scheme 設定的 color-scheme 選擇其中一半。在 $themes（colors.scss）中新增主題。',
  'Custom theme': '自訂主題',
  'Set the base variables yourself, on the element that carries data-theme. Hover fills, selected options, cell selection, focus rings and button colours are derived from them with var() and color-mix(), so they follow without being listed. Write each colour as light-dark(light, dark) and both schemes work. Pick colours and a radius below and copy the CSS.':
    '在帶有 data-theme 的元素上自行設定基礎變數。hover 底色、已選選項、儲存格選取、焦點外框與按鈕顏色都以 var() 與 color-mix() 從它們推導，所以不必一一列出也會跟著變。每個顏色寫成 light-dark(亮色, 暗色)，兩種配色就都能用。在下方挑選顏色與圓角，然後複製 CSS。',
  Sizes: '尺寸',
  'Body text grows one pixel per step; padding, titles and grid text are derived from it, so the steps stay even.':
    '內文字級每一級增加 1 像素；內距、標題與表格文字都從它推導，所以各級之間保持均勻。',
  Attributes: '屬性',
  Attribute: '屬性',
  'Colour family of the element and everything inside it.':
    '元素及其內部所有內容的色系。',
  'Light or dark half of the theme; auto follows the operating system (prefers-color-scheme).':
    '主題的亮色或暗色一半；auto 跟隨作業系統（prefers-color-scheme）。',
  'Size of the element and everything inside it.':
    '元素及其內部所有內容的尺寸。',
  'Theme variables': '主題變數',
  Variable: '變數',
  'Accent colour: primary buttons, focus, selection.':
    '強調色：主要按鈕、焦點、選取。',
  'Page background.': '頁面背景。',
  'Surfaces: cards, inputs, cells, dialogs.':
    '表面：卡片、輸入框、儲存格、對話框。',
  'Muted surfaces: tab bar, hover fills.': '柔和的表面：分頁列、hover 底色。',
  'Hairline borders.': '細邊框。',
  'Stronger borders (hover, grid headers).': '較深的邊框（hover、表格表頭）。',
  'Body text.': '內文文字。',
  'Secondary text.': '次要文字。',
  'Status colours: red, orange, yellow, green, blue, purple, pink.':
    '狀態色：紅、橙、黃、綠、藍、紫、粉紅。',
  'Elevation for floating layers only.': '只用於浮動圖層的陰影。',
  'Text and icons on accent fills.': '強調色底上的文字與圖示。',
  'Corner radius of buttons / of inputs and dropdowns (default 6px).':
    '按鈕／輸入框與下拉選單的圓角（預設 6px）。',
  'Size variables': '尺寸變數',
  'Body text (11–20px).': '內文字級（11–20px）。',
  '1.2 × font size.': '1.2 × 字級。',
  'Font size − 2px, for dense data.': '字級 − 2px，用於密集資料。',
  '0.5 × font size.': '0.5 × 字級。',
  '0.45 × / 0.9 × font size.': '0.45 × / 0.9 × 字級。',
  'Card padding: 1 × font size.': '卡片內距：1 × 字級。',
  'Tabs, segmented controls, app navbars and sidebars from one component. Tabs are native buttons in a tablist: the arrow keys move and select (Left/Right, or Up/Down when vertical), Home/End jump to the ends, and only the active tab is in the Tab order. The active tab is drawn by CSS from aria-selected: no indicator slides, nothing animates, and a hidden bold copy of each label keeps the width the same when the selection moves.':
    '分頁、分段控制、應用程式導覽列與側邊欄，全由同一個元件提供。分頁是 tablist 中的原生按鈕：方向鍵移動並選取（左／右，垂直時為上／下），Home/End 跳到兩端，只有作用中的分頁在 Tab 順序中。作用中的分頁由 CSS 依 aria-selected 繪製：沒有滑動的指示器、沒有動畫，每個標籤還有一份隱藏的粗體副本，讓選取移動時寬度保持不變。',
  Variants: '樣式變化',
  'line (underline), pills (filled), segmented (one control, like a switch with several choices) and card (folder tabs joined to the content). Without activeTab a TabBar keeps its own selection; defaultActiveTab sets the first one.':
    'line（底線）、pills（實心）、segmented（一個控制項，像有多個選項的開關）與 card（與內容相連的資料夾分頁）。沒有 activeTab 時 TabBar 自己保存選取；defaultActiveTab 設定第一個選取。',
  'Rounded navbar': '圓角導覽列',
  'variant="navbar": a floating rounded bar for app navigation, with icons and badges. stacked puts the icons above the labels and fullWidth shares the width, for a bottom bar on phones.':
    'variant="navbar"：用於應用程式導覽的浮動圓角列，可放圖示與徽章。stacked 把圖示放在標籤上方，fullWidth 平分寬度，適合手機的底部導覽列。',
  'Sidebar and vertical': '側邊欄與垂直',
  'variant="sidebar" is a vertical list for a side column, with icons and counts. Any variant can be vertical with orientation="vertical".':
    'variant="sidebar" 是用於側欄的垂直清單，可放圖示與數量。任何樣式都能以 orientation="vertical" 變成垂直。',
  'TabBar props': 'TabBar 屬性',
  'The tabs.': '分頁。',
  'Key of the active tab (controlled).': '作用中分頁的 key（受控）。',
  'First active tab when uncontrolled; the first enabled tab by default.':
    '非受控時第一個作用中的分頁；預設為第一個可用的分頁。',
  'Called when a tab is chosen (click or arrow keys).':
    '選擇分頁時呼叫（點擊或方向鍵）。',
  'Look of the bar.': '分頁列的外觀。',
  'Direction; also which arrow keys move.': '方向；也決定哪些方向鍵用來移動。',
  'Tabs share the full width.': '分頁平分整個寬度。',
  'Icons above labels.': '圖示在標籤上方。',
  'Name of the tablist.': 'tablist 的名稱。',
  'Unique key.': '唯一的 key。',
  'Tab content (a string also reserves its bold width).':
    '分頁內容（字串也會預留它的粗體寬度）。',
  'Before the label.': '在標籤前面。',
  'A count or short text after the label.': '標籤後的數量或短文字。',
  'Cannot be chosen.': '不能選取。',
  'Collapsible panels on native <details>. The browser opens and closes them, so toggling never re-renders; single-open mode uses the native name grouping.':
    '以原生 <details> 製作的可折疊面板。由瀏覽器負責開合，所以切換時從不重新渲染；單一展開模式使用原生的 name 分組。',
  'One open at a time': '一次只開一個',
  'Opening a panel closes the others (the default).':
    '打開一個面板會關閉其他面板（預設）。',
  'Multiple open, with a disabled panel': '可同時展開多個，含停用的面板',
  'Accordion props': 'Accordion 屬性',
  'The panels.': '面板。',
  'Allow several panels open at once.': '允許同時打開多個面板。',
  'Panels open on first render.': '首次渲染時打開的面板。',
  'Called whenever a panel opens or closes.': '每次面板開啟或關閉時呼叫。',
  'Panel header.': '面板標題。',
  'Panel body.': '面板內容。',
  'Cannot be opened.': '不能打開。',
  'A dropdown menu of actions opened from a button. It is a native popover: the browser puts it in the top layer (never clipped by overflow), and closes it on Escape or a click outside. Arrow keys, Home and End move between items.':
    '從按鈕開啟的操作下拉選單。它是原生 popover：瀏覽器把它放進頂層（不會被 overflow 裁切），並在按 Escape 或點擊外面時關閉。方向鍵、Home 與 End 在項目之間移動。',
  'icon and extra (e.g. a shortcut) are optional; danger marks destructive actions.':
    'icon 與 extra（例如快捷鍵）都是選用的；danger 標示破壞性的操作。',
  'Groups and placement': '分組與位置',
  'Group headings split long menus. placement picks the side; the menu flips when it does not fit.':
    '分組標題把長選單分段。placement 選擇方向；放不下時選單會翻到另一側。',
  'Menu props': 'Menu 屬性',
  'The element that opens the menu, usually a Button. It gets popoverTarget and the aria attributes.':
    '開啟選單的元素，通常是 Button。它會得到 popoverTarget 與 aria 屬性。',
  'Items, dividers and group headings.': '項目、分隔線與分組標題。',
  "Called with the chosen item's key, after its onClick.":
    '在項目的 onClick 之後，以選到的項目 key 呼叫。',
  'Preferred side and alignment; flips when it does not fit.':
    '偏好的方向與對齊；放不下時會翻轉。',
  'Extra class on the menu.': '選單的額外 class。',
  'Unique key, passed to onSelect.': '唯一的 key，會傳給 onSelect。',
  'Item text (or group heading).': '項目文字（或分組標題）。',
  'Icon on the left / text on the right, e.g. a shortcut.':
    '左側的圖示／右側的文字，例如快捷鍵。',
  'Not selectable / red, for destructive actions.':
    '不可選取／紅色，用於破壞性操作。',
  'Called when the item is chosen.': '選到這個項目時呼叫。',
  'A separator line, or a group heading.': '分隔線，或分組標題。',
  'Where the page sits in the hierarchy. A nav with an ordered list; the last item is the current page (aria-current). Separators are decoration, hidden from screen readers.':
    '頁面在階層中的位置。nav 中的有序清單；最後一項是目前頁面（aria-current）。分隔符號只是裝飾，對螢幕閱讀器隱藏。',
  Separators: '分隔符號',
  'Collapsed and back link': '折疊與返回連結',
  'maxItems keeps the first item and the last ones, with an ellipsis between. variant="back" shows only a link to the parent, for narrow screens and detail pages.':
    'maxItems 保留第一項與最後幾項，中間以省略號表示。variant="back" 只顯示一個回到上層的連結，適合窄螢幕與詳細頁面。',
  'Breadcrumbs props': 'Breadcrumbs 屬性',
  'From the root to the current page.': '從根到目前頁面。',
  'Built-in separator, or any node.': '內建的分隔符號，或任何節點。',
  'Every level, or only a "‹ parent" link.':
    '顯示每一層，或只顯示「‹ 上一層」連結。',
  'Collapse the middle levels into an ellipsis above this count.':
    '超過這個數量時，把中間的層級折疊成省略號。',
  'Moves between pages of a list. Native buttons in a nav; the current page is marked with aria-current. The number of buttons stays the same as the page moves, so the control never changes width.':
    '在清單的各頁之間移動。nav 中的原生按鈕；目前頁面以 aria-current 標示。換頁時按鈕數量不變，所以控制項的寬度永遠不變。',
  'siblingCount and boundaryCount set how many pages show around the current one and at the ends; simple shows only "page / count".':
    'siblingCount 與 boundaryCount 設定目前頁面周圍與兩端各顯示幾頁；simple 只顯示「頁數 / 總數」。',
  'Pagination props': 'Pagination 屬性',
  'Controlled current page, from 1.': '受控的目前頁面，從 1 開始。',
  'Initial page when uncontrolled.': '非受控時的初始頁面。',
  'Number of pages (or give total and pageSize).':
    '頁數（或改給 total 與 pageSize）。',
  'Item count and page size, to compute pageCount.':
    '項目數與每頁數量，用來計算 pageCount。',
  'Called with the new page.': '以新頁面呼叫。',
  'Pages beside the current one / at each end.':
    '目前頁面旁邊／兩端各顯示的頁數。',
  'Page buttons, or only "page / count".':
    '頁碼按鈕，或只顯示「頁數 / 總數」。',
  Overview: '總覽',
  'Edit colours for': '編輯配色',
  Light: '亮色',
  Dark: '暗色',
  Accent: '強調色',
  'Text on accent': '強調色上的文字',
  Page: '頁面',
  Surface: '表面',
  'Muted surface': '柔和表面',
  Border: '邊框',
  Text: '文字',
  'Secondary text': '次要文字',
  'Corner radius': '圓角',
  Reset: '重設',
  Preview: '預覽',
  'Secondary text reads like this.': '次要文字看起來像這樣。',
  light: '亮色',
  dark: '暗色',
  'Grey, black and white · grey buttons': '灰、黑與白 · 灰色按鈕',
  'Neutral zinc · indigo': '中性鋅灰 · 靛藍',
  'Slate · sky blue': '石板灰 · 天空藍',
  'Warm stone · emerald': '暖石灰 · 翡翠綠',
  'Warm stone · orange': '暖石灰 · 橙',
  'Neutral zinc · rose': '中性鋅灰 · 玫瑰',
  'Neutral zinc · crimson': '中性鋅灰 · 緋紅',
  'Neutral zinc · violet': '中性鋅灰 · 紫羅蘭',
  'Slate · cyan': '石板灰 · 青',
  'Under the hood': '底層原理',
  'Scroll the demo: the counters show what is in the DOM at this moment. The number of rendered rows stays the same wherever you scroll; only which rows they are changes.':
    '捲動範例看看：計數器顯示此刻 DOM 中有什麼。不論捲到哪裡，渲染的列數都一樣；改變的只是是哪幾列。',
  'First row in view': '畫面中的第一列',
  'Rows in the DOM': 'DOM 中的列',
  'Cells in the DOM': 'DOM 中的儲存格',
  'DOM nodes (whole component)': 'DOM 節點（整個元件）',
  'Cells not rendered': '未渲染的儲存格',
  'Last count took': '上次計數耗時',
  'Built on': '基礎',
  Virtualized: '虛擬化',
  'Row height': '列高',
  Overscan: '預先渲染（overscan）',
  Width: '寬度',
  'Resize cost': '調整寬度的成本',
  'Column widths': '欄寬',
  Filtering: '篩選',
  Clipboard: '剪貼簿',
  Hover: 'Hover',
  'Visible rows': '可見列數',
  Focus: '焦點',
  'Rows (all columns render)': '列（所有欄位都會渲染）',
  '10 rows (library default)': '10 列（函式庫預設）',
  'AutoSizer, from the parent': 'AutoSizer，取自父層',
  'Widths only; rows keep their DOM': '只改寬度，列保留原本的 DOM',
  'Column widths are stored as shares of the table width (they add up to 1), so the table can be any width and a resize is one state change.':
    '欄寬以佔表格寬度的比例保存（總和為 1），所以表格可以是任意寬度，調整寬度只是一次 state 變更。',
  'A drag is measured from where it started, not from the last move, so clamping at the minimum width never makes the bar drift from the mouse.':
    '拖曳是從起點量測，而不是從上一次移動，所以即使卡在最小寬度，拉桿也不會偏離滑鼠。',
  'Rows that leave the window are unmounted; nothing about a row should live only in its DOM.':
    '離開視窗的列會被卸載；列的任何狀態都不應該只存在它的 DOM 裡。',
  'Rows and columns': '列與欄',
  'Canvas, 500-row sample': 'Canvas，500 列樣本',
  'useDeferredValue: typing stays fast': 'useDeferredValue：打字保持流暢',
  'TSV, Excel and Google Sheets': 'TSV、Excel 與 Google 試算表',
  'The header, the row numbers and the body are three grids. ScrollSync passes one scroll position to all three, so they move together without listening to each other.':
    '表頭、列號與內容是三個 grid。ScrollSync 把同一個捲動位置傳給三者，所以它們一起移動，彼此不需要互相監聽。',
  'Selection is a pair of cell positions (anchor and focus), not a set of DOM nodes, so a range can cover 100,000 rows that are never rendered; copy builds the text from the data.':
    '選取是一對儲存格位置（anchor 與 focus），而不是一組 DOM 節點，所以範圍可以涵蓋從未渲染的 100,000 列；複製時從資料組出文字。',
  'A paste larger than one cell repeats to fill the selection when it fits a whole number of times, like Excel; anything past the last row or column is dropped.':
    '和 Excel 一樣，大於一格的貼上內容若能整數倍填滿選取範圍，就會重複填滿；超出最後一列或最後一欄的部分會被捨棄。',
  'Column widths come from canvas measureText on at most 500 rows spread through the data: the cost does not grow with the data.':
    '欄寬是對分散在資料中的最多 500 列使用 canvas measureText 量測：成本不會隨資料量增加。',
  '10 rows, 2 columns per edge': '每個邊緣 10 列、2 欄',
  'Canvas, sampled rows': 'Canvas，抽樣列',
  'One generated CSS rule': '一條產生出來的 CSS 規則',
  'MultiGrid is four grids: the pinned corner, the pinned header row, the pinned columns and the body. Only the body scrolls both ways; the others follow it on one axis.':
    'MultiGrid 是四個 grid：固定的角落、固定的表頭列、固定欄與內容。只有內容能雙向捲動，其他的只在一個軸向跟隨。',
  'Sorting and filtering produce a list of row indexes (the view); the data array itself is never copied or reordered, and the grid renders only the visible part of the view.':
    '排序與篩選產生的是一份列索引清單（view）；資料陣列本身從不複製或重排，表格只渲染 view 中看得見的部分。',
  'Row hover writes one CSS rule for the hovered row number instead of setting state, so moving the mouse re-renders no cells.':
    '列的 hover 是針對滑過的列號寫入一條 CSS 規則，而不是設定 state，所以移動滑鼠不會重新渲染任何儲存格。',
  'Cells carry data-row; clicks and double-clicks are handled once on the container (event delegation), so no cell has handlers of its own.':
    '儲存格帶有 data-row；點擊與雙擊統一在容器上處理（事件委派），所以沒有任何儲存格有自己的處理函式。',
  'onLoadMore fires when the last rendered row comes within loadMoreThreshold rows of the end; the loader row is part of the grid, so the scrollbar already has room for it.':
    '當最後渲染的列距離尾端不到 loadMoreThreshold 列時觸發 onLoadMore；載入列是表格的一部分，所以捲軸早已為它預留空間。',
  'Options (and group titles)': '選項（與分組標題）',
  'Measured once from data-size': '依 data-size 量測一次',
  'Stays in the input': '留在輸入框',
  'On the options array': '在選項陣列上',
  'The row height is read once from the CSS variables when the menu opens (font size × line height + padding), so every data-size gets rows that fit, and nothing is measured while scrolling.':
    '選單打開時從 CSS 變數讀取一次列高（字級 × 行高 + 內距），所以每種 data-size 都有剛好的列高，捲動時不會量測任何東西。',
  'Focus never leaves the input (ARIA combobox): aria-activedescendant points at the highlighted option, and the list scrolls to it by index, not by focusing a DOM node.':
    '焦點從不離開輸入框（ARIA combobox）：aria-activedescendant 指向醒目的選項，清單依索引捲到它，而不是讓某個 DOM 節點取得焦點。',
  'Group titles are rows of the same list, with the same height, so grouping costs nothing extra; the arrow keys move over options only.':
    '分組標題是同一份清單中、同樣高度的列，所以分組沒有額外成本；方向鍵只在選項之間移動。',
  'Hover is CSS only; the highlighted option is the one piece of state, so moving with the keys re-renders just the visible rows.':
    'hover 只用 CSS；醒目的選項是唯一的 state，所以用鍵盤移動時只會重新渲染看得見的列。',
  Density: '密度',
  'Density is the room around the text, separate from its size. compact is the default, because data-heavy screens want as much on screen as possible; comfortable and spacious add room, dense and tight take it away, down to 1px of padding in tight. Padding, gaps and the row height of Grid, Excel and Table all follow; virtualized rows are measured again when the attribute changes.':
    '密度是文字周圍的空間，和字級各自獨立。預設是 compact（緊湊），因為資料密集的畫面希望一次看到越多越好；comfortable 與 spacious 增加空間，dense 與 tight 則再縮小，tight 的內距只剩 1px。內距、間距以及 Grid、Excel、Table 的列高都會跟著改變；屬性改變時，虛擬化的列高會重新量測。',
  'Room around the text for the element and everything inside it: padding, gaps, row heights.':
    '元素及其內部所有內容的文字周圍空間：內距、間距、列高。',
  '0.5 × font size × density.': '0.5 × 字級 × 密度。',
  '0.45 × / 0.9 × font size × density.': '0.45 × / 0.9 × 字級 × 密度。',
  'Card padding: 1 × font size × density.': '卡片內距：1 × 字級 × 密度。',
  'Spacing factor: spacious 1.3, comfortable 1, compact 0.75, dense 0.4, tight 0.':
    '間距係數：spacious 1.3、comfortable 1、compact 0.75、dense 0.4、tight 0。',
  'Spacing steps: the number is the length at comfortable, scaled by the density and never below 1px.':
    '間距級數：數字是 comfortable 時的長度，依密度縮放，最小 1px。',
  'Row height of Grid, Excel and Table: one line of grid text plus padding (26px at md compact).':
    'Grid、Excel 與 Table 的列高：一行表格文字加上內距（md compact 時為 26px）。',
  'Several built-in themes, or a look that is 100% your own: every colour, the corner radius, the sizes and the density are CSS custom properties. Each theme has a light and a dark half, and theme (colour family) and scheme (light, dark or auto) are separate attributes. Switch any of them with one attribute; nothing re-renders. All four attributes also work on any element to style one region.':
    '多種內建主題，或 100% 自訂的外觀：所有顏色、圓角、尺寸與密度都是 CSS 自訂屬性。每個主題都有亮色與暗色兩半，theme（色系）與 scheme（亮色、暗色或自動）是各自獨立的屬性。任何一項都只要改一個屬性就能切換，什麼都不會重新渲染。這四個屬性也能用在任何元素上，只改變某一個區域的樣式。',
  'Themes, sizes & density': '主題、尺寸與密度',
  'Everything on: a full frame (bordered="all"), stripes, a filter under each header, row selection and draggable headers. Drag a header onto another to move the column; drag the edge between two headers to resize.':
    '全部功能一次開啟：完整框線（bordered="all"）、斑馬紋、每個表頭下方的篩選欄、列選取，以及可拖曳的表頭。把表頭拖到另一個表頭上即可移動該欄；拖曳兩個表頭之間的邊緣即可調整寬度。',
  'One header per look: headerStyleList sets, per column, the header text (title), background, color, fontWeight, fontStyle, fontSize, textDecoration and align. rowHeight and headerHeight override the density row height.':
    '每個表頭各示範一種樣式：headerStyleList 可逐欄設定表頭文字（title）、背景、文字顏色、粗細（fontWeight）、斜體（fontStyle）、字級（fontSize）、底線等裝飾（textDecoration）與對齊（align）。rowHeight 與 headerHeight 會覆寫密度決定的列高。',
  'One header per look: headerStyleList sets, per column, the header text (title), background, color, fontWeight, fontStyle, fontSize, textDecoration and a fixed width (otherwise the width fits the content).':
    '每個表頭各示範一種樣式：headerStyleList 可逐欄設定表頭文字（title）、背景、文字顏色、粗細（fontWeight）、斜體（fontStyle）、字級（fontSize）、底線等裝飾（textDecoration）與固定寬度（未設定時依內容自動調整寬度）。',
  'Milliseconds to wait after the last keystroke before filtering. Auto: 150 from 50,000 rows, 0 below. 0 filters on every keystroke.':
    '最後一次按鍵後等待多少毫秒才執行篩選。自動：50,000 筆以上為 150，以下為 0。設為 0 則每次按鍵都會篩選。',
  'Filter at most once per this many milliseconds while typing, and once more after the last keystroke. Wins over filterDebounce.':
    '輸入期間每隔這麼多毫秒最多篩選一次，最後一次按鍵後會再篩選一次。優先於 filterDebounce。',
  'Orianna Thomson holding the Shorthand, a ring of word cards':
    '歐莉安那‧湯森手持速記原典（一串單字卡）',
  'Editable, shown here with 100,000 rows':
    '可編輯，我們在這裡展示 100,000 筆資料做示範',
  'Custom emptyText': '自訂 emptyText',
  'No requests yet. Submit one from the form above.':
    '還沒有任何申請。請從上方表單送出一筆。',
  'The message covers the whole body, not one cell. Without emptyText the built-in text follows the language setting (No data, or No matching rows when a filter hides everything); loading shows the loading text in its place.':
    '訊息會覆蓋整個內容區，而不是只顯示在單一儲存格。未設定 emptyText 時，內建文字會跟著語系切換（沒有資料；若篩選後全部被隱藏，則顯示沒有符合的資料）；loading 時則改為顯示載入中的文字。',
  'Text or an icon inside the box, such as a currency, a unit or a search icon. Values like these are short, so the fields can be narrow: six or more fit on one line and the form stays dense yet easy to read.':
    '框內的文字或圖示，例如貨幣、單位或搜尋圖示。這類數值都很短，欄位可以做得窄：一行放得下六個以上，表單既緊湊又容易閱讀。',
  Qty: '數量',
  'Unit price': '單價',
  Weight: '重量',
  'Temp.': '溫度',
  'Lead time': '交期',
  Yield: '良率',
  Lot: '批號',
  pcs: '個',
  days: '天',
};

export const ja: Record<string, string> = {
  'Rows: built on react-virtualized Table, so only the rows in view are in the DOM. Fixed rowHeight; the width comes from the parent (AutoSizer), the height from the height prop.':
    '行：react-virtualized の Table を使い、画面内の行だけが DOM にあります。rowHeight は固定、幅は親（AutoSizer）から、高さは height プロパティから決まります。',
  'A light virtualized table for reading data. Columns share the width evenly; drag the line between two headers to resize (it turns into an accent bar under the pointer). Width moves between neighbours, and keeps going into the next column once one reaches its minimum.':
    'データを読むための軽い仮想化テーブルです。列は幅を均等に分け、2 つのヘッダーの間の線をドラッグすると幅を変えられます。幅は隣の列との間で移り、一方が最小幅に達すると次の列へ続けて移ります。',
  '100,000 rows': '100,000 行',
  'reorderable: drag a header onto another to move the column; a line shows where it will land. Drag the edge between two headers to resize.':
    'reorderable：ヘッダーを別のヘッダーにドラッグすると列が移動し、線が移動先を示します。2 つのヘッダーの境界をドラッグすると幅を変えられます。',
  'Header styles and row height': 'ヘッダーのスタイルと行の高さ',
  'headerStyleList sets, per column, the header text (title), background, color, fontWeight and fontStyle. rowHeight and headerHeight make the table denser or roomier.':
    'headerStyleList で列ごとにヘッダーの文字（title）、背景、color、fontWeight、fontStyle を設定します。rowHeight と headerHeight でテーブルを詰めたり広げたりできます。',
  'Alignment, borders and stripes': '配置、罫線、ストライプ',
  "Header text is always centred vertically, whatever the header height. align sets left, center or right for headers and cells; a column's own align in headerStyleList wins (here Request is always left and Priority right). bordered draws no lines, rows, columns or all.":
    'ヘッダーの高さにかかわらず、ヘッダーの文字は常に上下中央に揃います。align はヘッダーとセルを左・中央・右に揃え、headerStyleList の列ごとの align が優先されます（ここでは Request は常に左、Priority は右）。bordered は罫線なし、行、列、すべてから選べます。',
  'Filter and row selection': 'フィルターと行の選択',
  'filterable puts an input under each header; rows that contain the text stay, and typing stays responsive because the filtering is deferred. selectable adds a checkbox column with select-all (over the filtered rows) and Shift+click ranges. Selection is kept as indexes into data, so it survives filtering.':
    'filterable は各ヘッダーの下に入力欄を置き、その文字を含む行だけが残ります。フィルターは遅延して実行されるので入力は軽快なままです。selectable はチェックボックス列を追加し、全選択（フィルター後の行が対象）と Shift+クリックでの範囲選択ができます。選択は data のインデックスとして保持されるため、フィルターしても失われません。',
  'Table props': 'Table のプロパティ',
  'Row fields shown as columns, in order.':
    '列として表示する行のフィールド（この順に表示）。',
  'Rows.': '行データ。',
  'Height in px.': '高さ（px）。',
  'Per column: header text and look, and an align that overrides the table align.':
    '列ごとの設定：ヘッダーの文字と見た目、テーブルの align より優先される align。',
  'Row and header heights in px. Header text is centred vertically.':
    '行とヘッダーの高さ（px）。ヘッダーの文字は上下中央に揃います。',
  'Horizontal alignment of headers and cells.':
    'ヘッダーとセルの水平方向の配置。',
  'Lines between rows, between columns, or both plus a frame.':
    '行の間の線、列の間の線、または両方と外枠。',
  'Shade every other row.': '1 行おきに背景色を付けます。',
  'A filter input under each header (case-insensitive contains).':
    '各ヘッダーの下のフィルター入力欄（大文字小文字を区別しない部分一致）。',
  'A checkbox column with select-all; Shift+click selects a range.':
    '全選択付きのチェックボックス列。Shift+クリックで範囲を選択します。',
  'Selected rows as indexes into data (controlled). Leave it out and the table keeps its own.':
    '選択された行（data のインデックス、制御）。省略するとテーブルが自分で保持します。',
  'Called with the new selection.': '新しい選択を引数に呼ばれます。',
  'Drag a header onto another to move the column (native drag and drop; renders once, on drop).':
    'ヘッダーを別のヘッダーにドラッグして列を移動します（ネイティブのドラッグ＆ドロップ、描画はドロップ時の 1 回だけ）。',
  'Called with the new column order.': '新しい列の順序を引数に呼ばれます。',
  'Rows and columns: three react-virtualized Grids (header, row numbers, body) kept in step by ScrollSync. Column widths are measured on a canvas from a 500-row sample. Selection, copy and paste work on the data, so they reach cells that are not rendered.':
    '行と列：3 つの react-virtualized Grid（ヘッダー、行番号、本体）を ScrollSync で同期させています。列幅は 500 行のサンプルから canvas で測ります。選択、コピー、貼り付けはデータに対して行うため、描画されていないセルにも届きます。',
  'An editable, virtualized sheet. Select ranges with the mouse or Shift + arrows, edit in place, filter by column, copy, cut and paste blocks to and from Microsoft Excel or Google Sheets, and use the right-click menu for clipboard and row actions.':
    '編集できる仮想化シートです。マウスや Shift + 矢印キーで範囲を選び、その場で編集し、列ごとにフィルターし、Microsoft Excel や Google スプレッドシートとの間でブロックをコピー・切り取り・貼り付けできます。右クリックメニューにはクリップボードと行の操作があります。',
  'Editable, 100,000 rows': '編集可能、100,000 行',
  'Double-click or type to edit. Ctrl+C / Ctrl+X / Ctrl+V work with real spreadsheets; drag to select a range, Shift-click to extend it. toolbar adds Undo and Redo (also Ctrl+Z / Ctrl+Y) with up to historyLimit steps; reorderable lets you drag headers to move columns, and edits follow the moved column.':
    'ダブルクリックまたは入力で編集します。Ctrl+C / Ctrl+X / Ctrl+V は本物のスプレッドシートと相互に使えます。ドラッグで範囲を選び、Shift+クリックで広げます。toolbar は元に戻す・やり直し（Ctrl+Z / Ctrl+Y も可）を最大 historyLimit 回まで追加し、reorderable ではヘッダーをドラッグして列を移動でき、編集は移動した列に追従します。',
  'Right-click menu': '右クリックメニュー',
  'Copy, Cut and Paste (with their shortcuts), Insert row above / below, Clear cells and Delete rows. The actions apply to the whole selection. The menu opens with a right-click or, from the keyboard, Shift+F10 or the context-menu key; arrows move, Enter runs, Escape closes. In a read-only sheet only Copy is enabled.':
    'コピー、切り取り、貼り付け（ショートカット付き）、上／下に行を挿入、セルをクリア、行を削除。操作は選択範囲全体に適用されます。メニューは右クリック、またはキーボードの Shift+F10 やコンテキストメニューキーで開き、矢印で移動、Enter で実行、Escape で閉じます。読み取り専用のシートではコピーだけが使えます。',
  'Header styles': 'ヘッダーのスタイル',
  'headerStyleList sets, per column, the header text (title), background, color, fontWeight, fontStyle and a fixed width (otherwise the width fits the content).':
    'headerStyleList で列ごとにヘッダーの文字（title）、背景、color、fontWeight、fontStyle、固定幅を設定します（指定しなければ内容に合わせた幅になります）。',
  'Read-only, no filters': '読み取り専用、フィルターなし',
  'Without onChangeValue the sheet can be selected and copied, but not edited. filterable={false} hides the filter row.':
    'onChangeValue がなければ、シートは選択とコピーはできますが編集はできません。filterable={false} でフィルター行を隠します。',
  'Excel props': 'Excel のプロパティ',
  'Row fields shown as columns.': '列として表示する行のフィールド。',
  'Receives the whole data set after every edit. Without it the sheet is read-only.':
    '編集のたびにデータ全体を受け取ります。省略するとシートは読み取り専用です。',
  'Show a filter input under each header.':
    '各ヘッダーの下にフィルター入力欄を表示します。',
  'Body height in px.': '本体の高さ（px）。',
  'Per column: header text, fixed width, header look.':
    '列ごとの設定：ヘッダーの文字、固定幅、ヘッダーの見た目。',
  "Drag a header's right edge to resize the column (at most one update per frame, min 40px). Double-click the edge to fit the text again.":
    'ヘッダーの右端をドラッグして列幅を変えます（更新は 1 フレームに 1 回まで、最小 40px）。端をダブルクリックすると文字に合わせた幅に戻ります。',
  'Called while a column is dragged, with its new width.':
    '列をドラッグしている間、新しい幅を引数に呼ばれます。',
  'A row above the sheet with Undo and Redo buttons and the history count.':
    'シートの上に、元に戻す・やり直しボタンと履歴の件数を表示する行。',
  'More controls at the end of the toolbar.':
    'ツールバーの末尾に置く追加のコントロール。',
  'How many edits Undo can step back through (N). Snapshots share unchanged rows, so each costs one array of references. Ctrl+Z / Ctrl+Y (Ctrl+Shift+Z) work with or without the toolbar; 0 turns history off.':
    '元に戻すで遡れる編集の回数（N）。スナップショットは変更のない行を共有するので、1 つあたり参照の配列 1 つ分です。Ctrl+Z / Ctrl+Y（Ctrl+Shift+Z）はツールバーの有無にかかわらず使え、0 で履歴を無効にします。',
  'Drag a header onto another to move the column.':
    'ヘッダーを別のヘッダーにドラッグして列を移動します。',
  Keyboard: 'キーボード',
  Keys: 'キー',
  'Move the active cell (Ctrl+Home / Ctrl+End: first / last cell).':
    'アクティブセルを移動します（Ctrl+Home / Ctrl+End：最初／最後のセル）。',
  'Extend the selection.': '選択範囲を広げます。',
  'Select all cells.': 'すべてのセルを選択します。',
  'Edit the active cell; Escape cancels, Enter commits.':
    'アクティブセルを編集します。Escape で取り消し、Enter で確定。',
  'Clear the selected cells.': '選択したセルをクリアします。',
  'Copy, cut and paste tab-separated blocks (Excel, Google Sheets).':
    'タブ区切りのブロックをコピー・切り取り・貼り付けします（Excel、Google スプレッドシート）。',
  'Open the right-click menu at the active cell; arrows, Enter, Escape inside it.':
    'アクティブセルの位置で右クリックメニューを開きます。中では矢印、Enter、Escape が使えます。',
  'Rows and columns: built on react-virtualized MultiGrid, with overscanRowCount (10) rows and 2 columns rendered past each edge. Sort and filter run on the data; only the visible part of the result is rendered. Scroll with the GridHandle (scrollToRow), not the DOM.':
    '行と列：react-virtualized の MultiGrid を使い、各端の外側に overscanRowCount（10）行と 2 列を余分に描画します。並べ替えとフィルターはデータに対して実行し、結果のうち見えている部分だけを描画します。スクロールは DOM ではなく GridHandle（scrollToRow）で行います。',
  'The full data grid: sorting, filtering, row selection, pinned columns, resizable columns, header and cell styles, keyboard navigation and infinite loading, all virtualized. Row hover is one CSS rule, never a re-render.':
    '本格的なデータグリッド：並べ替え、フィルター、行の選択、固定列、列幅の変更、ヘッダーとセルのスタイル、キーボード操作、無限読み込み。すべて仮想化されています。行のホバーは CSS ルール 1 つで、再描画は起きません。',
  Basic: '基本',
  'Strings are shorthand for { key }. Click a header to sort; widths fit the content; drag a header edge to resize.':
    '文字列は { key } の省略形です。ヘッダーをクリックで並べ替え、幅は内容に合わせ、ヘッダーの端をドラッグで幅を変えます。',
  'headerStyle on a column styles its header cell: background, color, fontWeight, fontStyle… Any CSS works, theme variables included.':
    '列の headerStyle はそのヘッダーセルに適用されます：background、color、fontWeight、fontStyle など。テーマ変数を含め、どんな CSS でも使えます。',
  'Cell styles and custom cells': 'セルのスタイルとカスタムセル',
  'cellStyle is a style object, or a function of the value and row (here a light wash by priority). getValue derives a value from the row (it is also used to sort and filter); render draws any content, here a status tag.':
    'cellStyle はスタイルオブジェクト、または値と行を受け取る関数です（ここでは優先度に応じて薄く色付け）。getValue は行から値を導き（並べ替えとフィルターにも使われます）、render は任意の内容を描きます。ここではステータスのタグです。',
  'Row selection': '行の選択',
  'selectable adds a checkbox column. Click a checkbox (Shift-click for a range), press Space on the active row, or Ctrl+A for all rows in view; the header checkbox selects everything shown. The flag lives in the data (row.select), so it survives scrolling, sorting and filtering, and code can set it too.':
    'selectable はチェックボックス列を追加します。チェックボックスをクリック（Shift+クリックで範囲）、アクティブな行で Space、または Ctrl+A で表示中の全行を選択し、ヘッダーのチェックボックスは表示中のすべてを選びます。選択状態はデータ（row.select）にあるため、スクロール、並べ替え、フィルターをしても残り、コードからも設定できます。',
  'Sorting and filtering': '並べ替えとフィルター',
  'defaultSort sets the first sort; a header click cycles ascending, descending, none. filterable adds a filter row; each column can bring its own filter (here ">= 80" on Priority) and compare (a custom order on Tech), or opt out.':
    'defaultSort は最初の並べ替えを決めます。ヘッダーのクリックで昇順、降順、なしを循環します。filterable はフィルター行を追加し、列ごとに独自の filter（ここでは Priority の「>= 80」）や compare（Tech の独自の順序）を持たせたり、無効にしたりできます。',
  'Pinned columns, row numbers, sizes': '固定列、行番号、サイズ',
  'fixedColumnCount pins columns on the left (here two, after the row numbers). width, minWidth and maxWidth set or limit a column; resizable: false locks it. rowHeight makes rows denser; striped can be turned off.':
    'fixedColumnCount は左側に列を固定します（ここでは行番号の後の 2 列）。width、minWidth、maxWidth で列幅を設定・制限し、resizable: false で固定します。rowHeight で行を詰め、striped はオフにできます。',
  'Row events and the handle': '行のイベントとハンドル',
  'onRowClick and onRowDoubleClick (Enter on the active row does the same). The ref gives scrollToRow, scrollToTop, focus, clearFilters, clearSort, getVisibleRows and getSelectedRows.':
    'onRowClick と onRowDoubleClick（アクティブな行で Enter を押しても同じ）。ref からは scrollToRow、scrollToTop、focus、clearFilters、clearSort、getVisibleRows、getSelectedRows が使えます。',
  'Empty and loading': '空の状態と読み込み中',
  'All features, 100,000 rows': 'すべての機能、100,000 行',
  'Selection, filters, a pinned column, row numbers, a footer, a cell style, draggable headers (reorderable) and infinite loading up to 50,000 rows. Double-click a row.':
    '選択、フィルター、固定列、行番号、フッター、セルのスタイル、ドラッグできるヘッダー（reorderable）、最大 50,000 行までの無限読み込み。行をダブルクリックしてみてください。',
  'Stress test: millions of rows': '負荷テスト：数百万行',
  'Nothing runs until you press a button. Generate 100,000, 1,000,000 or 3,000,000 rows, then time the first render, a sort over every row, and a scroll from the first row to the last, frame by frame. The DOM keeps the same few hundred cells whatever the row count.':
    'ボタンを押すまで何も実行しません。100,000、1,000,000、3,000,000 行を生成し、最初の描画、全行の並べ替え、最初の行から最後の行までのスクロールをフレームごとに計測します。行数にかかわらず、DOM にあるセルは同じ数百個のままです。',
  'Grid props': 'Grid のプロパティ',
  'Column definitions; a string is shorthand for { key }.':
    '列の定義。文字列は { key } の省略形です。',
  'Body height in px (headers and footer are extra).':
    '本体の高さ（px、ヘッダーとフッターは別）。',
  'Row and header heights in px.': '行とヘッダーの高さ（px）。',
  'Alternate row background.': '交互の行の背景。',
  'Filter input under each header.': '各ヘッダーの下のフィルター入力欄。',
  'Checkbox column; selection is stored in row[selectKey].':
    'チェックボックス列。選択は row[selectKey] に保存されます。',
  'Row field that holds the selection.': '選択状態を持つ行のフィールド。',
  'Whole data set with updated flags, and the selected rows.':
    'フラグを更新したデータ全体と、選択された行。',
  'Row number column.': '行番号の列。',
  'Data columns pinned on the left.': '左側に固定するデータ列。',
  'Row counts, selection count, clear buttons.': '行数、選択数、クリアボタン。',
  'Controlled / initial sort.': '制御／初期の並べ替え。',
  'Sort changed.': '並べ替えが変わったとき。',
  'Filters changed.': 'フィルターが変わったとき。',
  'Row events (double-click also on Enter).':
    '行のイベント（ダブルクリックは Enter でも）。',
  'Infinite loading: onLoadMore fires near the end while hasMore.':
    '無限読み込み：hasMore の間、末尾に近づくと onLoadMore が呼ばれます。',
  'Rows from the end that trigger onLoadMore.':
    '末尾から何行で onLoadMore を呼ぶか。',
  'Rows rendered outside the view.': '画面外に余分に描画する行数。',
  'Shown when there are no rows.': '行がないときに表示します。',
  'Drag a header onto another to move the column; widths, sorting and filters follow it.':
    'ヘッダーを別のヘッダーにドラッグして列を移動します。幅、並べ替え、フィルターも一緒に移ります。',
  'Called with the column keys in their new order.':
    '新しい順序の列キーを引数に呼ばれます。',
  'Imperative methods, below.': '命令的なメソッド（下記）。',
  Field: 'フィールド',
  'Row field.': '行のフィールド。',
  'Header.': 'ヘッダー。',
  'Fixed starting width and limits; measured from the content otherwise.':
    '初期の固定幅と制限。指定しなければ内容から測ります。',
  'Cell alignment.': 'セルの配置。',
  'Per-column features.': '列ごとの機能。',
  'Header cell style: background, color, fontWeight…':
    'ヘッダーセルのスタイル：background、color、fontWeight など。',
  'Body cell style, fixed or per cell.':
    '本体セルのスタイル（固定またはセルごと）。',
  'Value for display, sorting and filtering.':
    '表示、並べ替え、フィルターに使う値。',
  'Custom cell content.': 'カスタムのセル内容。',
  'Custom sort order.': 'カスタムの並べ替え順。',
  'Custom filter.': 'カスタムのフィルター。',
  Method: 'メソッド',
  'Scroll a row of the current view into sight.':
    '現在のビューのある行を画面内にスクロールします。',
  'Scroll to the first row.': '最初の行へスクロールします。',
  'Reset filters or sort.': 'フィルターまたは並べ替えをリセットします。',
  'Rows after filtering and sorting / selected rows.':
    'フィルターと並べ替え後の行／選択された行。',
  'Focus the grid for keyboard use.':
    'キーボード操作のためにグリッドにフォーカスします。',
  'Move the active row.': 'アクティブな行を移動します。',
  'Toggle the active row (Shift: range).':
    'アクティブな行を切り替えます（Shift：範囲）。',
  'Select all rows in view.': '表示中のすべての行を選択します。',
  'Same as double-clicking the active row.':
    'アクティブな行をダブルクリックするのと同じです。',
  'Clear the active row.': 'アクティブな行を解除します。',
  'A native modal <dialog>. The browser puts it in the top layer, makes the page behind it inert, keeps focus inside and closes it on Escape: no portal, focus trap or scroll lock in JavaScript. The body only renders while open.':
    'ネイティブのモーダル <dialog> です。ブラウザーがトップレイヤーに置き、背後のページを操作不能にし、フォーカスを内側に保ち、Escape で閉じます。ポータルもフォーカストラップも JavaScript のスクロールロックも要りません。本体は開いている間だけ描画されます。',
  Confirmation: '確認',
  'Actions go in footer. With closeOnBackdrop={false} only the buttons, the close button and Escape close it.':
    '操作ボタンは footer に置きます。closeOnBackdrop={false} にすると、ボタン、閉じるボタン、Escape でしか閉じません。',
  Form: 'フォーム',
  'The first field of the body is focused when the modal opens.':
    'モーダルを開くと本体の最初のフィールドにフォーカスします。',
  'Modal props': 'Modal のプロパティ',
  'Whether the dialog is shown.': 'ダイアログを表示するかどうか。',
  'Called on Escape, the close button and a backdrop click.':
    'Escape、閉じるボタン、背景のクリックで呼ばれます。',
  'Heading; also labels the dialog.':
    '見出し。ダイアログのラベルにもなります。',
  'Body.': '本体。',
  'Actions, right-aligned under the body.':
    '操作ボタン。本体の下に右寄せで置きます。',
  'Dialog width; never wider than the viewport.':
    'ダイアログの幅。ビューポートより広くはなりません。',
  'Close when the backdrop is clicked.': '背景をクリックしたら閉じます。',
  'Extra class names.': '追加のクラス名。',
  'Toast notifications, called from anywhere (no provider or hook). The state shows as a tinted background and an icon: info, success, warning, error and loading. Only <NoticeHost> re-renders when one appears. The stack is a popover in the top layer, so it shows above modals and stays clickable.':
    'どこからでも呼べるトースト通知です（プロバイダーもフックも不要）。状態は薄い背景色とアイコンで示します：info、success、warning、error、loading。通知が出ても再描画されるのは <NoticeHost> だけです。通知の並びはトップレイヤーのポップオーバーなので、モーダルの上に表示され、クリックもできます。',
  Types: '種類',
  Duration: '表示時間',
  'Notices close after 4 seconds; duration: 0 keeps one until it is closed.':
    '通知は 4 秒で閉じます。duration: 0 なら閉じられるまで残ります。',
  Loading: '読み込み中',
  'notice.loading stays until it is updated; notice.update turns it into success or error in place. notice.promise does both for a promise.':
    'notice.loading は更新されるまで表示されます。notice.update はその場で success や error に変えます。notice.promise は promise に対してこの両方を行います。',
  'Loading notice with a spinner; stays until updated or closed.':
    'スピナー付きの読み込み通知。更新されるか閉じられるまで残ります。',
  'Changes a notice in place; a new type restarts its timer.':
    '通知をその場で変更します。種類が変わるとタイマーがやり直しになります。',
  'Loading while the promise runs, then success or error (messages can be functions of the result).':
    'promise の実行中は読み込み中、その後は成功かエラーを表示します（メッセージは結果を受け取る関数でも可）。',
  'Shows an info notice; returns its id.':
    'info 通知を表示し、その id を返します。',
  'Success notice.': '成功の通知。',
  'Warning notice.': '警告の通知。',
  'Error notice (announced as an alert).':
    'エラーの通知（alert として読み上げ）。',
  'Closes one notice.': '通知を 1 つ閉じます。',
  'Closes all notices.': 'すべての通知を閉じます。',
  Options: 'オプション',
  Option: 'オプション',
  'Bold first line.': '太字の 1 行目。',
  'Milliseconds before it closes; 0 keeps it open.':
    '閉じるまでのミリ秒。0 なら開いたままです。',
  'A short hint next to an element. It is a native popover, so it is never clipped by a scrolling or overflow-hidden parent; showing and hiding call showPopover() / hidePopover() directly, without React state, so hovering re-renders nothing.':
    '要素の横に出る短いヒントです。ネイティブのポップオーバーなので、スクロールする親や overflow: hidden の親で切れることがありません。表示と非表示は React の state を使わず showPopover() / hidePopover() を直接呼ぶので、ホバーしても何も再描画されません。',
  Triggers: 'トリガー',
  'hover shows after a short delay (and on keyboard focus); active only while the pointer is pressed; click toggles and closes on Escape or a click outside.':
    'hover は少し遅れて表示されます（キーボードのフォーカスでも）。active はポインターを押している間だけ、click はクリックで切り替わり、Escape か外側のクリックで閉じます。',
  Placement: '位置',
  'The tooltip flips to the other side when it does not fit, and stays inside the window.':
    '収まらないときは反対側に回り、ウィンドウ内に留まります。',
  'On any element': 'どの要素にも',
  'children can be text, an icon or a field. Long content wraps at 280px.':
    'children はテキスト、アイコン、フィールドのどれでも構いません。長い内容は 280px で折り返します。',
  'Tooltip props': 'Tooltip のプロパティ',
  'What the tooltip shows.': 'ツールチップに表示する内容。',
  'The element the tooltip belongs to.': 'ツールチップが属する要素。',
  'hover: pointer over or focus inside. active: while pressed. click: toggled by clicks.':
    'hover：ポインターが上にあるか、内側にフォーカスがあるとき。active：押している間。click：クリックで切り替え。',
  'Preferred side and alignment.': '優先する方向と揃え方。',
  'Delay before showing on hover, in ms.':
    'ホバー時に表示するまでの遅延（ms）。',
  'Never show.': '表示しません。',
  'A static message in the page flow: a note, a hint or a warning that stays where it is. For messages that appear and go away, use notice. Plain markup and CSS, no state.':
    'ページの流れの中にある静的なメッセージです。その場に留まる注記、ヒント、警告に使います。現れては消えるメッセージには notice を使ってください。マークアップと CSS だけで、state はありません。',
  Tag: 'Tag',
  'A short tag on the left names what the message is about; this is how the docs mark virtualized components.':
    '左側の短いタグがメッセージの内容を示します。このドキュメントでは仮想化コンポーネントの印に使っています。',
  'info follows the theme tint; success, warning and error use the status colours.':
    'info はテーマの色に従い、success、warning、error は状態の色を使います。',
  'Title and action': 'タイトルと操作',
  'Message props': 'Message のプロパティ',
  'Colour. info follows the theme tint.': '色。info はテーマの色に従います。',
  'A small filled label on the left.': '左側の小さな塗りのラベル。',
  'An icon on the left, in the message colour.':
    '左側のアイコン（メッセージの色）。',
  'The message text.': 'メッセージの本文。',
  'Shown on the right, e.g. a link or a Button.':
    '右側に表示します（リンクや Button など）。',
  'Extra class on the box.': 'ボックスに付ける追加のクラス。',
  'A placeholder in the shape of the content that is still loading, so the page does not jump when it arrives. The highlight is a pseudo-element moved with transform: it animates on the compositor, with no layout, no paint and no React render per frame, and it stops for users who prefer reduced motion.':
    '読み込み中の内容と同じ形のプレースホルダーで、内容が届いたときにページがずれません。光る部分は transform で動かす疑似要素なので、コンポジターでアニメーションし、フレームごとのレイアウトも描画も React の描画もありません。動きを減らす設定のユーザーには止まります。',
  Shapes: '形',
  'line for text (lines adds more, the last one shorter), rect for images and blocks, circle for avatars.':
    'line はテキスト用（lines で行を増やし、最後の行は短め）、rect は画像やブロック用、circle はアバター用です。',
  'Wrap the real content: it replaces the placeholder when loading turns false, in the same place.':
    '本来の内容を包みます。loading が false になると、同じ場所でプレースホルダーと入れ替わります。',
  Static: '静的',
  'animated={false} draws the shapes without the moving highlight, e.g. for many placeholders at once.':
    'animated={false} は光の動きなしで形だけを描きます。プレースホルダーを一度に多数出すときなどに。',
  'Shimmer props': 'Shimmer のプロパティ',
  'Text lines, a block, or an avatar.': 'テキスト行、ブロック、アバター。',
  'Number of lines (line only); the last one is 60% wide.':
    '行数（line のみ）。最後の行は幅 60%。',
  'px for numbers. Defaults: line 100% × 1em, rect 100% × 120px, circle 40px.':
    '数値は px。既定値：line 100% × 1em、rect 100% × 120px、circle 40px。',
  'The moving highlight. Always off with prefers-reduced-motion.':
    '動く光。prefers-reduced-motion では常にオフ。',
  'When false, children are rendered instead.':
    'false のときは代わりに children を描画します。',
  'The real content, shown when loading is false.':
    '本来の内容。loading が false のときに表示します。',
  'How far a task has got. The fill is scaled with transform: scaleX(), so a new value changes one CSS variable and the bar is neither laid out nor painted again. Without a value the bar is indeterminate: a band sweeps with transform only, and stops for users who prefer reduced motion.':
    '作業の進み具合を示します。塗りは transform: scaleX() で伸縮するので、新しい値は CSS 変数を 1 つ変えるだけで、バーのレイアウトも再描画も起きません。value がなければ不確定の表示になり、帯が transform だけで流れます。動きを減らす設定のユーザーには止まります。',
  Value: '値',
  'Colours, heights and indeterminate': '色、高さ、不確定',
  'Progress props': 'Progress のプロパティ',
  'Current value; undefined makes the bar indeterminate.':
    '現在の値。undefined で不確定のバーになります。',
  'Value of a full bar.': 'バーが満タンのときの値。',
  'Text above the bar (also its accessible name).':
    'バーの上の文字（アクセシブルな名前にもなります）。',
  'Percentage on the right of the label.':
    'ラベルの右にパーセントを表示します。',
  'Fill colour.': '塗りの色。',
  'Bar height in px.': 'バーの高さ（px）。',
  'Rounded track ends.': 'トラックの両端を丸くします。',
  'A text field with a label, built-in validation and a clear button. The focus ring is pure CSS (:focus-within); uncontrolled inputs keep their text in the DOM, so typing does not re-render.':
    'ラベル、組み込みの検証、クリアボタンを持つテキストフィールドです。フォーカスリングは CSS だけ（:focus-within）で、非制御の入力は文字を DOM に持つので、入力しても再描画されません。',
  Uncontrolled: '非制御',
  'Without onChange the input keeps its own text; value is only the initial text.':
    'onChange がなければ入力欄が自分で文字を保持し、value は初期値にすぎません。',
  Controlled: '制御',
  'With onChange the input shows value and reports every change.':
    'onChange があれば入力欄は value を表示し、変更のたびに知らせます。',
  Validation: '検証',
  'keyboardType checks the text as it is typed and shows the message under the field. Try typing letters into Quantity.':
    'keyboardType は入力中に文字を検査し、フィールドの下にメッセージを表示します。Quantity に文字を入力してみてください。',
  States: '状態',
  'Prefix and suffix': 'プレフィックスとサフィックス',
  'Text or an icon inside the box, such as a currency, a unit or a search icon.':
    'ボックス内の文字やアイコン。通貨、単位、検索アイコンなど。',
  Addon: 'アドオン',
  'addonBefore / addonAfter join text or a Button to the edge of the box, full height. With an uncontrolled input, read the text through ref; onPressEnter fires on Enter.':
    'addonBefore / addonAfter は文字や Button をボックスの端に全高で付けます。非制御の入力では ref で文字を読みます。Enter で onPressEnter が呼ばれます。',
  'Built-in button': '組み込みボタン',
  'A Button in suffix (or prefix) sits inside the box: two size steps smaller, inset from the border, and it never makes the box taller. Use it for an action on the text itself; use addonAfter for the main action of the field.':
    'suffix（または prefix）に置いた Button はボックスの内側に収まります。2 段階小さく、枠から内側に離れ、ボックスを高くしません。文字そのものに対する操作に使い、フィールドの主な操作には addonAfter を使います。',
  Password: 'パスワード',
  'Text or an icon inside the box, such as a currency, a unit or a search icon. Values like these are short, so the fields can be narrow: eight fit on one line and the form stays dense yet easy to read.':
    'ボックス内の文字やアイコン（通貨、単位、検索アイコンなど）。こうした値は短いので欄は狭くでき、1 行にちょうど 8 つ並べても、密度が高いまま読みやすいフォームになります。',
  Tolerance: '公差',
  '↑ ↓ move between sections when the bar has focus.':
    'バーにフォーカスがあるとき、↑ ↓ でセクション間を移動します。',
  '· rows': '· 行数',
  '100,000 rows imported.': '100,000 行を取り込みました。',
  '25 pcs waiting at 0002.000 for 3 h 12 min.':
    '25 個が 0002.000 で 3 時間 12 分待機中。',
  '3 lots wait more than 4 hours.': '3 ロットが 4 時間以上待機しています。',
  '6-digit code': '6 桁のコード',
  'A dry run of a request against current capacity; nothing is reserved until you apply it.':
    '現在の能力で依頼を試算します。適用するまで何も確保されません。',
  'A text suffix can be a keyboard shortcut: Kbd renders native <kbd> keys. On phones and tablets (no hover, a coarse pointer) the hint is removed automatically, suffix included, since there is no keyboard to press it on; showOnTouch keeps keys that are content, like the keyboard table on the overview.':
    '文字のサフィックスにキーボードショートカットを置けます。Kbd はネイティブの <kbd> キーを描画します。スマートフォンやタブレット（ホバーなし、粗いポインター）では押すキーボードがないため、ヒントはサフィックスごと自動で消えます。概要のキーボード表のようにキー自体が内容の場合は showOnTouch で残せます。',
  'About queue time': '待ち時間について',
  'About this page': 'このページについて',
  Actions: '操作',
  'activeTab:': 'activeTab：',
  Activity: 'アクティビティ',
  Add: '追加',
  Address: '住所',
  'Advanced (disabled)': '詳細設定（無効）',
  Alerts: 'アラート',
  Align: '配置',
  'All channels': 'すべてのチャネル',
  App: 'アプリ',
  'App (phone)': 'アプリ（スマートフォン）',
  Applied: '適用しました',
  Apply: '適用',
  'Apply MPCS': 'MPCS を申請',
  Archive: 'アーカイブ',
  'Auto refresh': '自動更新',
  'Batch size': 'バッチサイズ',
  'Beta features': 'ベータ機能',
  'Booking period': '予約期間',
  'Booking Simulation': '予約シミュレーション',
  'Busy state: spinner, loadingLabel, aria-busy; acts disabled but keeps focus.':
    '処理中の状態：スピナー、loadingLabel、aria-busy。無効と同じ動作ですがフォーカスは保ちます。',
  'Busy while the Promise returned by onClick is pending. false turns it off.':
    'onClick が返した Promise が完了するまで処理中になります。false で無効にします。',
  Cancel: 'キャンセル',
  Center: '中央',
  Checked: 'オン',
  'Checked, disabled': 'オン・無効',
  'checked:': 'checked：',
  'Clear all': 'すべて消去',
  'Clear filters': 'フィルターを解除',
  'Clear selection': '選択を解除',
  'Clear sort': '並べ替えを解除',
  Click: 'クリック',
  'Click again or outside to close':
    'もう一度クリックするか外側をクリックで閉じます',
  'Click handler. Return a Promise and the button stays busy until it settles (see autoLoading).':
    'クリック時の処理。Promise を返すと、完了するまでボタンは処理中のままです（autoLoading を参照）。',
  Columns: '列',
  Comfortable: '標準',
  Command: 'コマンド',
  Compact: 'コンパクト',
  'Compact rows': '行を詰める',
  Container: 'コンテナー',
  'Content of the segment.': 'セグメントの内容。',
  Coupon: 'クーポン',
  'Coupon code': 'クーポンコード',
  Create: '作成',
  'Created By': '作成者',
  'Dark mode': 'ダークモード',
  Dashboard: 'ダッシュボード',
  Date: '日付',
  Day: '日',
  'Day shift': '日勤',
  Delete: '削除',
  'Delete 3 requests': '3 件の依頼を削除',
  'Delete 3 requests?': '3 件の依頼を削除しますか？',
  Deleted: '削除しました',
  'Description ({count} characters)': '説明（{count} 文字）',
  'Disabled outline': '無効（アウトライン）',
  'Discard changes': '変更を破棄',
  'Dispatch rule': 'ディスパッチ規則',
  Download: 'ダウンロード',
  'Due date': '期日',
  Duplicate: '複製',
  'Earliest due date': '期日が早い順',
  Email: 'メール',
  'Email notifications': 'メール通知',
  Error: 'エラー',
  'Excel (.xlsx)': 'Excel（.xlsx）',
  Export: 'エクスポート',
  'Export CSV': 'CSV をエクスポート',
  Fab: '工場',
  Filters: 'フィルター',
  'First in, first out': '先入れ先出し',
  'Focus grid': 'グリッドにフォーカス',
  From: '開始',
  'From Ope No': '開始工程番号',
  'Highest priority first': '優先度が高い順',
  History: '履歴',
  Hold: '保留',
  Home: 'ホーム',
  'How long does a simulation take?':
    'シミュレーションにはどのくらいかかりますか？',
  'How virtualization works': '仮想化のしくみ',
  'In the History tab, once it is enabled for your account.':
    'アカウントで有効になると、「履歴」タブで確認できます。',
  Info: '情報',
  'Inside a container': 'コンテナーの中',
  'JS heap': 'JS ヒープ',
  Keyword: 'キーワード',
  'last selected:': '最後の選択：',
  Left: '左',
  'Loading → success': '読み込み中 → 成功',
  'loading prop': 'loading プロパティ',
  'Loading state': '読み込み状態',
  Locked: 'ロック',
  'Locked off': 'オフで固定',
  'Locked on': 'オンで固定',
  'Lot ID': 'ロット ID',
  'Lot TMNK01.1': 'ロット TMNK01.1',
  'Lot TMNK01.1 is waiting at step 0002.000.':
    'ロット TMNK01.1 は工程 0002.000 で待機中です。',
  Lots: 'ロット',
  'Lots that wait more than 4 hours are flagged in red. The limit is set per route in Settings.':
    '4 時間以上待機しているロットは赤で表示されます。上限は「設定」でルートごとに決めます。',
  Merge: 'マージ',
  Month: '月',
  More: 'その他',
  Name: '名前',
  'New lot': '新規ロット',
  'New request': '新規依頼',
  'Newest first': '新しい順',
  Newsletter: 'ニュースレター',
  'Next step: 0003.000 (Etch)': '次の工程：0003.000（エッチング）',
  'Next step: 0003.000 (Etch).': '次の工程：0003.000（エッチング）。',
  'Night shift': '夜勤',
  'Not available.': '利用できません。',
  Notes: 'メモ',
  'of 1,500': '／全 1,500',
  'Oldest first': '古い順',
  Opacity: '不透明度',
  'Open modal': 'モーダルを開く',
  Operator: '作業者',
  Owner: '担当者',
  'Owner (uncontrolled)': '担当者（非制御）',
  'Owner: JHERK.': '担当者：JHERK。',
  'page:': 'ページ：',
  'Part number, then Enter or Search': '品番を入力して Enter または検索',
  'Part prefix': '品番の接頭辞',
  'PIN (no eye)': 'PIN（表示ボタンなし）',
  'Please enter address...': '住所を入力してください…',
  'Please enter description...': '説明を入力してください…',
  'Press and hold': '長押し',
  Price: '価格',
  Primary: 'プライマリ',
  Priority: '優先度',
  'Priority (try >= 80)': '優先度（>= 80 を試す）',
  Product: '製品',
  'Promise (fails)': 'Promise（失敗）',
  Push: 'プッシュ通知',
  Quantity: '数量',
  Quarter: '四半期',
  Query: 'クエリ',
  'Queue time': '待ち時間',
  'Quick (1s)': '短め（1 秒）',
  'Reason for hold': '保留の理由',
  'Rebase and merge': 'リベースしてマージ',
  Redo: 'やり直し',
  Remark: '備考',
  'Remember me': 'ログイン状態を保持',
  Reports: 'レポート',
  Request: '依頼',
  'Request (100,000 options)': '依頼（100,000 件の選択肢）',
  'Request failed': 'リクエストに失敗しました',
  'Request ID': '依頼 ID',
  'Request name...': '依頼名…',
  'Request that fails': '失敗するリクエスト',
  Required: '必須',
  Right: '右',
  'Route N05': 'ルート N05',
  Row: '行',
  'Rows and columns are virtualized.': '行と列は仮想化されています。',
  Run: '実行中',
  'Run a command': 'コマンドを実行',
  Save: '保存',
  'Saved.': '保存しました。',
  'Save a copy': 'コピーを保存',
  'Save as draft': '下書きとして保存',
  'Scroll to row': '行へスクロール',
  'Scroll to top': '先頭へスクロール',
  Search: '検索',
  'Search docs': 'ドキュメントを検索',
  'searched:': '検索語：',
  Sections: 'セクション',
  'Select a fab...': '工場を選択…',
  'Select urgent': '緊急のものを選択',
  'Send code': 'コードを送信',
  Settings: '設定',
  Shift: 'シフト',
  'Ship date (weekdays, from today)': '出荷日（平日、今日以降）',
  'Shown on hover or focus': 'ホバーまたはフォーカスで表示',
  'Shown while pressed': '押している間表示',
  Sort: '並べ替え',
  Speed: '速度',
  'Squash and merge': 'スカッシュしてマージ',
  Status: '状態',
  'Step 0002.000': '工程 0002.000',
  'Sticky error': '固定表示のエラー',
  'Street, city': '番地、市区町村',
  'Striped rows': '縞模様の行',
  'Submit order': '注文を送信',
  Submitted: '送信日時',
  'Submitting…': '送信中…',
  Subscribe: '登録',
  Success: '成功',
  Tech: '技術',
  'Tech (custom order)': '技術（独自の順序）',
  'Tech (N + 2 digits)': '技術（N + 2 桁）',
  Temperature: '温度',
  'Text beside the spinner while busy; true shows the localized "Processing…". Without it the spinner alone replaces the label.':
    '処理中にスピナーの横に出す文字。true なら言語に合わせた「処理中…」を表示します。指定しなければスピナーだけがラベルの代わりに出ます。',
  'The route N05 could not be loaded.': 'ルート N05 を読み込めませんでした。',
  'The server did not answer. Try again.':
    'サーバーが応答しませんでした。もう一度お試しください。',
  'The simulation uses the WIP snapshot from yesterday.':
    'このシミュレーションは昨日の仕掛品スナップショットを使います。',
  'This cannot be undone.': 'この操作は元に戻せません。',
  'This dialog is a native <dialog>: Escape, the close button or a click on the backdrop closes it, and focus stays inside while it is open.':
    'このダイアログはネイティブの <dialog> です。Escape、閉じるボタン、背景のクリックで閉じ、開いている間フォーカスは中にとどまります。',
  To: '終了',
  'To Ope No': '終了工程番号',
  Tool: '装置',
  Tools: 'ツール',
  'Type to filter...': '入力して絞り込み…',
  'Typing here re-renders nothing.': 'ここで入力しても何も再描画されません。',
  Undo: '元に戻す',
  'Unsaved changes': '未保存の変更',
  Upload: 'アップロード',
  'Uploading lots.csv': 'lots.csv をアップロード中',
  Username: 'ユーザー名',
  'Usually a few seconds. Large batches are queued and run in order.':
    '通常は数秒です。大きなバッチは順番待ちで順に実行されます。',
  'value:': 'value：',
  Verification: '認証',
  'Very long label name wraps': 'とても長いラベル名は折り返されます',
  View: '表示',
  'View (vertical line)': '表示（縦ライン）',
  'View (vertical pills)': '表示（縦ピル）',
  Volume: '音量',
  'Waiting for the scheduler': 'スケジューラーを待機中',
  Warning: '警告',
  Website: 'ウェブサイト',
  Week: '週',
  Weekend: '週末',
  'What is a booking simulation?': '予約シミュレーションとは？',
  'When onClick returns a Promise (an async handler, an API call), the button is busy until it settles, whether it resolves or fails: a spinner, loadingLabel if given, aria-busy, and it acts disabled, so a second click sends nothing and a form is not submitted twice. It keeps focus. The label and the busy content share one grid cell, so the width never jumps. loading sets the state yourself.':
    'onClick が Promise（async の処理、API 呼び出し）を返すと、成功でも失敗でも完了するまでボタンは処理中になります。スピナー、指定があれば loadingLabel、aria-busy を表示し、無効と同じ動作になるので、2 回目のクリックは何も送らず、フォームが二重送信されることもありません。フォーカスは保たれます。ラベルと処理中の内容は同じ grid のセルを共有するので、幅は変わりません。loading で状態を自分で設定することもできます。',
  'Where can I see past requests?': '過去の依頼はどこで見られますか？',
  'You edited 12 cells. Save them before leaving this page.':
    '12 個のセルを編集しました。このページを離れる前に保存してください。',
  Zip: '郵便番号',
  '3 requests were deleted.': '3 件の依頼を削除しました。',
  'Please enter a name first.': '先に名前を入力してください。',
  'Request "{name}" was created.': '依頼「{name}」を作成しました。',
  'Simulation queued.': 'シミュレーションを順番待ちに入れました。',
  'Booking applied to FAB12.': '予約を FAB12 に適用しました。',
  'Capacity is above 90% for N05 next week.':
    '来週の N05 の稼働率が 90% を超えています。',
  'Could not reach the scheduler.': 'スケジューラーに接続できませんでした。',
  'Connection lost. Reconnecting…': '接続が切れました。再接続しています…',
  'Copied.': 'コピーしました。',
  'Applying booking…': '予約を適用しています…',
  'Booking applied.': '予約を適用しました。',
  'Running simulation…': 'シミュレーションを実行中…',
  'Done:': '完了：',
  'Simulation failed: the scheduler timed out.':
    'シミュレーションに失敗しました：スケジューラーがタイムアウトしました。',
  'Chose {key}.': '{key} を選びました。',
  Opened: '開きました',
  'Clicked row': 'クリックした行',
  'Created by': '作成者',
  'rounded gives the field and its addons pill ends. Textarea and Dropdown take it too. By design, corners follow the density: Dense caps them at 1.5× the field padding, and Tight makes every corner square, so a corner never cuts into the text.':
    'rounded でフィールドとアドオンの両端をピル型にします。Textarea と Dropdown でも使えます。これは設計上の仕様です。角の丸みは密度に従い、「高密度」ではフィールドの余白の 1.5 倍までに抑えられ、「最密」ではすべての角が直角になるので、角が文字に食い込みません。',
  'variant="navbar": a floating rounded bar for app navigation, with icons and badges. stacked puts the icons above the labels and fullWidth shares the width, for a bottom bar on phones. By design, corners follow the density: Dense caps them at 1.5× the field padding, and Tight makes every corner square, so a corner never cuts into the text.':
    'variant="navbar"：アプリのナビゲーション用の浮いた角丸のバーで、アイコンとバッジを置けます。stacked はアイコンをラベルの上に置き、fullWidth は幅を等分します。スマートフォンの下部バーに。これは設計上の仕様です。角の丸みは密度に従い、「高密度」ではフィールドの余白の 1.5 倍までに抑えられ、「最密」ではすべての角が直角になるので、角が文字に食い込みません。',
  'rounded gives pill ends; ButtonGroup and SplitButton take it too. By design, corners follow the density: Dense caps them at 1.5× the field padding, and Tight makes every corner square, so a corner never cuts into the text.':
    'rounded で両端がピル形になります。ButtonGroup と SplitButton にも使えます。これは設計上の仕様です。角の丸みは密度に従い、「高密度」ではフィールドの余白の 1.5 倍までに抑えられ、「最密」ではすべての角が直角になるので、角が文字に食い込みません。',
  'Fully rounded (pill) ends. By design, Dense caps the corners and Tight makes them square.':
    '両端を完全な丸（ピル形）にします。設計上、「高密度」では丸みが抑えられ、「最密」では直角になります。',
  'Rounded track ends. By design, Dense caps the corners and Tight makes them square.':
    'トラックの両端を丸くします。設計上、「高密度」では丸みが抑えられ、「最密」では直角になります。',
  'Corner radius of buttons / of inputs and dropdowns (default 6px). By design, Dense caps every radius at 1.5× the field padding and Tight sets it to 0 (--radius-cap), so a corner never cuts into the text.':
    'ボタン／入力欄とドロップダウンの角の丸み（既定 6px）。設計上、「高密度」ではすべての角の丸みがフィールドの余白の 1.5 倍までに抑えられ、「最密」では 0（--radius-cap）になるので、角が文字に食い込みません。',
  'Density is the room around the text, separate from its size. compact is the default, because data-heavy screens want as much on screen as possible; comfortable and spacious add room, dense and tight take it away, down to 1px of padding in tight. Padding, gaps and the row height of Grid, Excel and Table all follow; virtualized rows are measured again when the attribute changes. Corners follow too, by design: in dense every radius is capped at 1.5× the field padding (pills become slightly rounded), and in tight every corner is square, so a corner never cuts into the text. This applies to every component with corners: Button, ButtonGroup, SplitButton, Input, Textarea, Dropdown, DatePicker, Pagination, TabBar, Progress, Segment and the rest.':
    '密度は文字の周りの余白で、文字サイズとは独立しています。データの多い画面ではできるだけ多くを表示したいので、既定は compact です。comfortable と spacious は余白を増やし、dense と tight は減らし、tight では余白が 1px になります。余白、間隔、Grid・Excel・Table の行の高さがすべて追従し、属性が変わると仮想化の行の高さも測り直します。角の丸みも設計上これに従います。dense（高密度）ではすべての丸みがフィールドの余白の 1.5 倍までに抑えられ（ピル形は小さな丸みになります）、tight（最密）ではすべての角が直角になるので、角が文字に食い込みません。Button、ButtonGroup、SplitButton、Input、Textarea、Dropdown、DatePicker、Pagination、TabBar、Progress、Segment など、角のあるすべてのコンポーネントが対象です。',
  Installation: 'インストール',
  'Add basis104 to a React project in a few steps: install the package, import the stylesheet once, choose a theme and use the components.':
    '数ステップで React プロジェクトに basis104 を追加できます：パッケージをインストールし、スタイルシートを一度読み込み、テーマを選んでコンポーネントを使います。',
  '1. Install': '1. インストール',
  'Pick your package manager; every command on this page follows the choice. React 19 and react-dom 19 are peer dependencies. TypeScript types ship with the package, so there is no @types package to add.':
    'パッケージマネージャーを選ぶと、このページのすべてのコマンドが切り替わります。React 19 と react-dom 19 は peer dependencies です。TypeScript の型はパッケージに含まれているので、@types パッケージを追加する必要はありません。',
  'Starting a new project': '新しいプロジェクトから始める',
  'No project yet? Vite creates a React + TypeScript app in a few seconds. Then add basis104 to it and start the dev server.':
    'まだプロジェクトがない場合は、Vite で React + TypeScript のアプリを数秒で作れます。そこに basis104 を追加して開発サーバーを起動します。',
  '2. Import the styles once': '2. スタイルを一度読み込む',
  'One stylesheet holds every theme, size, density and component style. Import it once, in the entry file, before your own styles.':
    '1 つのスタイルシートに、すべてのテーマ・サイズ・密度・コンポーネントのスタイルが入っています。エントリーファイルで、自分のスタイルより前に一度だけ読み込みます。',
  '3. Choose a theme': '3. テーマを選ぶ',
  'Themes and colour schemes are attributes on body; size and density are attributes on any element and apply to everything inside it. Changing them later re-renders nothing.':
    'テーマと配色は body の属性です。サイズと密度は任意の要素に付けられ、その中のすべてに適用されます。あとで切り替えても再レンダリングは起きません。',
  '4. Use the components': '4. コンポーネントを使う',
  'Import components by name. LocaleProvider sets the language of the built-in texts; without it they are in English.':
    'コンポーネントは名前で読み込みます。LocaleProvider は組み込みテキストの言語を設定します。ない場合は英語になります。',
  'Sass source': 'Sass ソース',
  'To change the styles at the source, import the Sass files instead of the CSS file, in this order. Sass must be installed in your project.':
    'スタイルを元から変えたい場合は、CSS ファイルの代わりに Sass ファイルをこの順で読み込みます。プロジェクトに Sass のインストールが必要です。',
  'Server rendering': 'サーバーレンダリング',
  'The components run in the browser. In Next.js or another server-rendering framework, use them in client components. Grid, Table and Excel measure the page, so render them only on the client.':
    'コンポーネントはブラウザで動作します。Next.js などのサーバーレンダリングのフレームワークでは、クライアントコンポーネントの中で使ってください。Grid・Table・Excel はページを計測するため、クライアントでのみ描画します。',
  'Fixed, from data-size and data-density':
    '固定。data-size と data-density から決まります',
  'Fixed: rowHeight (30px here), or from data-size and data-density':
    '固定：rowHeight（この例では 30px）。指定しない場合は data-size と data-density から決まります',
  Drawer: 'Drawer',
  'Open drawer': 'ドロワーを開く',
  'Request NTO_20202': '依頼 NTO_20202',
  'A drawer keeps the page in view while you look at one record. It is a native <dialog>: Escape, the close button or a click on the backdrop closes it.':
    'ドロワーなら、1 件のレコードを見ている間もページが見えたままです。ネイティブの <dialog> なので、Esc、閉じるボタン、背景のクリックで閉じます。',
  'Step {n}: checked and passed.': 'ステップ {n}：確認済み、合格。',
  'Opens from the chosen edge, full length along it.':
    '選んだ辺から開き、その辺いっぱいに広がります。',
  'Filters applied.': 'フィルターを適用しました。',
  'Urgent only': '至急のみ',
  'A panel along one edge of the screen, for details, filters or a form beside the page. Like Modal it is a native modal <dialog>: the browser puts it in the top layer, makes the page behind it inert, keeps focus inside and closes it on Escape. It appears in place, without a slide. The header and footer stay put while the body scrolls.':
    '画面の一辺に沿ったパネルで、ページの横に詳細・フィルター・フォームを表示します。Modal と同じくネイティブのモーダル <dialog> で、ブラウザがトップレイヤーに置き、背後のページを inert にし、フォーカスを中に留め、Esc で閉じます。スライドせずにその場で表示されます。本文をスクロールしてもヘッダーとフッターは固定です。',
  'Opens from the right, 400px wide. A long body scrolls on its own; the header stays.':
    '右から幅 400px で開きます。長い本文はそこだけがスクロールし、ヘッダーは固定です。',
  'placement picks the edge. size is the width for left and right, the height for top and bottom; it never exceeds the screen.':
    'placement で辺を選びます。size は左右なら幅、上下なら高さで、画面を超えることはありません。',
  'Filters with actions': '操作ボタン付きのフィルター',
  'Actions go in footer, which stays at the bottom. The first field of the body is focused when the drawer opens.':
    '操作ボタンは footer に置き、下端に固定されます。ドロワーを開くと本文の最初の入力欄にフォーカスします。',
  'Whether the drawer is shown.': 'ドロワーを表示するかどうか。',
  'Heading; also labels the drawer.': '見出し。ドロワーのラベルにもなります。',
  'Actions, right-aligned at the bottom of the panel.':
    '操作ボタン。パネルの下端に右寄せで表示します。',
  'The edge it opens from.': '開く辺。',
  'Width for left and right, height for top and bottom; never larger than the screen.':
    '左右なら幅、上下なら高さ。画面より大きくなりません。',
  'Drawer props': 'Drawer props',
  Urgent: '至急',
  Queued: '待機中',
  'No filters.': 'フィルターはありません。',
  'The site filter cannot be removed.': '拠点のフィルターは削除できません。',
  'Site: Hsinchu': '拠点：新竹',
  'Removed {name}.': '{name} を削除しました。',
  'A short label with a border: a status, a category, a filter in use. Colour, size and corners are pure CSS. A tag can show a number at its end, or a close button whose click does only what you decide.':
    '枠線付きの短いラベルで、状態・分類・使用中のフィルターを示します。色・サイズ・角はすべて CSS だけで実現。末尾に数字を表示したり、閉じるボタンを付けたりでき、クリック時の動作はすべて自分で決められます。',
  Colours: '色',
  'The same colours as Button. One colour drives the border, the pale fill and the text; the text is mixed toward the normal text colour, so even yellow stays readable in light and dark. neutral, the default, follows the text colour.':
    '色は Button と同じです。1 つの色が枠線・淡い背景・文字を決めます。文字は通常の文字色に寄せて混ぜるので、黄色でもライト・ダークの両方で読みやすいままです。既定の neutral は文字色に従います。',
  'Sizes and corners': 'サイズと角',
  'sm, md and lg are relative to the text around the tag, so data-size scales them too. rounded gives pill ends. By design, corners follow the density: Dense caps them at 1.5× the field padding, and Tight makes every corner square, so a corner never cuts into the text.':
    'sm・md・lg はタグの周りの文字が基準なので、data-size にも合わせて拡大縮小します。rounded で両端がピル形になります。設計上、角は密度に従います：Dense（高密度）では入力欄の余白の 1.5 倍までに抑え、Tight（最密）ではすべての角を直角にし、角が文字に食い込まないようにします。',
  'Icon and count': 'アイコンと数字',
  'icon goes before the text; count shows a number at the end, such as how many rows a status has.':
    'icon は文字の前に、count は末尾に数字を表示します。たとえばその状態の行数などです。',
  Closable: '閉じられるタグ',
  'onClose adds a close button at the end. The tag never hides itself: here the click removes the filter from the list. The button is named "Remove N05" for screen readers.':
    'onClose で末尾に閉じるボタンが付きます。タグが自分で消えることはなく、ここではクリックでフィルターを一覧から外します。スクリーンリーダーではボタンが「「N05」を削除」と読まれます。',
  'You decide what closing does': '閉じたときの動作は自分で決める',
  'The click can do anything: the site filter refuses and explains why, the others are removed and a notice confirms it.':
    'クリックで何でもできます：拠点のフィルターは理由を示して拒否し、ほかのタグは削除して通知で知らせます。',
  'Tag props': 'Tag props',
  'The text.': 'テキスト。',
  'Border, fill and text colour.': '枠線・背景・文字の色。',
  'Relative to the surrounding text.': '周りの文字が基準。',
  'An icon before the text.': '文字の前のアイコン。',
  'A number after the text.': '文字の後の数字。',
  'Shows a close button at the end and is called on its click. The tag does nothing else on its own.':
    '末尾に閉じるボタンを表示し、そのクリックで呼ばれます。タグ自身はほかに何もしません。',
  'Text for the close button\'s name when children is not plain text ("Remove …").':
    'children がただの文字でないときの、閉じるボタンの名前（「…を削除」）。',
  Done: '完了',
  'type="password" gets an eye button that shows and hides the text. It is a real button: reachable with Tab, announced as "Show password" / "Hide password" (in the current language) with aria-pressed. revealable={false} removes it.':
    'type="password" には文字を表示・非表示にする目のボタンが付きます。本物のボタンなので Tab で届き、現在の言語で「パスワードを表示」／「パスワードを隠す」と aria-pressed 付きで読み上げられます。revealable={false} で外せます。',
  'Shortcut hint': 'ショートカットのヒント',
  'A text suffix can be a keyboard shortcut: Kbd renders native <kbd> keys.':
    '文字のサフィックスにキーボードショートカットを置けます。Kbd はネイティブの <kbd> キーを描画します。',
  Rounded: '角丸',
  'rounded gives the field and its addons pill ends. Textarea and Dropdown take it too.':
    'rounded でフィールドとアドオンの両端をピル型にします。Textarea と Dropdown でも使えます。',
  'Inline label (dense layout)': '横並びラベル（高密度レイアウト）',
  'labelPosition="left" keeps the label and the field on one line, so more fields fit on screen. labelWidth gives every label the same column; long labels wrap onto more lines inside that column, and the field stays level with the first line. Textarea and Dropdown take the same props.':
    'labelPosition="left" はラベルとフィールドを 1 行に並べ、画面により多くのフィールドを収めます。labelWidth ですべてのラベルを同じ幅の列にし、長いラベルはその列の中で折り返し、フィールドは 1 行目と揃います。Textarea と Dropdown も同じプロパティを使います。',
  'Input props': 'Input のプロパティ',
  'Label above the field.': 'フィールドの上のラベル。',
  'Shown text (controlled) or initial text (uncontrolled).':
    '表示する文字（制御）または初期の文字（非制御）。',
  'Called with the new text. Giving it makes the input controlled.':
    '新しい文字を引数に呼ばれます。渡すと入力は制御になります。',
  'Force controlled or uncontrolled mode.': '制御／非制御を強制します。',
  'Validation rule.': '検証ルール。',
  'Pattern for keyboardType="custom".':
    'keyboardType="custom" のときのパターン。',
  'Native input type.': 'ネイティブの input の type。',
  'Marks the label with * and sets required.':
    'ラベルに * を付け、required を設定します。',
  'Disables the field and hides the clear button.':
    'フィールドを無効にし、クリアボタンを隠します。',
  'Show the clear button.': 'クリアボタンを表示します。',
  'type="password" only: the eye button that shows the text.':
    'type="password" のみ：文字を表示する目のボタン。',
  'Placeholder text.': 'プレースホルダーの文字。',
  'Share of a Row (out of 12) per breakpoint.':
    'ブレークポイントごとの Row 内の割合（12 分の）。',
  'left puts the label and the field on one line, for dense forms.':
    'left でラベルとフィールドを 1 行に並べます。高密度のフォーム向けです。',
  'Fully rounded (pill) ends.': '両端を完全に丸くします（ピル型）。',
  'Label column width when labelPosition is left (px for numbers), so fields in a column line up.':
    'labelPosition が left のときのラベル列の幅（数値は px）。列内のフィールドが揃います。',
  'Inside the box, before / after the text: a unit, a currency, an icon, or a built-in Button (shown two sizes smaller, inset from the border).':
    'ボックス内、文字の前／後：単位、通貨、アイコン、または組み込みの Button（2 段階小さく、枠から内側に離れます）。',
  'Joined to the left / right edge of the box, full height: text, or a suffix Button such as Search.':
    'ボックスの左／右端に全高で付けます：文字、または検索のようなサフィックスの Button。',
  'Called with the current text when Enter is pressed.':
    'Enter を押すと現在の文字を引数に呼ばれます。',
  'The native <input>, e.g. to read an uncontrolled value from an addon button.':
    'ネイティブの <input>。アドオンのボタンから非制御の値を読むときなどに。',
  'Passed to the <input>.': '<input> に渡されます。',
  'A multi-line text field. Like Input, it is uncontrolled unless value is given.':
    '複数行のテキストフィールドです。Input と同じく、value を渡さなければ非制御です。',
  'Inline label': '横並びラベル',
  'labelPosition="left" puts the label beside the textarea, level with its first line. Use the same labelWidth as the inputs around it so the fields line up.':
    'labelPosition="left" はラベルをテキストエリアの横に置き、1 行目と揃えます。周りの入力と同じ labelWidth を使えばフィールドが揃います。',
  'Textarea props': 'Textarea のプロパティ',
  'Controlled text.': '制御の文字。',
  'Initial text when uncontrolled.': '非制御のときの初期の文字。',
  'Called with the new text.': '新しい文字を引数に呼ばれます。',
  'Visible lines; the user can resize vertically.':
    '表示する行数。ユーザーは縦方向にサイズを変えられます。',
  'Native states.': 'ネイティブの状態。',
  'Share of a Row.': 'Row 内の割合。',
  'A native checkbox tinted with accent-color. The browser draws it and handles the keyboard; no icons are rendered.':
    'accent-color で色を付けたネイティブのチェックボックスです。描画もキーボード操作もブラウザーが行い、アイコンは描画しません。',
  Indeterminate: '中間状態',
  'A parent checkbox shows a partial selection with indeterminate.':
    '親のチェックボックスは indeterminate で一部が選ばれていることを示します。',
  Disabled: '無効',
  'Checkbox props': 'Checkbox のプロパティ',
  'Checked state (controlled).': 'チェック状態（制御）。',
  'New state, and whether Shift was held (for range selection).':
    '新しい状態と、Shift を押していたか（範囲選択用）。',
  'Shows the partially-checked mark.': '一部チェックの印を表示します。',
  'Text next to the box.': 'ボックスの横の文字。',
  'Accessible name when there is no label.':
    'ラベルがないときのアクセシブルな名前。',
  'Disables the checkbox.': 'チェックボックスを無効にします。',
  'Options: the menu is a react-virtualized List, so 100,000 options open as fast as 5. Filtering runs on the options array; the arrow keys scroll the list by index.':
    '選択肢：メニューは react-virtualized の List なので、100,000 個の選択肢も 5 個と同じ速さで開きます。フィルターは選択肢の配列に対して行い、矢印キーはインデックスでリストをスクロールします。',
  'A combobox: type to filter, arrows and Page Up/Down to move, Enter to pick, Escape to close. The list is virtualized, so thousands of options open instantly; hover highlighting is CSS only.':
    'コンボボックスです。入力で絞り込み、矢印と Page Up/Down で移動、Enter で選択、Escape で閉じます。リストは仮想化されているので、数千の選択肢もすぐに開きます。ホバーの強調は CSS だけです。',
  'Large lists': '大きなリスト',
  '100,000 options, filtered as you type.':
    '100,000 個の選択肢を、入力しながら絞り込みます。',
  Groups: 'グループ',
  'Give options a group field and they are shown under a title per group (groups in order of first appearance, so ETCH03 joins Etch). Typing filters inside the groups and keeps a title while any of its options match; the arrow keys skip the titles. itemGroup names another field.':
    '選択肢に group フィールドを付けると、グループごとの見出しの下に表示されます（グループは最初に現れた順なので、ETCH03 は Etch に入ります）。入力はグループ内で絞り込み、一致する選択肢がある間は見出しを残します。矢印キーは見出しを飛ばします。itemGroup で別のフィールドを指定できます。',
  'Custom fields': 'カスタムフィールド',
  'itemText and itemValue pick the fields of your option objects.':
    'itemText と itemValue で選択肢オブジェクトのどのフィールドを使うかを決めます。',
  'labelPosition="left" puts the label beside the field. With the same labelWidth, dropdowns line up with the inputs around them; the menu still opens under the field only.':
    'labelPosition="left" はラベルをフィールドの横に置きます。同じ labelWidth ならドロップダウンも周りの入力と揃い、メニューはフィールドの下にだけ開きます。',
  'Dropdown props': 'Dropdown のプロパティ',
  'Options to choose from.': '選択肢。',
  'Selected value (controlled).': '選択された値（制御）。',
  'Initial value when uncontrolled.': '非制御のときの初期値。',
  'Called with the new value and its option (null when cleared).':
    '新しい値とその選択肢を引数に呼ばれます（クリア時は null）。',
  'Option field shown as text.': '文字として表示する選択肢のフィールド。',
  'Option field naming its group; grouped options get a title row.':
    'グループ名を持つ選択肢のフィールド。グループ化された選択肢には見出し行が付きます。',
  'Option field used as the value.': '値として使う選択肢のフィールド。',
  'Marks the label with *.': 'ラベルに * を付けます。',
  'An on/off switch for settings that apply at once. It is a native checkbox with role="switch" drawn in CSS: the browser handles Space and forms, and the thumb moves with a transform, without a transition.':
    'すぐに反映される設定のためのオン／オフスイッチです。role="switch" のネイティブのチェックボックスを CSS で描いたもので、Space キーとフォームはブラウザーが扱い、つまみは transition なしで transform により動きます。',
  'Without checked the switch keeps its own state; defaultChecked sets where it starts.':
    'checked がなければスイッチは自分で状態を持ち、defaultChecked で始めの位置を決めます。',
  'Disabled and without label': '無効とラベルなし',
  'Switch props': 'Switch のプロパティ',
  'On or off. Giving it makes the switch controlled.':
    'オンかオフ。渡すとスイッチは制御になります。',
  'Initial state when uncontrolled.': '非制御のときの初期状態。',
  'Called with the new state.': '新しい状態を引数に呼ばれます。',
  'Text after the switch; clicking it toggles too.':
    'スイッチの後ろの文字。クリックしても切り替わります。',
  'Accessible name when there is no visible label.':
    '見えるラベルがないときのアクセシブルな名前。',
  'One choice out of a few. Native radio buttons in a fieldset: the browser draws them (tinted with accent-color), moves and selects with the arrow keys, and submits the value with the form.':
    'いくつかの中から 1 つを選びます。fieldset 内のネイティブのラジオボタンで、描画（accent-color で色付け）、矢印キーでの移動と選択、フォームでの値の送信はブラウザーが行います。',
  'Column, uncontrolled': '縦並び、非制御',
  'Without value the browser keeps the choice; defaultValue sets the first one.':
    'value がなければブラウザーが選択を保持し、defaultValue で最初の選択を決めます。',
  'RadioGroup props': 'RadioGroup のプロパティ',
  'The choices.': '選択肢。',
  'Controlled choice.': '制御の選択。',
  'Initial choice when uncontrolled.': '非制御のときの初期の選択。',
  'Called with the chosen value.': '選ばれた値を引数に呼ばれます。',
  'Group title (fieldset legend).': 'グループの見出し（fieldset の legend）。',
  'Side by side, or one per line.': '横並び、または 1 行に 1 つ。',
  'Passed to the inputs (disabled to the fieldset).':
    '各 input に渡されます（disabled は fieldset へ）。',
  'Pick a number, or a range, by dragging. Native range inputs: the browser handles dragging and the keyboard (arrows, Page Up/Down, Home/End). While dragging, the fill and the value text are updated in the DOM with a transform: an uncontrolled slider re-renders nothing.':
    'ドラッグで数値や範囲を選びます。ネイティブの range 入力なので、ドラッグとキーボード（矢印、Page Up/Down、Home/End）はブラウザーが扱います。ドラッグ中は塗りと値の文字を transform で DOM 上で更新するので、非制御のスライダーは何も再描画しません。',
  'Single value': '単一の値',
  Range: '範囲',
  'An array value makes two thumbs. They never cross; the one moved last stays on top.':
    '配列の値でつまみが 2 つになります。交差することはなく、最後に動かした方が上に来ます。',
  'Steps and marks': 'ステップと目盛り',
  'step snaps the thumb to fixed intervals; marks draws a tick at every step (true) or at chosen values with labels (an array). Ticks inside the selection take the fill colour: that is computed in CSS from the same variables the drag sets, so there is still no re-render.':
    'step はつまみを一定の間隔に吸着させます。marks はステップごと（true）、または指定した値にラベル付きで（配列）目盛りを描きます。選択範囲内の目盛りは塗りの色になりますが、これはドラッグが設定するのと同じ変数から CSS で計算するので、やはり再描画はありません。',
  'Inline label and disabled': '横並びラベルと無効',
  'Slider props': 'Slider のプロパティ',
  'Controlled value; an array makes a range slider.':
    '制御の値。配列なら範囲スライダーになります。',
  'Called on every move, with the same shape as value.':
    '動くたびに呼ばれます。形は value と同じです。',
  'Bounds and step.': '範囲とステップ。',
  'Show the value on the right of the label.': 'ラベルの右に値を表示します。',
  'Ticks: true for one per step, or values (with labels) to mark.':
    '目盛り：true でステップごと、または印を付ける値（ラベル付き）。',
  'Format of the shown value.': '表示する値の書式。',
  'As other fields.': '他のフィールドと同じ。',
  'Layout, as Input.': 'レイアウト。Input と同じ。',
  'A month calendar for one date or a range. Click the title to pick a month, and the year to pick a year. Days are native buttons in a grid with one tab stop; the arrow keys move by day and week, Page Up/Down by month (with Shift: by year), Home/End to the start and end of the week. The grid always has six weeks, and the month and year pickers fill the same box, so it never changes size. Month and weekday names follow the LocaleProvider.':
    '1 日または範囲を選ぶ月カレンダーです。タイトルをクリックすると月を、年をクリックすると年を選べます。日付はグリッド内のネイティブのボタンで、タブの停止位置は 1 つです。矢印キーで日と週、Page Up/Down で月（Shift で年）、Home/End で週の始めと終わりへ移動します。グリッドは常に 6 週で、月と年の選択も同じ枠を埋めるので、大きさが変わりません。月と曜日の名前は LocaleProvider に従います。',
  'Single date': '単一の日付',
  'mode="range": the first click starts the range, the second ends it (in either order).':
    'mode="range"：1 回目のクリックで範囲が始まり、2 回目で終わります（順序は問いません）。',
  'Limits and locale': '制限とロケール',
  'min, max and isDateDisabled block days; locale changes month and weekday names.':
    'min、max、isDateDisabled で日付を選べなくし、locale で月と曜日の名前を変えます。',
  'Calendar props': 'Calendar のプロパティ',
  'One date, or a [from, to] range.': '1 日、または [from, to] の範囲。',
  'Controlled value (shape follows mode).': '制御の値（形は mode に従う）。',
  'Called with the new date or range.':
    '新しい日付または範囲を引数に呼ばれます。',
  'Earliest and latest selectable days.': '選べる最初と最後の日。',
  'Days that cannot be picked.': '選べない日。',
  'First day of the week: Sunday or Monday.': '週の始まり：日曜か月曜。',
  'Month shown first when there is no value.':
    '値がないときに最初に表示する月。',
  "Names of months and weekdays; the LocaleProvider's locale by default.":
    '月と曜日の名前。既定は LocaleProvider のロケール。',
  'Content under the grid, e.g. Today and Clear buttons.':
    'グリッドの下の内容。「今日」や「クリア」ボタンなど。',
  "Focus the selected (or today's) day when mounted.":
    'マウント時に選択中（または今日）の日にフォーカスします。',
  'An input with a Calendar in a popover. Type a date (2026-12-17, 2026/12/17 or 20261217) and press Enter, or open the calendar with the button or ArrowDown; the title of the calendar picks the month, then the year. Escape closes it and returns focus to the field. The calendar is only mounted while it is open.':
    'ポップオーバーに Calendar を持つ入力欄です。日付（2026-12-17、2026/12/17、20261217）を入力して Enter を押すか、ボタンや下矢印でカレンダーを開きます。カレンダーのタイトルで月、次に年を選べます。Escape で閉じ、フォーカスはフィールドに戻ります。カレンダーは開いている間だけマウントされます。',
  'Typed text is checked when you press Enter or leave the field: an invalid or blocked date goes back to the last value. Today and Clear are in the calendar footer.':
    '入力した文字は Enter を押すかフィールドを離れたときに検査され、無効な日付や選べない日付は前の値に戻ります。「今日」と「クリア」はカレンダーの下部にあります。',
  'mode="range": the first click starts the range, the second ends it and closes the calendar.':
    'mode="range"：1 回目のクリックで範囲が始まり、2 回目で終わってカレンダーが閉じます。',
  'Inline label, rounded, custom format': '横並びラベル、角丸、カスタム書式',
  'format changes how a date is shown; a format other than year-month-day order can still be picked from the calendar.':
    'format で日付の表示を変えます。年-月-日の順でない書式でも、カレンダーから選べます。',
  'DatePicker props': 'DatePicker のプロパティ',
  'Controlled / initial value (shape follows mode).':
    '制御／初期の値（形は mode に従う）。',
  'Called with the new date (or null) or range.':
    '新しい日付（または null）か範囲を引数に呼ばれます。',
  'Text of a date in the field.': 'フィールドに表示する日付の文字。',
  'Days that cannot be picked or typed.': '選べない、入力できない日。',
  'As Calendar.': 'Calendar と同じ。',
  'Clear button when there is a value.': '値があるときのクリアボタン。',
  'As Input.': 'Input と同じ。',
  'Open the calendar from the field.': 'フィールドからカレンダーを開きます。',
  'Read the typed date.': '入力された日付を読み取ります。',
  'Inside the calendar, as Calendar.': 'カレンダー内で。Calendar と同じ。',
  'Close the calendar; focus returns to the field.':
    'カレンダーを閉じ、フォーカスはフィールドに戻ります。',
  'A native button. Pressing it scales the content with a CSS transform: no state, no re-render, no layout (see Why transform: scale below, with a live benchmark). Every other button attribute (type, title, aria-*, form…) passes through.':
    'ネイティブのボタンです。押すと CSS の transform で内容を縮めます。state も再描画もレイアウトもありません（下の「なぜ transform: scale なのか」とライブのベンチマークを参照）。ほかのボタン属性（type、title、aria-*、form など）はそのまま渡されます。',
  Colors: '色',
  'Eight colours from the theme. tint is the theme accent.':
    'テーマの 8 色。tint はテーマのアクセント色です。',
  Outline: 'アウトライン',
  'With an icon': 'アイコン付き',
  'Any node works as icon, e.g. from react-icons.':
    'どんなノードでもアイコンにできます（react-icons など）。',
  'Buttons joined into one control: inner corners squared, borders overlapping. Each button stays native and focusable.':
    'ボタンを 1 つのコントロールにまとめます。内側の角は直角、枠は重なります。各ボタンはネイティブのままで、フォーカスもできます。',
  'A main action plus an arrow that opens a Menu of related actions.':
    '主な操作と、関連する操作の Menu を開く矢印。',
  'Button props': 'Button のプロパティ',
  'Button text (children work too).': 'ボタンの文字（children でも可）。',
  'Colour from the theme.': 'テーマの色。',
  'Transparent background, coloured border and text.':
    '透明な背景に、色付きの枠と文字。',
  'Shown before the label.': 'ラベルの前に表示します。',
  'Native button type; button by default so it never submits a form by accident.':
    'ネイティブのボタンの type。既定は button なので、誤ってフォームを送信しません。',
  'Disables the button.': 'ボタンを無効にします。',
  'Click handler.': 'クリックのハンドラー。',
  'Any other native button attribute.': 'その他のネイティブのボタン属性。',
  'ButtonGroup props': 'ButtonGroup のプロパティ',
  'Buttons (or a Menu whose trigger is a Button).':
    'ボタン（またはトリガーが Button の Menu）。',
  'Accessible name of the group.': 'グループのアクセシブルな名前。',
  'SplitButton props': 'SplitButton のプロパティ',
  'The main action.': '主な操作。',
  'Main action handler.': '主な操作のハンドラー。',
  'Actions in the menu (see Menu).': 'メニュー内の操作（Menu を参照）。',
  'Called with the chosen menu item key.':
    '選ばれたメニュー項目のキーを引数に呼ばれます。',
  'Applied to both parts.': '両方の部分に適用されます。',
  'Accessible name of the arrow button.': '矢印ボタンのアクセシブルな名前。',
  Layout: 'レイアウト',
  'Container pads the page, Segment is a flat card, Title and Hr head a section, and Row lines fields and buttons up on one line.':
    'Container はページに余白を付け、Segment は平らなカード、Title と Hr はセクションの見出し、Row はフィールドとボタンを 1 行に並べます。',
  'Segment with a title': 'タイトル付きの Segment',
  'A card with a hairline border and no shadow. Hr runs from edge to edge.':
    '細い枠で影のないカード。Hr は端から端まで伸びます。',
  'Children sit on one line, bottom-aligned, with an even gap. sm/md/lg on fields give their share of the row (out of 12).':
    '子要素は 1 行に並び、下揃えで、間隔は均等です。フィールドの sm/md/lg で行内の割合（12 分の）を決めます。',
  'Page padding that follows the size setting.':
    'サイズ設定に従うページの余白。',
  'Segment / Container props': 'Segment / Container のプロパティ',
  'Content.': '内容。',
  'Title props': 'Title のプロパティ',
  'Heading text.': '見出しの文字。',
  'Hr props': 'Hr のプロパティ',
  'Row props': 'Row のプロパティ',
  'Fields and buttons on one line.': '1 行に並べるフィールドとボタン。',
  'A line between sections, with or without a short text in it. The text can sit on the left, in the centre or on the right.':
    'セクションの間の線です。短い文字を入れることもでき、文字は左、中央、右に置けます。',
  Plain: 'シンプル',
  'With text': '文字付き',
  'Divider props': 'Divider のプロパティ',
  'Text in the line; without it the divider is a plain <hr>.':
    '線の中の文字。なければただの <hr> です。',
  'Where the text sits.': '文字の位置。',
  'Dashed line.': '破線。',
  'Themes & sizes': 'テーマとサイズ',
  'Several built-in themes, or a look that is 100% your own: every colour, the corner radius and the sizes are CSS custom properties. Each theme has a light and a dark half, and theme (colour family) and scheme (light, dark or auto) are separate attributes. Switch either with one attribute; nothing re-renders. All three attributes also work on any element to style one region.':
    '複数の組み込みテーマ、または 100% 独自の見た目。すべての色、角の丸み、サイズが CSS カスタムプロパティです。各テーマにはライトとダークの両方があり、theme（色の系統）と scheme（ライト、ダーク、自動）は別々の属性です。どちらも属性 1 つで切り替わり、何も再描画されません。3 つの属性はどの要素にも使え、一部の領域だけのスタイルも変えられます。',
  Themes: 'テーマ',
  'Each theme has a light and a dark half: a neutral base and one accent each. Every colour variable is written as light-dark(light, dark), so the browser picks the half from the color-scheme that data-scheme sets. Add a theme in $themes (colors.scss).':
    '各テーマにはライトとダークがあり、それぞれ中立のベースとアクセント色 1 つでできています。色の変数はすべて light-dark(ライト, ダーク) で書かれ、ブラウザーは data-scheme が設定する color-scheme に応じて片方を選びます。テーマは $themes（colors.scss）に追加します。',
  'Custom theme': 'カスタムテーマ',
  'Set the base variables yourself, on the element that carries data-theme. Hover fills, selected options, cell selection, focus rings and button colours are derived from them with var() and color-mix(), so they follow without being listed. Write each colour as light-dark(light, dark) and both schemes work. Pick colours and a radius below and copy the CSS.':
    'data-theme を持つ要素に、ベースの変数を自分で設定します。ホバーの塗り、選択中の選択肢、セルの選択、フォーカスリング、ボタンの色は var() と color-mix() でそこから導かれるので、列挙しなくても追従します。各色を light-dark(ライト, ダーク) で書けば両方の配色で使えます。下で色と角の丸みを選び、CSS をコピーしてください。',
  Sizes: 'サイズ',
  'Body text grows one pixel per step; padding, titles and grid text are derived from it, so the steps stay even.':
    '本文の文字は 1 段階ごとに 1 ピクセル大きくなります。余白、見出し、グリッドの文字はそこから導かれるので、段階の差が均等に保たれます。',
  Attributes: '属性',
  Attribute: '属性',
  'Colour family of the element and everything inside it.':
    '要素とその中すべての色の系統。',
  'Light or dark half of the theme; auto follows the operating system (prefers-color-scheme).':
    'テーマのライトかダーク。auto は OS に従います（prefers-color-scheme）。',
  'Size of the element and everything inside it.':
    '要素とその中すべてのサイズ。',
  'Theme variables': 'テーマ変数',
  Variable: '変数',
  'Accent colour: primary buttons, focus, selection.':
    'アクセント色：主なボタン、フォーカス、選択。',
  'Page background.': 'ページの背景。',
  'Surfaces: cards, inputs, cells, dialogs.':
    '面：カード、入力欄、セル、ダイアログ。',
  'Muted surfaces: tab bar, hover fills.':
    '控えめな面：タブバー、ホバーの塗り。',
  'Hairline borders.': '細い枠線。',
  'Stronger borders (hover, grid headers).':
    '濃い枠線（ホバー、グリッドのヘッダー）。',
  'Body text.': '本文の文字。',
  'Secondary text.': '補助的な文字。',
  'Status colours: red, orange, yellow, green, blue, purple, pink.':
    '状態の色：赤、オレンジ、黄、緑、青、紫、ピンク。',
  'Elevation for floating layers only.': '浮かぶレイヤーだけに使う影。',
  'Text and icons on accent fills.': 'アクセント色の塗りの上の文字とアイコン。',
  'Corner radius of buttons / of inputs and dropdowns (default 6px).':
    'ボタン／入力欄とドロップダウンの角の丸み（既定 6px）。',
  'Size variables': 'サイズ変数',
  'Body text (11–20px).': '本文の文字サイズ（11–20px）。',
  '1.2 × font size.': '1.2 × 文字サイズ。',
  'Font size − 2px, for dense data.': '文字サイズ − 2px。密なデータ用。',
  '0.5 × font size.': '0.5 × 文字サイズ。',
  '0.45 × / 0.9 × font size.': '0.45 × / 0.9 × 文字サイズ。',
  'Card padding: 1 × font size.': 'カードの余白：1 × 文字サイズ。',
  'Tabs, segmented controls, app navbars and sidebars from one component. Tabs are native buttons in a tablist: the arrow keys move and select (Left/Right, or Up/Down when vertical), Home/End jump to the ends, and only the active tab is in the Tab order. The active tab is drawn by CSS from aria-selected: no indicator slides, nothing animates, and a hidden bold copy of each label keeps the width the same when the selection moves.':
    'タブ、セグメントコントロール、アプリのナビバー、サイドバーを 1 つのコンポーネントで作れます。タブは tablist 内のネイティブのボタンで、矢印キーで移動と選択（左／右、縦向きでは上／下）、Home/End で端へ移動し、Tab 順に入るのはアクティブなタブだけです。アクティブなタブは aria-selected をもとに CSS で描かれ、スライドするインジケーターもアニメーションもありません。各ラベルの見えない太字のコピーが、選択が移っても幅を変えません。',
  Variants: 'バリエーション',
  'line (underline), pills (filled), segmented (one control, like a switch with several choices) and card (folder tabs joined to the content). Without activeTab a TabBar keeps its own selection; defaultActiveTab sets the first one.':
    'line（下線）、pills（塗り）、segmented（複数の選択肢を持つスイッチのような 1 つのコントロール）、card（内容とつながったフォルダー型のタブ）。activeTab がなければ TabBar が自分で選択を保持し、defaultActiveTab で最初の選択を決めます。',
  'Rounded navbar': '角丸のナビバー',
  'variant="navbar": a floating rounded bar for app navigation, with icons and badges. stacked puts the icons above the labels and fullWidth shares the width, for a bottom bar on phones.':
    'variant="navbar"：アプリのナビゲーション用の浮いた角丸のバーで、アイコンとバッジを置けます。stacked はアイコンをラベルの上に置き、fullWidth は幅を等分します。スマートフォンの下部バーに。',
  'Sidebar and vertical': 'サイドバーと縦向き',
  'variant="sidebar" is a vertical list for a side column, with icons and counts. Any variant can be vertical with orientation="vertical".':
    'variant="sidebar" はサイドカラム用の縦のリストで、アイコンと件数を置けます。どのバリエーションも orientation="vertical" で縦向きにできます。',
  'TabBar props': 'TabBar のプロパティ',
  'The tabs.': 'タブ。',
  'Key of the active tab (controlled).': 'アクティブなタブのキー（制御）。',
  'First active tab when uncontrolled; the first enabled tab by default.':
    '非制御のときの最初のアクティブなタブ。既定は最初の有効なタブ。',
  'Called when a tab is chosen (click or arrow keys).':
    'タブが選ばれたときに呼ばれます（クリックまたは矢印キー）。',
  'Look of the bar.': 'バーの見た目。',
  'Direction; also which arrow keys move.':
    '向き。移動に使う矢印キーも決まります。',
  'Tabs share the full width.': 'タブが全幅を等分します。',
  'Icons above labels.': 'アイコンをラベルの上に。',
  'Name of the tablist.': 'tablist の名前。',
  'Unique key.': '一意のキー。',
  'Tab content (a string also reserves its bold width).':
    'タブの内容（文字列なら太字の幅も確保します）。',
  'Before the label.': 'ラベルの前。',
  'A count or short text after the label.': 'ラベルの後の件数や短い文字。',
  'Cannot be chosen.': '選べません。',
  'Collapsible panels on native <details>. The browser opens and closes them, so toggling never re-renders; single-open mode uses the native name grouping.':
    'ネイティブの <details> による折りたたみパネルです。開閉はブラウザーが行うので、切り替えても再描画されません。1 つだけ開くモードはネイティブの name によるグループを使います。',
  'One open at a time': '1 つずつ開く',
  'Opening a panel closes the others (the default).':
    'パネルを開くと他は閉じます（既定）。',
  'Multiple open, with a disabled panel': '複数を開ける、無効なパネル付き',
  'Accordion props': 'Accordion のプロパティ',
  'The panels.': 'パネル。',
  'Allow several panels open at once.':
    '複数のパネルを同時に開けるようにします。',
  'Panels open on first render.': '最初の描画で開いているパネル。',
  'Called whenever a panel opens or closes.':
    'パネルが開閉するたびに呼ばれます。',
  'Panel header.': 'パネルの見出し。',
  'Panel body.': 'パネルの本体。',
  'Cannot be opened.': '開けません。',
  'A dropdown menu of actions opened from a button. It is a native popover: the browser puts it in the top layer (never clipped by overflow), and closes it on Escape or a click outside. Arrow keys, Home and End move between items.':
    'ボタンから開く操作のドロップダウンメニューです。ネイティブのポップオーバーなので、ブラウザーがトップレイヤーに置き（overflow で切れません）、Escape や外側のクリックで閉じます。矢印キー、Home、End で項目を移動します。',
  'icon and extra (e.g. a shortcut) are optional; danger marks destructive actions.':
    'icon と extra（ショートカットなど）は任意です。danger は破壊的な操作の印です。',
  'Groups and placement': 'グループと位置',
  'Group headings split long menus. placement picks the side; the menu flips when it does not fit.':
    'グループの見出しで長いメニューを区切ります。placement で方向を選び、収まらなければ反対側に回ります。',
  'Menu props': 'Menu のプロパティ',
  'The element that opens the menu, usually a Button. It gets popoverTarget and the aria attributes.':
    'メニューを開く要素。普通は Button で、popoverTarget と aria 属性が付きます。',
  'Items, dividers and group headings.': '項目、区切り線、グループの見出し。',
  "Called with the chosen item's key, after its onClick.":
    '項目の onClick の後、選ばれた項目のキーを引数に呼ばれます。',
  'Preferred side and alignment; flips when it does not fit.':
    '優先する方向と揃え方。収まらなければ反転します。',
  'Extra class on the menu.': 'メニューに付ける追加のクラス。',
  'Unique key, passed to onSelect.': '一意のキー。onSelect に渡されます。',
  'Item text (or group heading).': '項目の文字（またはグループの見出し）。',
  'Icon on the left / text on the right, e.g. a shortcut.':
    '左のアイコン／右の文字（ショートカットなど）。',
  'Not selectable / red, for destructive actions.':
    '選べない／赤（破壊的な操作用）。',
  'Called when the item is chosen.': '項目が選ばれたときに呼ばれます。',
  'A separator line, or a group heading.': '区切り線、またはグループの見出し。',
  'Where the page sits in the hierarchy. A nav with an ordered list; the last item is the current page (aria-current). Separators are decoration, hidden from screen readers.':
    'ページが階層のどこにあるかを示します。nav 内の順序付きリストで、最後の項目が現在のページ（aria-current）です。区切りは装飾なので、スクリーンリーダーからは隠します。',
  Separators: '区切り',
  'Collapsed and back link': '折りたたみと戻るリンク',
  'maxItems keeps the first item and the last ones, with an ellipsis between. variant="back" shows only a link to the parent, for narrow screens and detail pages.':
    'maxItems は最初の項目と最後のいくつかを残し、間を省略記号にします。variant="back" は親へのリンクだけを表示します。狭い画面や詳細ページ向けです。',
  'Breadcrumbs props': 'Breadcrumbs のプロパティ',
  'From the root to the current page.': 'ルートから現在のページまで。',
  'Built-in separator, or any node.': '組み込みの区切り、または任意のノード。',
  'Every level, or only a "‹ parent" link.':
    'すべての階層、または「‹ 親」リンクだけ。',
  'Collapse the middle levels into an ellipsis above this count.':
    'この数を超えたら中間の階層を省略記号にまとめます。',
  'Moves between pages of a list. Native buttons in a nav; the current page is marked with aria-current. The number of buttons stays the same as the page moves, so the control never changes width.':
    'リストのページ間を移動します。nav 内のネイティブのボタンで、現在のページは aria-current で示します。ページが動いてもボタンの数は変わらないので、幅も変わりません。',
  'siblingCount and boundaryCount set how many pages show around the current one and at the ends; simple shows only "page / count".':
    'siblingCount と boundaryCount で現在のページの周りと両端に何ページ表示するかを決めます。simple は「ページ / 総数」だけを表示します。',
  'Pagination props': 'Pagination のプロパティ',
  'Controlled current page, from 1.': '制御の現在のページ（1 から）。',
  'Initial page when uncontrolled.': '非制御のときの最初のページ。',
  'Number of pages (or give total and pageSize).':
    'ページ数（または total と pageSize）。',
  'Item count and page size, to compute pageCount.':
    '項目数と 1 ページの件数。pageCount の計算に使います。',
  'Called with the new page.': '新しいページを引数に呼ばれます。',
  'Pages beside the current one / at each end.':
    '現在のページの横／両端のページ数。',
  'Page buttons, or only "page / count".':
    'ページボタン、または「ページ / 総数」だけ。',
  Overview: '概要',
  'Edit colours for': '編集する配色',
  Light: 'ライト',
  Dark: 'ダーク',
  Accent: 'アクセント',
  'Text on accent': 'アクセント上の文字',
  Page: 'ページ',
  Surface: '面',
  'Muted surface': '控えめな面',
  Border: '枠線',
  Text: '文字',
  'Secondary text': '補助的な文字',
  'Corner radius': '角の丸み',
  Reset: 'リセット',
  Preview: 'プレビュー',
  'Secondary text reads like this.': '補助的な文字はこのように見えます。',
  light: 'ライト',
  dark: 'ダーク',
  'Grey, black and white · grey buttons': 'グレー、黒、白 · グレーのボタン',
  'Neutral zinc · indigo': 'ニュートラルな亜鉛グレー · インディゴ',
  'Slate · sky blue': 'スレート · スカイブルー',
  'Warm stone · emerald': '温かみのあるストーン · エメラルド',
  'Warm stone · orange': '温かみのあるストーン · オレンジ',
  'Neutral zinc · rose': 'ニュートラルな亜鉛グレー · ローズ',
  'Neutral zinc · crimson': 'ニュートラルな亜鉛グレー · クリムゾン',
  'Neutral zinc · violet': 'ニュートラルな亜鉛グレー · バイオレット',
  'Slate · cyan': 'スレート · シアン',
  'Under the hood': '内部の仕組み',
  'Scroll the demo: the counters show what is in the DOM at this moment. The number of rendered rows stays the same wherever you scroll; only which rows they are changes.':
    'デモをスクロールしてみてください。カウンターは今この瞬間 DOM にあるものを示します。どこまでスクロールしても描画される行数は同じで、変わるのはどの行かだけです。',
  'First row in view': '表示中の最初の行',
  'Rows in the DOM': 'DOM 内の行',
  'Cells in the DOM': 'DOM 内のセル',
  'DOM nodes (whole component)': 'DOM ノード（コンポーネント全体）',
  'Cells not rendered': '描画されていないセル',
  'Last count took': '前回の計測時間',
  'Built on': 'ベース',
  Virtualized: '仮想化',
  'Row height': '行の高さ',
  Overscan: 'オーバースキャン',
  Width: '幅',
  'Resize cost': '幅変更のコスト',
  'Column widths': '列幅',
  Filtering: 'フィルター',
  Clipboard: 'クリップボード',
  Hover: 'ホバー',
  'Visible rows': '表示行数',
  Focus: 'フォーカス',
  'Rows (all columns render)': '行（列はすべて描画）',
  '10 rows (library default)': '10 行（ライブラリの既定値）',
  'AutoSizer, from the parent': 'AutoSizer、親から',
  'Widths only; rows keep their DOM': '幅だけ。行の DOM はそのまま',
  'Column widths are stored as shares of the table width (they add up to 1), so the table can be any width and a resize is one state change.':
    '列幅はテーブル幅に対する割合（合計 1）で保持するので、テーブルはどんな幅にもでき、幅の変更は state の変更 1 回です。',
  'A drag is measured from where it started, not from the last move, so clamping at the minimum width never makes the bar drift from the mouse.':
    'ドラッグは直前の移動ではなく開始位置から測るので、最小幅で止まってもバーがマウスからずれません。',
  'Rows that leave the window are unmounted; nothing about a row should live only in its DOM.':
    '画面外に出た行はアンマウントされます。行の情報を DOM だけに持たせてはいけません。',
  'Rows and columns': '行と列',
  'Canvas, 500-row sample': 'Canvas、500 行のサンプル',
  'useDeferredValue: typing stays fast': 'useDeferredValue：入力は軽快なまま',
  'TSV, Excel and Google Sheets': 'TSV、Excel、Google スプレッドシート',
  'The header, the row numbers and the body are three grids. ScrollSync passes one scroll position to all three, so they move together without listening to each other.':
    'ヘッダー、行番号、本体は 3 つのグリッドです。ScrollSync が 1 つのスクロール位置を 3 つすべてに渡すので、互いを監視しなくても一緒に動きます。',
  'Selection is a pair of cell positions (anchor and focus), not a set of DOM nodes, so a range can cover 100,000 rows that are never rendered; copy builds the text from the data.':
    '選択は DOM ノードの集まりではなく、セル位置の組（anchor と focus）なので、描画されていない 100,000 行にも範囲が及びます。コピーはデータから文字を組み立てます。',
  'A paste larger than one cell repeats to fill the selection when it fits a whole number of times, like Excel; anything past the last row or column is dropped.':
    '1 セルより大きい貼り付けは、Excel と同じく選択範囲にちょうど整数回収まるなら繰り返して埋めます。最後の行や列を超えた部分は捨てます。',
  'Column widths come from canvas measureText on at most 500 rows spread through the data: the cost does not grow with the data.':
    '列幅はデータ全体から最大 500 行を選んで canvas の measureText で測ります。コストはデータ量に比例しません。',
  '10 rows, 2 columns per edge': '各端 10 行、2 列',
  'Canvas, sampled rows': 'Canvas、サンプル行',
  'One generated CSS rule': '生成した CSS ルール 1 つ',
  'MultiGrid is four grids: the pinned corner, the pinned header row, the pinned columns and the body. Only the body scrolls both ways; the others follow it on one axis.':
    'MultiGrid は 4 つのグリッドです：固定された角、固定されたヘッダー行、固定列、本体。両方向にスクロールするのは本体だけで、他は 1 軸だけ追従します。',
  'Sorting and filtering produce a list of row indexes (the view); the data array itself is never copied or reordered, and the grid renders only the visible part of the view.':
    '並べ替えとフィルターは行インデックスのリスト（ビュー）を作ります。データ配列そのものはコピーも並べ替えもせず、グリッドはビューの見える部分だけを描画します。',
  'Row hover writes one CSS rule for the hovered row number instead of setting state, so moving the mouse re-renders no cells.':
    '行のホバーは state を設定せず、ホバー中の行番号に対する CSS ルールを 1 つ書くだけなので、マウスを動かしてもセルは再描画されません。',
  'Cells carry data-row; clicks and double-clicks are handled once on the container (event delegation), so no cell has handlers of its own.':
    'セルは data-row を持ち、クリックとダブルクリックはコンテナーでまとめて処理する（イベント委譲）ので、セルごとのハンドラーはありません。',
  'onLoadMore fires when the last rendered row comes within loadMoreThreshold rows of the end; the loader row is part of the grid, so the scrollbar already has room for it.':
    '最後に描画された行が末尾から loadMoreThreshold 行以内に来ると onLoadMore が呼ばれます。読み込み行はグリッドの一部なので、スクロールバーには最初からその分の余地があります。',
  'Options (and group titles)': '選択肢（とグループの見出し）',
  'Measured once from data-size': 'data-size から 1 回だけ測定',
  'Stays in the input': '入力欄に留まる',
  'On the options array': '選択肢の配列に対して',
  'The row height is read once from the CSS variables when the menu opens (font size × line height + padding), so every data-size gets rows that fit, and nothing is measured while scrolling.':
    'メニューを開くときに CSS 変数から行の高さを 1 回読みます（文字サイズ × 行の高さ + 余白）。どの data-size でも合う行になり、スクロール中は何も測りません。',
  'Focus never leaves the input (ARIA combobox): aria-activedescendant points at the highlighted option, and the list scrolls to it by index, not by focusing a DOM node.':
    'フォーカスは入力欄から離れません（ARIA コンボボックス）。aria-activedescendant が強調中の選択肢を指し、リストは DOM ノードにフォーカスするのではなく、インデックスでそこまでスクロールします。',
  'Group titles are rows of the same list, with the same height, so grouping costs nothing extra; the arrow keys move over options only.':
    'グループの見出しは同じリストの同じ高さの行なので、グループ化に追加のコストはかかりません。矢印キーは選択肢の間だけを移動します。',
  'Hover is CSS only; the highlighted option is the one piece of state, so moving with the keys re-renders just the visible rows.':
    'ホバーは CSS だけです。強調中の選択肢が唯一の state なので、キーで動かしても再描画されるのは見えている行だけです。',
  Density: '密度',
  'Density is the room around the text, separate from its size. compact is the default, because data-heavy screens want as much on screen as possible; comfortable and spacious add room, dense and tight take it away, down to 1px of padding in tight. Padding, gaps and the row height of Grid, Excel and Table all follow; virtualized rows are measured again when the attribute changes.':
    '密度は文字の周りの余白で、文字サイズとは独立しています。データの多い画面ではできるだけ多くを表示したいので、既定は compact です。comfortable と spacious は余白を増やし、dense と tight は減らし、tight では余白が 1px になります。余白、間隔、Grid・Excel・Table の行の高さがすべて追従し、属性が変わると仮想化の行の高さも測り直します。',
  'Room around the text for the element and everything inside it: padding, gaps, row heights.':
    '要素とその中すべての、文字の周りの余白：余白、間隔、行の高さ。',
  '0.5 × font size × density.': '0.5 × 文字サイズ × 密度。',
  '0.45 × / 0.9 × font size × density.': '0.45 × / 0.9 × 文字サイズ × 密度。',
  'Card padding: 1 × font size × density.':
    'カードの余白：1 × 文字サイズ × 密度。',
  'Spacing factor: spacious 1.3, comfortable 1, compact 0.75, dense 0.4, tight 0.':
    '余白の係数：spacious 1.3、comfortable 1、compact 0.75、dense 0.4、tight 0。',
  'Spacing steps: the number is the length at comfortable, scaled by the density and never below 1px.':
    '余白の段階：数字は comfortable での長さで、密度に応じて縮み、1px より小さくなりません。',
  'Row height of Grid, Excel and Table: one line of grid text plus padding (26px at md compact).':
    'Grid・Excel・Table の行の高さ：グリッドの文字 1 行と余白（md・compact で 26px）。',
  'Several built-in themes, or a look that is 100% your own: every colour, the corner radius, the sizes and the density are CSS custom properties. Each theme has a light and a dark half, and theme (colour family) and scheme (light, dark or auto) are separate attributes. Switch any of them with one attribute; nothing re-renders. All four attributes also work on any element to style one region.':
    '複数の組み込みテーマ、または 100% 独自の見た目。すべての色、角の丸み、サイズ、密度が CSS カスタムプロパティです。各テーマにはライトとダークの両方があり、theme（色の系統）と scheme（ライト、ダーク、自動）は別々の属性です。どれも属性 1 つで切り替わり、何も再描画されません。4 つの属性はどの要素にも使え、一部の領域だけのスタイルも変えられます。',
  'Themes, sizes & density': 'テーマ、サイズ、密度',
  'Everything on: a full frame (bordered="all"), stripes, a filter under each header, row selection and draggable headers. Drag a header onto another to move the column; drag the edge between two headers to resize.':
    'すべての機能をオン：全罫線（bordered="all"）、ストライプ、各ヘッダー下のフィルター、行選択、ドラッグできるヘッダー。ヘッダーを別のヘッダーへドラッグすると列が移動し、ヘッダー間の境界をドラッグすると幅が変わります。',
  'One header per look: headerStyleList sets, per column, the header text (title), background, color, fontWeight, fontStyle, fontSize, textDecoration and align. rowHeight and headerHeight override the density row height.':
    'ヘッダーごとに異なるスタイル：headerStyleList で列ごとにヘッダーの文字（title）、背景、文字色、太さ（fontWeight）、斜体（fontStyle）、文字サイズ（fontSize）、下線などの装飾（textDecoration）、揃え（align）を指定できます。rowHeight と headerHeight は密度による行の高さを上書きします。',
  'One header per look: headerStyleList sets, per column, the header text (title), background, color, fontWeight, fontStyle, fontSize, textDecoration and a fixed width (otherwise the width fits the content).':
    'ヘッダーごとに異なるスタイル：headerStyleList で列ごとにヘッダーの文字（title）、背景、文字色、太さ（fontWeight）、斜体（fontStyle）、文字サイズ（fontSize）、下線などの装飾（textDecoration）、固定幅（未指定なら内容に合わせた幅）を指定できます。',
  'Milliseconds to wait after the last keystroke before filtering. Auto: 150 from 50,000 rows, 0 below. 0 filters on every keystroke.':
    '最後のキー入力から何ミリ秒待ってフィルターを実行するか。自動：50,000 行以上で 150、それ未満で 0。0 にするとキー入力ごとにフィルターします。',
  'Filter at most once per this many milliseconds while typing, and once more after the last keystroke. Wins over filterDebounce.':
    '入力中はこのミリ秒ごとに最大 1 回フィルターし、最後のキー入力の後にもう 1 回実行します。filterDebounce より優先されます。',
  'Orianna Thomson holding the Shorthand, a ring of word cards':
    '速記原典（単語帳の束）を手にするオリアナ=トムソン',
  'Editable, shown here with 100,000 rows':
    '編集可能。ここでは 100,000 行のデータで実演します',
  'Custom emptyText': 'emptyText をカスタム',
  'No requests yet. Submit one from the form above.':
    '申請はまだありません。上のフォームから送信してください。',
  'The message covers the whole body, not one cell. Without emptyText the built-in text follows the language setting (No data, or No matching rows when a filter hides everything); loading shows the loading text in its place.':
    'メッセージは 1 つのセルではなく本体全体に表示されます。emptyText を指定しない場合、組み込みの文言は言語設定に従います（データがありません。フィルターですべて隠れた場合は一致する行がありません）。loading 中は代わりに読み込み中の文言を表示します。',
  'Text or an icon inside the box, such as a currency, a unit or a search icon. Values like these are short, so the fields can be narrow: six or more fit on one line and the form stays dense yet easy to read.':
    'ボックス内の文字やアイコン（通貨、単位、検索アイコンなど）。こうした値は短いので欄は狭くでき、1 行に 6 つ以上並べても、密度が高いまま読みやすいフォームになります。',
  Qty: '数量',
  'Unit price': '単価',
  Weight: '重量',
  'Temp.': '温度',
  'Lead time': 'リードタイム',
  Yield: '歩留まり',
  Lot: 'ロット',
  pcs: '個',
  days: '日',
};
