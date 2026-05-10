# Document Viewer — WeWeb Custom Component

Inline document viewer for [WeWeb](https://www.weweb.io/) — renders **PDF, images, CSV, Excel, Word, PowerPoint, JSON, Markdown, and plain text** from a single public URL.

## Supported formats

| Format | Extensions | Renderer |
|---|---|---|
| PDF | `.pdf` | [pdfjs-dist](https://www.npmjs.com/package/pdfjs-dist) (page-by-page) |
| Image | `.png`, `.jpg`, `.jpeg`, `.gif`, `.webp`, `.svg` | Native `<img>` |
| CSV | `.csv` | Built-in parser → HTML table |
| Excel | `.xls`, `.xlsx`, `.xlsm`, `.xlsb`, `.ods` | Microsoft Office Online iframe |
| Word | `.doc`, `.docx`, `.docm`, `.dotx`, `.dotm`, `.odt` | Microsoft Office Online iframe |
| PowerPoint | `.ppt`, `.pptx`, `.pptm`, `.potx`, `.potm`, `.ppsx`, `.ppsm`, `.odp` | Microsoft Office Online iframe |
| JSON | `.json` | Pretty-printed code block |
| Markdown | `.md` | [marked](https://www.npmjs.com/package/marked) → sanitized HTML |
| Plain text | `.txt`, `.log` | Code block |

## Features

- Auto-detection from file extension, or force a specific type
- Six pagination modes for PDF (Prev/Next, with input, with First/Last, numeric pages with ellipsis)
- Three pagination icon styles: chevron, arrow, text labels
- Custom icon URL overrides for every toolbar button
- Configurable PDF render quality (1–4× scale, sharp on Retina/HiDPI)
- Zoom in / out / reset for PDF and images
- Configurable download button
- Full per-element style control: toolbar, nav buttons, zoom buttons, download button, page counter, numeric page buttons, code/markdown viewers
- Show/hide toggle for the entire toolbar, the download button, the zoom buttons
- Loading spinner with configurable color and size
- Trigger events: `loaded`, `error`, `pageChange`, `download`
- Exposed actions: `goToPage`, `nextPage`, `prevPage`, `zoomIn`, `zoomOut`, `resetZoom`, `downloadFile`

## Installation in WeWeb

1. Open your WeWeb project → **Editor → Custom code → Add custom element**.
2. Upload (or paste) these files:
   - [`ww-config.js`](./ww-config.js)
   - [`src/wwElement.vue`](./src/wwElement.vue)
   - [`AI.md`](./AI.md)
   - [`package.json`](./package.json) (lists the npm dependencies WeWeb will install)
3. The component depends on:
   - `pdfjs-dist@5.6.205` — PDF rendering (version pinned to match WeWeb's NPM plugin)
   - `marked@17.0.5` — Markdown → HTML
4. Drop the **Document Viewer** element onto a page and configure from the right panel.

## Quick example

- `Document URL` = `https://your-storage.example.com/contract.pdf`
- `Document Type` = `auto` (detects PDF from `.pdf` extension)
- `Pagination Mode` = `arrows-pages` for documents with 100+ pages
- `Show Download Button` = ON

## Notes & limitations

- Documents must be served from a **public URL with proper CORS headers**. Private or cookie-gated URLs will fail to load.
- Excel / Word / PowerPoint files are rendered through Microsoft Office Online — the file URL must be reachable by Office Online's servers.
- CSV parsing is local; very large CSV files (millions of rows) may render slowly.

## Properties / Events / Actions

The full list of properties, default values, events and actions is in [`AI.md`](./AI.md) — also the WeWeb AI assistant's reference for this component.

## Architecture & contributing

See [`CLAUDE.md`](./CLAUDE.md) for the architecture guide.

## License

MIT — see [`LICENSE`](./LICENSE).
