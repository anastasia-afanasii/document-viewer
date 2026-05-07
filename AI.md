---
name: document-viewer
description: A WeWeb custom component that renders PDF, images (PNG, JPG, JPEG, GIF, WebP, SVG), CSV, Excel, Word, PowerPoint, JSON, Markdown, and plain-text documents inline with a configurable toolbar, zoom, pagination, and download support. Excel, Word, and PowerPoint use Microsoft Office Online embedded viewer.
keywords: pdf, document, viewer, image, png, jpg, jpeg, gif, webp, svg, csv, excel, xls, xlsx, xlsm, xlsb, ods, word, doc, docx, docm, dotx, dotm, odt, powerpoint, ppt, pptx, pptm, potx, potm, ppsx, ppsm, odp, json, markdown, md, text, txt, log, zoom, pagination, download, file
---

#### Document Viewer

***Purpose:***
The Document Viewer component renders a wide range of document formats directly inside a WeWeb application. It accepts a public file URL, auto-detects (or lets the user specify) the format, and presents a fully styleable toolbar with navigation, zoom, and download controls.

***Features:***
- PDF rendering with page-by-page navigation (pdfjs-dist)
- Image display (PNG, JPG, JPEG, GIF, WebP, SVG)
- CSV rendering as an HTML table (built-in parser)
- Excel (.xls / .xlsx / .xlsm / .xlsb / .ods) viewing via Microsoft Office Online embedded iframe
- Word (.doc / .docx / .docm / .dotx / .dotm / .odt) viewing via Microsoft Office Online embedded iframe
- PowerPoint (.ppt / .pptx / .pptm / .potx / .potm / .ppsx / .ppsm / .odp) viewing via Microsoft Office Online embedded iframe
- JSON display with syntax formatting
- Markdown rendering as HTML (marked)
- Plain text display (TXT, LOG)
- Auto-detection of document type from file extension
- Configurable toolbar with show/hide toggle
- Zoom in / out / reset controls (PDF and Image only)
- Six pagination modes including numeric page buttons with ellipsis
- Three pagination icon styles (chevron, arrow, text labels)
- Custom icon URL overrides for all toolbar buttons
- Download button with configurable label
- Loading spinner with configurable color and size
- Full per-element style control: toolbar, nav buttons, zoom buttons, download button, page counter, numeric page buttons

***Properties:***

Settings:

- `documentUrl`: Text — Public URL of the document to display. Accepted extensions: .pdf, .xls, .xlsx, .xlsm, .xlsb, .csv, .ods, .doc, .docx, .docm, .dotx, .dotm, .odt, .ppt, .pptx, .pptm, .potx, .potm, .ppsx, .ppsm, .odp, .json, .md, .txt, .log, .png, .jpg, .jpeg, .webp, .svg, .gif.
- `documentType`: TextSelect — Force a specific format or leave as `auto` for extension-based detection. Options: auto, pdf, image, csv, excel, json, markdown, word, powerpoint, text.
- `showControls`: OnOff — Show or hide the top toolbar. Default: true.
- `loadingText`: Text — Text shown while the document loads. Default: "Loading document...".
- `spinnerColor`: Color — Color of the loading spinner. Default: #2563eb.
- `spinnerSize`: Number — Diameter of the loading spinner in pixels (16–80). Default: 32.
- `showDownloadButton`: OnOff — Show or hide the Download button in the toolbar. Default: true.
- `showZoom`: OnOff — Show or hide the Zoom In/Out/Reset buttons (PDF and Image only). Default: true.
- `downloadLabel`: Text — Label text inside the Download button. Default: "Download".
- `paginationMode`: TextSelect — Layout of the page navigation controls. Options: arrows (Prev/Next only), arrows-input (Prev + page input + Next), arrows-jumps (First + Prev / Next + Last), full (First + Prev + input + Next + Last), arrows-pages (Prev / numeric buttons / Next), full-pages (First + Prev / numeric buttons / Next + Last).
- `paginationIcon`: TextSelect — Icon style for Prev/Next buttons. Options: chevron, arrow, text.
- `pdfRenderScale`: Number — PDF render quality multiplier (1–4). Higher values produce sharper text and images. Default: 2.5.
- `customPrevIcon`: Text — URL of a PNG/SVG image to replace the built-in Prev button icon.
- `customNextIcon`: Text — URL of a PNG/SVG image to replace the built-in Next button icon.
- `customDownloadIcon`: Text — URL of a PNG/SVG image to replace the built-in Download button icon.
- `customZoomInIcon`: Text — URL of a PNG/SVG image to replace the built-in Zoom In button icon.
- `customZoomOutIcon`: Text — URL of a PNG/SVG image to replace the built-in Zoom Out button icon.
- `resetZoomIcon`: TextSelect — Built-in icon variant for the Reset Zoom button. Options: refresh, home, x. Overridden by `customResetZoomIcon` when set.
- `customResetZoomIcon`: Text — URL of a PNG/SVG image to replace the built-in Reset Zoom button icon.

Style:

- `backgroundColor`: Color — Background color of the entire component area. Default: #f5f5f5.
- `toolbarBg`: Color — Background color of the top toolbar bar. Default: #ffffff.
- `toolbarBorderColor`: Color — Color of the bottom border line of the toolbar. Default: #e5e7eb.
- `navBtnHeight`: Number — Shared height in pixels for all toolbar buttons (20–60). Default: 30.
- `navBtnBg`: Color — Background color of Prev/Next/First/Last nav buttons. Default: #f3f4f6.
- `navBtnColor`: Color — Icon color inside nav buttons. Default: #374151.
- `navBtnBorderColor`: Color — Border color of nav buttons. Default: #d1d5db.
- `navBtnRadius`: Number — Border radius of nav buttons in pixels (0–50). Default: 6.
- `navIconSize`: Number — Icon size inside Prev/Next buttons in pixels (10–40). Default: 16.
- `navBtnPaddingX`: Number — Horizontal padding inside nav buttons in pixels (0–32). Default: 8.
- `pageInfoColor`: Color — Text color of the page counter (e.g. "3 / 100"). Default: #374151.
- `pageInfoFontSize`: Number — Font size of the page counter in pixels (10–24). Default: 13.
- `pageInfoFontFamily`: Text — Font family for the page counter. Leave empty to inherit the system font.
- `navTextColor`: Color — Text color of Prev/Next labels (visible only when paginationIcon = text). Default: #374151.
- `navTextSize`: Number — Font size of Prev/Next labels in pixels (10–24). Default: 13.
- `zoomBtnBg`: Color — Background color of Zoom In/Out/Reset buttons. Default: #f3f4f6.
- `zoomBtnColor`: Color — Icon color inside zoom buttons. Default: #374151.
- `zoomBtnBorderColor`: Color — Border color of zoom buttons. Default: #d1d5db.
- `zoomBtnRadius`: Number — Border radius of zoom buttons in pixels (0–50). Default: 6.
- `zoomIconSize`: Number — Icon size inside zoom buttons in pixels (8–32). Default: 14.
- `zoomBtnPaddingX`: Number — Horizontal padding inside zoom buttons in pixels (0–32). Default: 8.
- `pagesBtnBg`: Color — Background of numeric page buttons (arrows-pages / full-pages modes). Default: #f3f4f6.
- `pagesBtnColor`: Color — Text color of numeric page buttons. Default: #374151.
- `pagesBtnActiveBg`: Color — Background of the currently active numeric page button. Default: #2563eb.
- `pagesBtnActiveColor`: Color — Text color of the currently active numeric page button. Default: #ffffff.
- `pagesBtnRadius`: Number — Border radius of numeric page buttons in pixels (0–50). Default: 6.
- `downloadBtnBg`: Color — Background color of the Download button. Default: #2563eb.
- `downloadBtnColor`: Color — Text and icon color inside the Download button. Default: #ffffff.
- `downloadBtnBorderColor`: Color — Border color of the Download button. Default: #2563eb.
- `downloadBtnRadius`: Number — Border radius of the Download button in pixels (0–50). Default: 6.
- `downloadBtnFontSize`: Number — Font size of the Download button label in pixels (10–24). Also sets the icon size. Default: 13.
- `downloadBtnFontFamily`: Text — Font family for the Download button label. Leave empty to inherit the system font.
- `downloadBtnFontWeight`: TextSelect — Font weight of the Download button label. Options: 400 (Normal), 500 (Medium), 600 (Semi-bold), 700 (Bold). Default: 500.
- `downloadBtnPaddingX`: Number — Horizontal padding inside the Download button in pixels (0–40). Default: 10.
- `codeBg`: Color — Background color of the code block used for JSON and Plain Text viewers. Default: #1e1e2e.
- `codeColor`: Color — Text color inside the JSON and Plain Text code block. Default: #cdd6f4.
- `markdownBg`: Color — Background color of the Markdown content card. Default: #ffffff.
- `markdownColor`: Color — Text color inside the Markdown content area. Default: #111827.

***Events:***

- `loaded`: Triggered when the document finishes loading successfully. Payload: `{ type: "", pages: 0 }`
- `error`: Triggered when document loading fails. Payload: `{ message: "", error: "" }`
- `pageChange`: Triggered when the user navigates to a different PDF page. Payload: `{ page: 1, totalPages: 0 }`
- `download`: Triggered when the download button is clicked. Payload: `{ url: "" }`

***Exposed Actions:***

- `goToPage`: Navigate to a specific PDF page. Args: `pageNumber` (number)
- `nextPage`: Navigate to the next PDF page. No args.
- `prevPage`: Navigate to the previous PDF page. No args.
- `zoomIn`: Increase the zoom level. No args.
- `zoomOut`: Decrease the zoom level. No args.
- `resetZoom`: Reset zoom to the default level. No args.
- `downloadFile`: Programmatically trigger the file download. No args.

***Notes:***
- Excel, Word, and PowerPoint files are rendered via Microsoft Office Online embedded viewer. The document URL must be publicly accessible for Office Online to load it.
- CSV files are parsed and rendered locally as an HTML table.
- Documents must be served from a public URL with proper CORS headers; private or cookie-gated URLs will fail to load.
- Zoom controls are only active for the `pdf` and `image` document types.
- PDF render quality is controlled by `pdfRenderScale` — higher values (up to 4) improve sharpness on HiDPI/Retina screens at the cost of rendering time.
- The `arrows-pages` and `full-pages` pagination modes render numeric page buttons with ellipsis and are recommended for documents with 100+ pages.
