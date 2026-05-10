export default {
  options: { displayAllowedValues: ["flex", "inline-flex"] },
  inherit: { type: "ww-layout" },
  editor: { label: { en: "Document Viewer" }, icon: "document" },

  properties: {
    // ── Document settings ───────────────────────────────────────────────────
    documentUrl: {
      label: { en: "Document URL" },
      type: "Text",
      section: "settings",
      bindable: true,
      defaultValue: "",
      /* wwEditor:start */
      bindingValidation: { type: "string", tooltip: "Direct public file URL" },
      propertyHelp: { tooltip: "Allowed: .pdf, .xls, .xlsx, .xlsm, .xlsb, .csv, .ods, .doc, .docx, .docm, .dotx, .dotm, .odt, .ppt, .pptx, .pptm, .potx, .potm, .ppsx, .ppsm, .odp, .json, .md, .txt, .log, .png, .jpg, .jpeg, .webp, .svg, .gif" },
      /* wwEditor:end */
    },

    documentType: {
      label: { en: "Document Type" },
      type: "TextSelect",
      section: "settings",
      bindable: true,
      defaultValue: "auto",
      options: {
        options: [
          { value: "auto",       label: "Auto-detect" },
          { value: "pdf",        label: "PDF" },
          { value: "image",      label: "Image" },
          { value: "csv",        label: "CSV" },
          { value: "excel",      label: "Excel (.xls / .xlsx / .xlsm / .xlsb / .ods)" },
          { value: "json",       label: "JSON" },
          { value: "markdown",   label: "Markdown (.md)" },
          { value: "word",       label: "Word (.doc / .docx / .docm / .dotx / .dotm / .odt)" },
          { value: "powerpoint", label: "PowerPoint (.ppt / .pptx / .pptm / .potx / .potm / .ppsx / .ppsm / .odp)" },
          { value: "text",       label: "Plain Text" },
        ],
      },
    },

    // ── Toolbar visibility ──────────────────────────────────────────────────
    showControls: {
      label: { en: "Show Toolbar" },
      type: "OnOff",
      section: "settings",
      bindable: true,
      defaultValue: true,
    },

    loadingText: {
      label: { en: "Loading Text" },
      type: "Text",
      section: "settings",
      bindable: true,
      defaultValue: "Loading document...",
      /* wwEditor:start */
      options: { placeholder: "Loading document..." },
      propertyHelp: { tooltip: "Text shown while the document loads." },
      /* wwEditor:end */
    },

    spinnerColor: {
      label: { en: "Spinner Color" },
      type: "Color",
      section: "settings",
      bindable: true,
      defaultValue: "#2563eb",
    },

    spinnerSize: {
      label: { en: "Spinner Size (px)" },
      type: "Number",
      section: "settings",
      bindable: true,
      defaultValue: 32,
      options: { min: 16, max: 80, step: 4, defaultValue: 32 },
      /* wwEditor:start */
      propertyHelp: { tooltip: "Diameter of the loading spinner in pixels." },
      /* wwEditor:end */
    },

    showDownloadButton: {
      label: { en: "Show Download Button" },
      type: "OnOff",
      section: "settings",
      bindable: true,
      defaultValue: true,
    },

    showZoom: {
      label: { en: "Show Zoom Controls" },
      type: "OnOff",
      section: "settings",
      bindable: true,
      defaultValue: true,
      /* wwEditor:start */
      propertyHelp: { tooltip: "Zoom buttons are shown for PDF and Image types only." },
      /* wwEditor:end */
    },

    downloadLabel: {
      label: { en: "Download Button Label" },
      type: "Text",
      section: "settings",
      bindable: true,
      defaultValue: "Download",
      /* wwEditor:start */
      options: { placeholder: "Download" },
      propertyHelp: { tooltip: "Text shown inside the download button." },
      /* wwEditor:end */
    },

    paginationMode: {
      label: { en: "Pagination Mode" },
      type: "TextSelect",
      section: "settings",
      bindable: true,
      defaultValue: "arrows",
      options: {
        options: [
          { value: "arrows",       label: "Prev / Next only" },
          { value: "arrows-input", label: "Prev + input + Next" },
          { value: "arrows-jumps", label: "First + Prev / Next + Last" },
          { value: "full",         label: "First + Prev + input + Next + Last" },
          { value: "arrows-pages", label: "Prev / 1 2 ... 99 100 / Next (numeric)" },
          { value: "full-pages",   label: "First + Prev / 1 2 ... 99 100 / Next + Last (numeric)" },
        ],
      },
      /* wwEditor:start */
      propertyHelp: { tooltip: "arrows-input: type page number directly. arrows-jumps: adds First/Last buttons. arrows-pages / full-pages: numeric page buttons with ellipsis, ideal for large documents (100+ pages)." },
      /* wwEditor:end */
    },

    paginationIcon: {
      label: { en: "Pagination Icon Style" },
      type: "TextSelect",
      section: "settings",
      bindable: true,
      defaultValue: "chevron",
      options: {
        options: [
          { value: "chevron", label: "Chevron" },
          { value: "arrow",   label: "Arrow" },
          { value: "text",    label: "Text (Prev / Next)" },
        ],
      },
      /* wwEditor:start */
      propertyHelp: { tooltip: "Icon style for Prev/Next navigation buttons." },
      /* wwEditor:end */
    },

    pdfRenderScale: {
      label: { en: "PDF Render Quality (scale)" },
      type: "Number",
      section: "settings",
      bindable: true,
      defaultValue: 2.5,
      options: { min: 1, max: 4, step: 0.5, defaultValue: 2.5 },
      /* wwEditor:start */
      propertyHelp: { tooltip: "Higher = sharper PDF text and images. 2.5 is crisp on Retina/HiDPI. 1 = fast, 4 = print quality." },
      /* wwEditor:end */
    },

    // ── Custom icon URLs ────────────────────────────────────────────────────
    customPrevIcon: {
      label: { en: "Custom Prev Icon URL" },
      type: "Text",
      section: "settings",
      bindable: true,
      defaultValue: "",
      /* wwEditor:start */
      options: { placeholder: "https://... (leave empty for built-in)" },
      propertyHelp: { tooltip: "URL to a PNG/SVG image for the Prev button. Leave empty to use the built-in icon." },
      /* wwEditor:end */
    },

    customNextIcon: {
      label: { en: "Custom Next Icon URL" },
      type: "Text",
      section: "settings",
      bindable: true,
      defaultValue: "",
      /* wwEditor:start */
      options: { placeholder: "https://... (leave empty for built-in)" },
      propertyHelp: { tooltip: "URL to a PNG/SVG image for the Next button. Leave empty to use the built-in icon." },
      /* wwEditor:end */
    },

    customDownloadIcon: {
      label: { en: "Custom Download Icon URL" },
      type: "Text",
      section: "settings",
      bindable: true,
      defaultValue: "",
      /* wwEditor:start */
      options: { placeholder: "https://... (leave empty for built-in)" },
      propertyHelp: { tooltip: "URL to a PNG/SVG image for the Download button. Leave empty to use the built-in icon." },
      /* wwEditor:end */
    },

    customZoomInIcon: {
      label: { en: "Custom Zoom In Icon URL" },
      type: "Text",
      section: "settings",
      bindable: true,
      defaultValue: "",
      /* wwEditor:start */
      options: { placeholder: "https://... (leave empty for built-in)" },
      propertyHelp: { tooltip: "URL to a PNG/SVG image for the Zoom In button. Leave empty to use the built-in icon." },
      /* wwEditor:end */
    },

    customZoomOutIcon: {
      label: { en: "Custom Zoom Out Icon URL" },
      type: "Text",
      section: "settings",
      bindable: true,
      defaultValue: "",
      /* wwEditor:start */
      options: { placeholder: "https://... (leave empty for built-in)" },
      propertyHelp: { tooltip: "URL to a PNG/SVG image for the Zoom Out button. Leave empty to use the built-in icon." },
      /* wwEditor:end */
    },

    resetZoomIcon: {
      label: { en: "Reset Zoom Icon Style" },
      type: "TextSelect",
      section: "settings",
      bindable: true,
      defaultValue: "refresh",
      options: {
        options: [
          { value: "refresh", label: "Refresh arrow" },
          { value: "home",    label: "Home / house" },
          { value: "x",      label: "Magnifier with minus" },
        ],
      },
      /* wwEditor:start */
      propertyHelp: { tooltip: "Built-in icon for the Reset Zoom button. Overridden if a Custom Reset Zoom Icon URL is set." },
      /* wwEditor:end */
    },

    customResetZoomIcon: {
      label: { en: "Custom Reset Zoom Icon URL" },
      type: "Text",
      section: "settings",
      bindable: true,
      defaultValue: "",
      /* wwEditor:start */
      options: { placeholder: "https://... (leave empty for built-in)" },
      propertyHelp: { tooltip: "URL to a PNG/SVG image for the Reset Zoom button. When set, overrides the Reset Zoom Icon Style dropdown." },
      /* wwEditor:end */
    },

    // ── Background ──────────────────────────────────────────────────────────
    backgroundColor: {
      label: { en: "Background Color" },
      type: "Color",
      section: "style",
      bindable: true,
      defaultValue: "#f5f5f5",
      /* wwEditor:start */
      propertyHelp: { tooltip: "Background color of the entire component area." },
      /* wwEditor:end */
    },

    // ── Toolbar ─────────────────────────────────────────────────────────────
    toolbarBg: {
      label: { en: "Toolbar Background" },
      type: "Color",
      section: "style",
      bindable: true,
      defaultValue: "#ffffff",
      /* wwEditor:start */
      propertyHelp: { tooltip: "Background color of the top toolbar bar." },
      /* wwEditor:end */
    },

    toolbarBorderColor: {
      label: { en: "Toolbar Border Color" },
      type: "Color",
      section: "style",
      bindable: true,
      defaultValue: "#e5e7eb",
      /* wwEditor:start */
      propertyHelp: { tooltip: "Color of the bottom border line of the toolbar." },
      /* wwEditor:end */
    },

    // ── All toolbar buttons: shared height ──────────────────────────────────
    navBtnHeight: {
      label: { en: "Toolbar Button Height (px)" },
      type: "Number",
      section: "style",
      bindable: true,
      defaultValue: 30,
      options: { min: 20, max: 60, step: 2, defaultValue: 30 },
      /* wwEditor:start */
      propertyHelp: { tooltip: "Sets the same height for all toolbar buttons." },
      /* wwEditor:end */
    },

    // ── Nav (Prev/Next) buttons ─────────────────────────────────────────────
    navBtnBg: {
      label: { en: "Nav Button Background" },
      type: "Color",
      section: "style",
      bindable: true,
      defaultValue: "#f3f4f6",
      /* wwEditor:start */
      propertyHelp: { tooltip: "Background color of Prev/Next/First/Last nav buttons." },
      /* wwEditor:end */
    },

    navBtnColor: {
      label: { en: "Nav Button Icon Color" },
      type: "Color",
      section: "style",
      bindable: true,
      defaultValue: "#374151",
      /* wwEditor:start */
      propertyHelp: { tooltip: "Icon/arrow color inside nav buttons." },
      /* wwEditor:end */
    },

    navBtnBorderColor: {
      label: { en: "Nav Button Border Color" },
      type: "Color",
      section: "style",
      bindable: true,
      defaultValue: "#d1d5db",
      /* wwEditor:start */
      propertyHelp: { tooltip: "Border color of nav buttons." },
      /* wwEditor:end */
    },

    navBtnRadius: {
      label: { en: "Nav Button Border Radius (px)" },
      type: "Number",
      section: "style",
      bindable: true,
      defaultValue: 6,
      options: { min: 0, max: 50, step: 1, defaultValue: 6 },
      /* wwEditor:start */
      propertyHelp: { tooltip: "Border radius of Prev/Next/First/Last buttons." },
      /* wwEditor:end */
    },

    navIconSize: {
      label: { en: "Nav Button Icon Size (px)" },
      type: "Number",
      section: "style",
      bindable: true,
      defaultValue: 16,
      options: { min: 10, max: 40, step: 1, defaultValue: 16 },
      /* wwEditor:start */
      propertyHelp: { tooltip: "Size of the icon inside Prev/Next buttons." },
      /* wwEditor:end */
    },

    navBtnPaddingX: {
      label: { en: "Nav Button Horizontal Padding (px)" },
      type: "Number",
      section: "style",
      bindable: true,
      defaultValue: 8,
      options: { min: 0, max: 32, step: 1, defaultValue: 8 },
      /* wwEditor:start */
      propertyHelp: { tooltip: "Horizontal padding inside the Prev/Next/First/Last buttons." },
      /* wwEditor:end */
    },

    // ── Page counter "X / Y" ────────────────────────────────────────────────
    pageInfoColor: {
      label: { en: "Page Counter Text Color" },
      type: "Color",
      section: "style",
      bindable: true,
      defaultValue: "#374151",
      /* wwEditor:start */
      propertyHelp: { tooltip: "Text color of the page counter (e.g. \"3 / 100\")." },
      /* wwEditor:end */
    },

    pageInfoFontSize: {
      label: { en: "Page Counter Font Size (px)" },
      type: "Number",
      section: "style",
      bindable: true,
      defaultValue: 13,
      options: { min: 10, max: 24, step: 1, defaultValue: 13 },
      /* wwEditor:start */
      propertyHelp: { tooltip: "Font size of the page counter (X / Y text)." },
      /* wwEditor:end */
    },

    pageInfoFontFamily: {
      label: { en: "Page Counter Font Family" },
      type: "Text",
      section: "style",
      bindable: true,
      defaultValue: "",
      /* wwEditor:start */
      options: { placeholder: "Inter, sans-serif" },
      propertyHelp: { tooltip: "Font family for the page counter. Leave empty to inherit the system font." },
      /* wwEditor:end */
    },

    // ── Prev/Next label text (only visible when Pagination Icon Style = Text) ─
    navTextColor: {
      label: { en: "Prev/Next Label Color" },
      type: "Color",
      section: "style",
      bindable: true,
      defaultValue: "#374151",
      /* wwEditor:start */
      propertyHelp: { tooltip: "Text color of Prev/Next labels (only visible when Pagination Icon Style = Text)." },
      /* wwEditor:end */
    },

    navTextSize: {
      label: { en: "Prev/Next Label Font Size (px)" },
      type: "Number",
      section: "style",
      bindable: true,
      defaultValue: 13,
      options: { min: 10, max: 24, step: 1, defaultValue: 13 },
      /* wwEditor:start */
      propertyHelp: { tooltip: "Font size of the Prev/Next labels (only visible when Pagination Icon Style = Text)." },
      /* wwEditor:end */
    },

    // ── Zoom buttons ────────────────────────────────────────────────────────
    zoomBtnBg: {
      label: { en: "Zoom Button Background" },
      type: "Color",
      section: "style",
      bindable: true,
      defaultValue: "#f3f4f6",
      /* wwEditor:start */
      propertyHelp: { tooltip: "Background color of Zoom In/Out/Reset buttons." },
      /* wwEditor:end */
    },

    zoomBtnColor: {
      label: { en: "Zoom Button Icon Color" },
      type: "Color",
      section: "style",
      bindable: true,
      defaultValue: "#374151",
      /* wwEditor:start */
      propertyHelp: { tooltip: "Icon color inside zoom buttons." },
      /* wwEditor:end */
    },

    zoomBtnBorderColor: {
      label: { en: "Zoom Button Border Color" },
      type: "Color",
      section: "style",
      bindable: true,
      defaultValue: "#d1d5db",
      /* wwEditor:start */
      propertyHelp: { tooltip: "Border color of zoom buttons." },
      /* wwEditor:end */
    },

    zoomBtnRadius: {
      label: { en: "Zoom Button Border Radius (px)" },
      type: "Number",
      section: "style",
      bindable: true,
      defaultValue: 6,
      options: { min: 0, max: 50, step: 1, defaultValue: 6 },
      /* wwEditor:start */
      propertyHelp: { tooltip: "Border radius of Zoom In/Out/Reset buttons." },
      /* wwEditor:end */
    },

    zoomIconSize: {
      label: { en: "Zoom Icon Size (px)" },
      type: "Number",
      section: "style",
      bindable: true,
      defaultValue: 14,
      options: { min: 8, max: 32, step: 1, defaultValue: 14 },
      /* wwEditor:start */
      propertyHelp: { tooltip: "Size of the icon inside zoom buttons." },
      /* wwEditor:end */
    },

    zoomBtnPaddingX: {
      label: { en: "Zoom Button Horizontal Padding (px)" },
      type: "Number",
      section: "style",
      bindable: true,
      defaultValue: 8,
      options: { min: 0, max: 32, step: 1, defaultValue: 8 },
      /* wwEditor:start */
      propertyHelp: { tooltip: "Horizontal padding inside the Zoom In/Out/Reset buttons." },
      /* wwEditor:end */
    },

    // ── Numeric page buttons (arrows-pages / full-pages modes) ──────────────
    pagesBtnBg: {
      label: { en: "Page Number Button Background" },
      type: "Color",
      section: "style",
      bindable: true,
      defaultValue: "#f3f4f6",
      /* wwEditor:start */
      propertyHelp: { tooltip: "Background of numeric page buttons (arrows-pages / full-pages mode)." },
      /* wwEditor:end */
    },

    pagesBtnColor: {
      label: { en: "Page Number Button Text Color" },
      type: "Color",
      section: "style",
      bindable: true,
      defaultValue: "#374151",
      /* wwEditor:start */
      propertyHelp: { tooltip: "Text color of numeric page buttons." },
      /* wwEditor:end */
    },

    pagesBtnActiveBg: {
      label: { en: "Active Page Button Background" },
      type: "Color",
      section: "style",
      bindable: true,
      defaultValue: "#2563eb",
      /* wwEditor:start */
      propertyHelp: { tooltip: "Background of the currently active page button." },
      /* wwEditor:end */
    },

    pagesBtnActiveColor: {
      label: { en: "Active Page Button Text Color" },
      type: "Color",
      section: "style",
      bindable: true,
      defaultValue: "#ffffff",
      /* wwEditor:start */
      propertyHelp: { tooltip: "Text color of the currently active page button." },
      /* wwEditor:end */
    },

    pagesBtnRadius: {
      label: { en: "Page Number Button Border Radius (px)" },
      type: "Number",
      section: "style",
      bindable: true,
      defaultValue: 6,
      options: { min: 0, max: 50, step: 1, defaultValue: 6 },
      /* wwEditor:start */
      propertyHelp: { tooltip: "Border radius of numeric page buttons." },
      /* wwEditor:end */
    },

    // ── Download button ────────────────────────────────────────────────────────────
    downloadBtnBg: {
      label: { en: "Download Button Background" },
      type: "Color",
      section: "style",
      bindable: true,
      defaultValue: "#2563eb",
      /* wwEditor:start */
      propertyHelp: { tooltip: "Background color of the Download button." },
      /* wwEditor:end */
    },

    downloadBtnColor: {
      label: { en: "Download Button Text / Icon Color" },
      type: "Color",
      section: "style",
      bindable: true,
      defaultValue: "#ffffff",
      /* wwEditor:start */
      propertyHelp: { tooltip: "Text and icon color inside the Download button." },
      /* wwEditor:end */
    },

    downloadBtnBorderColor: {
      label: { en: "Download Button Border Color" },
      type: "Color",
      section: "style",
      bindable: true,
      defaultValue: "#2563eb",
      /* wwEditor:start */
      propertyHelp: { tooltip: "Border color of the Download button." },
      /* wwEditor:end */
    },

    downloadBtnRadius: {
      label: { en: "Download Button Border Radius (px)" },
      type: "Number",
      section: "style",
      bindable: true,
      defaultValue: 6,
      options: { min: 0, max: 50, step: 1, defaultValue: 6 },
      /* wwEditor:start */
      propertyHelp: { tooltip: "Border radius of the Download button." },
      /* wwEditor:end */
    },

    downloadBtnFontSize: {
      label: { en: "Download Button Font Size (px)" },
      type: "Number",
      section: "style",
      bindable: true,
      defaultValue: 13,
      options: { min: 10, max: 24, step: 1, defaultValue: 13 },
      /* wwEditor:start */
      propertyHelp: { tooltip: "Font size of the Download button label. Also determines the icon size." },
      /* wwEditor:end */
    },

    downloadBtnFontFamily: {
      label: { en: "Download Button Font Family" },
      type: "Text",
      section: "style",
      bindable: true,
      defaultValue: "",
      /* wwEditor:start */
      options: { placeholder: "Inter, sans-serif" },
      propertyHelp: { tooltip: "Font family for the Download button. Leave empty to inherit the system font." },
      /* wwEditor:end */
    },

    downloadBtnFontWeight: {
      label: { en: "Download Button Font Weight" },
      type: "TextSelect",
      section: "style",
      bindable: true,
      defaultValue: "500",
      options: {
        options: [
          { value: "400", label: "Normal (400)" },
          { value: "500", label: "Medium (500)" },
          { value: "600", label: "Semi-bold (600)" },
          { value: "700", label: "Bold (700)" },
        ],
      },
    },

    downloadBtnPaddingX: {
      label: { en: "Download Button Horizontal Padding (px)" },
      type: "Number",
      section: "style",
      bindable: true,
      defaultValue: 10,
      options: { min: 0, max: 40, step: 1, defaultValue: 10 },
      /* wwEditor:start */
      propertyHelp: { tooltip: "Horizontal padding inside the Download button." },
      /* wwEditor:end */
    },

    // ── Code viewer (JSON / Plain Text) ─────────────────────────────────────
    codeBg: {
      label: { en: "Code Background Color" },
      type: "Color",
      section: "style",
      bindable: true,
      defaultValue: "#1e1e2e",
      /* wwEditor:start */
      propertyHelp: { tooltip: "Background color of the code block used for JSON and Plain Text viewers." },
      /* wwEditor:end */
    },

    codeColor: {
      label: { en: "Code Text Color" },
      type: "Color",
      section: "style",
      bindable: true,
      defaultValue: "#cdd6f4",
      /* wwEditor:start */
      propertyHelp: { tooltip: "Text color inside the JSON and Plain Text code block." },
      /* wwEditor:end */
    },

    // ── Markdown viewer ─────────────────────────────────────────────────────
    markdownBg: {
      label: { en: "Markdown Background Color" },
      type: "Color",
      section: "style",
      bindable: true,
      defaultValue: "#ffffff",
      /* wwEditor:start */
      propertyHelp: { tooltip: "Background color of the Markdown content card." },
      /* wwEditor:end */
    },

    markdownColor: {
      label: { en: "Markdown Text Color" },
      type: "Color",
      section: "style",
      bindable: true,
      defaultValue: "#111827",
      /* wwEditor:start */
      propertyHelp: { tooltip: "Text color inside the Markdown content area." },
      /* wwEditor:end */
    },

  },

  triggerEvents: [
    { name: "loaded",     label: { en: "On loaded" },             event: { type: "", pages: 0 } },
    { name: "error",      label: { en: "On error" },              event: { message: "", error: "" } },
    { name: "pageChange", label: { en: "On PDF page change" },    event: { page: 1, totalPages: 0 } },
    { name: "download",   label: { en: "On download" },           event: { url: "" } },
  ],

  actions: [
    { action: "goToPage",        label: { en: "Go to PDF page" },      args: [{ name: "pageNumber", type: "number", label: { en: "Page number" } }] },
    { action: "nextPage",        label: { en: "Next PDF page" } },
    { action: "prevPage",        label: { en: "Previous PDF page" } },
    { action: "zoomIn",          label: { en: "Zoom in" } },
    { action: "zoomOut",         label: { en: "Zoom out" } },
    { action: "resetZoom",       label: { en: "Reset zoom" } },
    { action: "downloadFile",    label: { en: "Download file" } },
  ],
};