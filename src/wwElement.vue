<template>
  <div ref="viewerEl" class="document-viewer" :style="containerStyle">

    <!-- ══ TOOLBAR TOP ══ -->
    <div v-if="showControlsValue && !isLoading && !error" class="viewer-toolbar" :style="toolbarStyle">

      <!-- PDF: Pagination controls -->
      <div v-if="resolvedType === 'pdf' && totalPages > 0" class="toolbar-group">

      <!-- FIRST page (modes: jumps / full / full-pages) -->
        <button
          v-if="paginationMode === 'arrows-jumps' || paginationMode === 'full' || paginationMode === 'full-pages'"
          class="ctrl-btn ctrl-btn--nav"
          :style="currentPage <= 1 ? navBtnDisabledStyle : navBtnStyle"
          :disabled="currentPage <= 1"
          @click="goToPage(1)"
          title="First page"
        >
          <span v-html="firstPageIcon" class="ctrl-icon"></span>
        </button>

        <!-- PREV -->
        <button
          class="ctrl-btn ctrl-btn--nav"
          :style="currentPage <= 1 ? navBtnDisabledStyle : navBtnStyle"
          :disabled="currentPage <= 1"
          @click="prevPage"
          title="Previous page"
        >
          <img v-if="customPrevIcon" :src="customPrevIcon" :style="navIconImgStyle" alt="prev" />
          <span v-else-if="paginationIcon === 'chevron'" v-html="chevronLeft" class="ctrl-icon"></span>
          <span v-else-if="paginationIcon === 'arrow'" v-html="arrowLeft" class="ctrl-icon"></span>
          <span v-else-if="paginationIcon === 'text'" class="ctrl-label" :style="navTextStyle">Prev</span>
          <span v-else v-html="chevronLeft" class="ctrl-icon"></span>
        </button>

        <!-- Page counter OR input OR numeric pages -->
        <!-- arrows / arrows-jumps: simple X / Y counter -->
        <span v-if="paginationMode === 'arrows' || paginationMode === 'arrows-jumps'" class="page-info" :style="pageInfoStyle">
          {{ currentPage }} / {{ totalPages }}
        </span>
        <!-- arrows-input / full: typed input -->
        <span v-else-if="paginationMode === 'arrows-input' || paginationMode === 'full'" class="page-input-wrap">
          <input
            class="page-input"
            :style="pageInputStyle"
            type="number"
            :min="1"
            :max="totalPages"
            :value="currentPage"
            @change="onPageInputChange"
            @keydown.enter="onPageInputChange"
            title="Go to page"
          />
          <span class="page-info" :style="pageInfoStyle"> / {{ totalPages }}</span>
        </span>
        <!-- arrows-pages / full-pages: numeric page buttons with ellipsis -->
        <span v-else class="page-numbers-wrap">
          <template v-for="(item, idx) in visiblePages" :key="`pg-${idx}`">
            <span v-if="item === null" class="page-ellipsis" :style="pageInfoStyle">…</span>
            <button
              v-else
              class="ctrl-btn ctrl-btn--page"
              :style="item === currentPage ? pagesActiveBtnStyle : pagesBtnStyle"
              @click="goToPage(item)"
              :title="`Page ${item}`"
            >{{ item }}</button>
          </template>
        </span>

        <!-- NEXT -->
        <button
          class="ctrl-btn ctrl-btn--nav"
          :style="currentPage >= totalPages ? navBtnDisabledStyle : navBtnStyle"
          :disabled="currentPage >= totalPages"
          @click="nextPage"
          title="Next page"
        >
          <img v-if="customNextIcon" :src="customNextIcon" :style="navIconImgStyle" alt="next" />
          <span v-else-if="paginationIcon === 'chevron'" v-html="chevronRight" class="ctrl-icon"></span>
          <span v-else-if="paginationIcon === 'arrow'" v-html="arrowRight" class="ctrl-icon"></span>
          <span v-else-if="paginationIcon === 'text'" class="ctrl-label" :style="navTextStyle">Next</span>
          <span v-else v-html="chevronRight" class="ctrl-icon"></span>
        </button>

        <!-- LAST page (modes: jumps / full / full-pages) -->
        <button
          v-if="paginationMode === 'arrows-jumps' || paginationMode === 'full' || paginationMode === 'full-pages'"
          class="ctrl-btn ctrl-btn--nav"
          :style="currentPage >= totalPages ? navBtnDisabledStyle : navBtnStyle"
          :disabled="currentPage >= totalPages"
          @click="goToPage(totalPages)"
          title="Last page"
        >
          <span v-html="lastPageIcon" class="ctrl-icon"></span>
        </button>

      </div>

      <!-- PDF + Image: Zoom -->
      <div v-if="(resolvedType === 'pdf' || resolvedType === 'image') && showZoom" class="toolbar-group">
        <button class="ctrl-btn" :style="zoomBtnStyle" @click="zoomOut" :disabled="zoomLevel <= minZoom" title="Zoom out">
          <img v-if="customZoomOutIcon" :src="customZoomOutIcon" :style="zoomIconImgStyle" alt="zoom out" />
          <svg v-else :width="zoomIconSize" :height="zoomIconSize" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/></svg>
        </button>
        <button class="ctrl-btn" :style="zoomBtnStyle" @click="zoomIn" :disabled="zoomLevel >= maxZoom" title="Zoom in">
          <img v-if="customZoomInIcon" :src="customZoomInIcon" :style="zoomIconImgStyle" alt="zoom in" />
          <svg v-else :width="zoomIconSize" :height="zoomIconSize" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        </button>
        <!-- Reset zoom: cursor:auto (not not-allowed) when already at 1 -->
        <button
          class="ctrl-btn"
          :style="resetZoomBtnStyle"
          @click="zoomLevel !== 1 && resetZoom()"
          :title="zoomLevel !== 1 ? 'Reset zoom' : 'Already at default zoom'"
        >
          <img v-if="customResetZoomIcon" :src="customResetZoomIcon" :style="zoomIconImgStyle" alt="reset zoom" />
          <span v-else-if="resetZoomIcon === 'refresh'" v-html="resetIconRefresh" class="ctrl-icon"></span>
          <span v-else-if="resetZoomIcon === 'home'" v-html="resetIconHome" class="ctrl-icon"></span>
          <span v-else-if="resetZoomIcon === 'x'" v-html="resetIconX" class="ctrl-icon"></span>
          <span v-else v-html="resetIconRefresh" class="ctrl-icon"></span>
        </button>
      </div>

      <div class="toolbar-spacer"></div>

      <!-- Download -->
      <button
        v-if="showDownloadButtonValue && documentUrl"
        class="ctrl-btn ctrl-btn--download"
        :style="downloadBtnStyle"
        @click="downloadFile"
        title="Download file"
      >
        <img v-if="customDownloadIcon" :src="customDownloadIcon" :style="downloadIconImgStyle" alt="download" />
        <svg v-else :width="downloadIconSize" :height="downloadIconSize" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="7 10 12 15 17 10"/>
          <line x1="12" y1="15" x2="12" y2="3"/>
        </svg>
        <span :style="downloadBtnTextStyle">{{ downloadLabel }}</span>
      </button>
    </div>

    <!-- ══ LOADING ══ -->
    <div v-if="isLoading" class="state-box">
      <div class="spinner" :style="spinnerStyle"></div>
      <div class="state-text" :style="loadingTextStyle">{{ loadingText }}</div>
    </div>

    <!-- ══ ERROR ══ -->
    <div v-else-if="error" class="state-box error-box">
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="1.5">
        <circle cx="12" cy="12" r="10"/>
        <line x1="12" y1="8" x2="12" y2="12"/>
        <line x1="12" y1="16" x2="12.01" y2="16"/>
      </svg>
      <div class="state-title">Could not preview file</div>
      <div class="state-text">{{ error }}</div>
      <button v-if="documentUrl" class="fallback-download-btn" @click="downloadFile">Download file</button>
    </div>

    <!-- ══ CONTENT ══ -->
    <template v-else>
      <div class="viewer-body">

        <!-- PDF -->
        <div v-if="resolvedType === 'pdf'" class="pdf-wrap">
          <canvas ref="pdfCanvas" class="pdf-canvas" :style="pdfCanvasStyle"></canvas>
        </div>

        <!-- IMAGE -->
        <div v-else-if="resolvedType === 'image'" class="image-wrap">
          <img
            :src="documentUrl"
            alt="Document preview"
            class="image-preview"
            :style="{ transform: `scale(${zoomLevel})`, transformOrigin: 'top center' }"
            @load="onImageLoaded"
            @error="onImageError"
          />
        </div>

        <!-- CSV (local table) -->
        <div v-else-if="resolvedType === 'csv'" class="spreadsheet-outer">
          <div v-if="csvRows.length" class="spreadsheet-scroll">
            <table class="spreadsheet-table">
              <thead>
                <tr class="col-header-row">
                  <th class="row-num-cell row-num-header"></th>
                  <th
                    v-for="(_, ci) in csvRows[0]"
                    :key="`ch-${ci}`"
                    class="col-letter-cell"
                  >{{ colLetter(ci) }}</th>
                </tr>
                <tr class="frozen-header-row">
                  <td class="row-num-cell">1</td>
                  <td
                    v-for="(cell, ci) in csvRows[0]"
                    :key="`fh-${ci}`"
                    class="header-cell"
                    :title="String(cell ?? '')"
                  >{{ cell }}</td>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="(row, ri) in csvRows.slice(1)"
                  :key="`row-${ri}`"
                  :class="ri % 2 === 0 ? 'row-even' : 'row-odd'"
                >
                  <td class="row-num-cell">{{ ri + 2 }}</td>
                  <td
                    v-for="(cell, ci) in row"
                    :key="`cell-${ri}-${ci}`"
                    class="data-cell"
                    :title="String(cell ?? '')"
                  >{{ cell }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div v-else class="state-box">
            <div class="state-title">Empty sheet</div>
            <div class="state-text">No data found in this CSV file.</div>
          </div>
        </div>

        <!-- JSON -->
        <div v-else-if="resolvedType === 'json'" class="text-scroll">
          <pre class="code-block" :style="codeBlockStyle">{{ jsonText }}</pre>
        </div>

        <!-- MARKDOWN -->
        <div v-else-if="resolvedType === 'markdown'" class="markdown-scroll">
          <div class="markdown-wrap" :style="markdownStyle" v-html="markdownHtml"></div>
        </div>

        <!-- OFFICE ONLINE: Excel / Word / PowerPoint -->
        <div v-else-if="resolvedType === 'excel' || resolvedType === 'word' || resolvedType === 'powerpoint'" class="iframe-outer">
          <iframe
            v-if="onlineViewerUrl"
            :src="onlineViewerUrl"
            class="online-viewer-frame"
            frameborder="0"
            allowfullscreen
            @load="onIframeLoad"
          ></iframe>
          <div v-if="iframeLoading" class="iframe-loading-overlay" :style="containerStyle">
            <div class="spinner" :style="spinnerStyle"></div>
            <div class="state-text" :style="loadingTextStyle">{{ loadingText }}</div>
          </div>
        </div>

        <!-- TEXT -->
        <div v-else-if="resolvedType === 'text'" class="text-scroll">
          <pre class="code-block" :style="codeBlockStyle">{{ textContent }}</pre>
        </div>

        <!-- UNSUPPORTED -->
        <div v-else class="state-box">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="1.2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
          </svg>
          <div class="state-title">Preview not available</div>
          <div class="state-text">This file type cannot be previewed in-browser.</div>
          <button v-if="documentUrl" class="fallback-download-btn" @click="downloadFile">Download file</button>
        </div>

      </div>
    </template>
  </div>
</template>

<script>
import { ref, shallowRef, computed, watch, nextTick, onMounted, onBeforeUnmount } from "vue";
// Local imports — bundled with the component via package.json dependencies.
// Versions match WeWeb NPM plugin to avoid conflicts.
import * as _MARKED_MOD from "marked";
import * as _PDFJS_MOD from "pdfjs-dist";

// ── SVG icons ─────────────────────────────────────────────────────────────────
const ICONS = {
  chevronLeft:  `<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path fill-rule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/></svg>`,
  chevronRight: `<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path fill-rule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/></svg>`,
  arrowLeft:    `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
  arrowRight:   `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
};


export default {
  props: {
    content:       { type: Object, required: true },
    uid:           { type: String, required: true },
    wwEditorState: { type: Object, required: false, default: () => ({ isEditing: false }) },
  },
  emits: ["trigger-event"],
  setup(props, { emit, expose }) {

    // ── Content props ──────────────────────────────────────────────────────────
    // p()  — for strings, booleans & colors  (0 / "" are valid values → use ??)
    // pN() — for numeric sizes/radii/padding  (0 means "not set" → use || to fall back)
    const p  = (key, fallback) => computed(() => props.content?.[key] ?? fallback);
    const pN = (key, fallback) => computed(() => props.content?.[key] || fallback);

    // ── Root element ref (for IntersectionObserver) ────────────────────────────
    const viewerEl = ref(null);

    const documentUrl          = p("documentUrl", "");
    const documentType         = p("documentType", "auto");
    const backgroundColorValue = p("backgroundColor", "#f5f5f5");
    const showControlsValue       = computed(() => props.content?.showControls !== false);
    const showDownloadButtonValue = computed(() => props.content?.showDownloadButton !== false);
    const showZoom                = computed(() => props.content?.showZoom !== false);
    const downloadLabel           = p("downloadLabel", "Download");
    const paginationIcon          = p("paginationIcon", "chevron");
    const paginationMode          = p("paginationMode", "arrows");
    const resetZoomIcon           = p("resetZoomIcon", "refresh");
    const customResetZoomIcon     = p("customResetZoomIcon", "");

    // Custom icon URLs
    const customPrevIcon          = p("customPrevIcon", "");
    const customNextIcon          = p("customNextIcon", "");
    const customDownloadIcon      = p("customDownloadIcon", "");
    const customZoomInIcon        = p("customZoomInIcon", "");
    const customZoomOutIcon       = p("customZoomOutIcon", "");

    // Loading state customization
    const loadingText             = p("loadingText", "Loading document...");
    const spinnerColor            = p("spinnerColor", "#2563eb");
    const spinnerSize             = pN("spinnerSize", 32);

    // Toolbar styling
    const toolbarBg               = p("toolbarBg", "#ffffff");
    const toolbarBorderColor      = p("toolbarBorderColor", "#e5e7eb");

    // Nav button styling
    const navBtnBg                = p("navBtnBg", "#f3f4f6");
    const navBtnColor             = p("navBtnColor", "#374151");
    const navBtnBorderColor       = p("navBtnBorderColor", "#d1d5db");
    const navBtnRadius            = pN("navBtnRadius", 6);
    const navBtnHeight            = pN("navBtnHeight", 30);
    const navBtnPaddingX          = pN("navBtnPaddingX", 8);
    const navIconSize             = pN("navIconSize", 16);

    // Page counter "X / Y" styling
    const pageInfoColor           = p("pageInfoColor", "#374151");
    const pageInfoFontSize        = pN("pageInfoFontSize", 13);
    const pageInfoFontFamily      = p("pageInfoFontFamily", "");

    // Nav text-mode label styling ("Prev" / "Next")
    const navTextColor            = p("navTextColor", "#374151");
    const navTextSize             = pN("navTextSize", 13);

    // Zoom button styling
    const zoomBtnBg               = p("zoomBtnBg", "#f3f4f6");
    const zoomBtnColor            = p("zoomBtnColor", "#374151");
    const zoomBtnBorderColor      = p("zoomBtnBorderColor", "#d1d5db");
    const zoomBtnRadius           = pN("zoomBtnRadius", 6);
    const zoomBtnPaddingX         = pN("zoomBtnPaddingX", 8);
    const zoomIconSizeProp        = pN("zoomIconSize", 14);

    // Numeric page buttons styling (arrows-pages / full-pages)
    const pagesBtnBg              = p("pagesBtnBg", "#f3f4f6");
    const pagesBtnColor           = p("pagesBtnColor", "#374151");
    const pagesBtnActiveBg        = p("pagesBtnActiveBg", "#2563eb");
    const pagesBtnActiveColor     = p("pagesBtnActiveColor", "#ffffff");
    const pagesBtnRadius          = pN("pagesBtnRadius", 6);

    // Download button styling
    const downloadBtnBg           = p("downloadBtnBg", "#2563eb");
    const downloadBtnColor        = p("downloadBtnColor", "#ffffff");
    const downloadBtnBorderColor  = p("downloadBtnBorderColor", "#2563eb");
    const downloadBtnRadius       = pN("downloadBtnRadius", 6);
    const downloadBtnFontSize     = pN("downloadBtnFontSize", 13);
    const downloadBtnFontFamily   = p("downloadBtnFontFamily", "");
    const downloadBtnFontWeight   = p("downloadBtnFontWeight", "500");
    const downloadBtnPaddingX     = pN("downloadBtnPaddingX", 10);

    // PDF render quality
    const pdfRenderScale          = pN("pdfRenderScale", 2.5);

    // Code viewer (JSON / Text)
    const codeBg                  = p("codeBg", "#1e1e2e");
    const codeColor               = p("codeColor", "#cdd6f4");

    // Markdown viewer
    const markdownBg              = p("markdownBg", "#ffffff");
    const markdownColor           = p("markdownColor", "#111827");

    // ── Zoom ──────────────────────────────────────────────────────────────────
    const zoomLevel = ref(1);
    const minZoom   = 0.5;
    const maxZoom   = 3;
    const ZOOM_STEP = 0.25;

    // Reactive CSS size for the PDF canvas (set from renderPdfPage)
    const pdfCssWidth  = ref(0);
    const pdfCssHeight = ref(0);

    const pdfCanvasStyle = computed(() => ({
      width:  pdfCssWidth.value  ? `${pdfCssWidth.value}px`  : undefined,
      height: pdfCssHeight.value ? `${pdfCssHeight.value}px` : undefined,
      zoom:   zoomLevel.value,
    }));

    const zoomIn    = () => { zoomLevel.value = Math.min(maxZoom, +(zoomLevel.value + ZOOM_STEP).toFixed(2)); };
    const zoomOut   = () => { zoomLevel.value = Math.max(minZoom, +(zoomLevel.value - ZOOM_STEP).toFixed(2)); };
    const resetZoom = () => { zoomLevel.value = 1; };

    // ── Reset zoom SVG icons — computed so size updates with zoomIconSizeProp ────────────
    const resetIconRefresh = computed(() => {
      const s = zoomIconSizeProp.value;
      return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>`;
    });
    const resetIconHome = computed(() => {
      const s = zoomIconSizeProp.value;
      return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`;
    });
    const resetIconX = computed(() => {
      const s = zoomIconSizeProp.value;
      return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/></svg>`;
    });

    // First/Last page icons — computed so size updates with navIconSize
    const firstPageIcon = computed(() => {
      const s = navIconSize.value;
      return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="11 17 6 12 11 7"/><polyline points="18 17 13 12 18 7"/></svg>`;
    });
    const lastPageIcon = computed(() => {
      const s = navIconSize.value;
      return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="13 17 18 12 13 7"/><polyline points="6 17 11 12 6 7"/></svg>`;
    });

    // ── Computed icon sizes ───────────────────────────────────────────────────
    const downloadIconSize = computed(() => downloadBtnFontSize.value + 2);
    const zoomIconSize     = computed(() => zoomIconSizeProp.value);

    // ── Computed styles ────────────────────────────────────────────────────────
    const containerStyle = computed(() => ({ backgroundColor: backgroundColorValue.value }));

    const toolbarStyle = computed(() => ({
      background:   toolbarBg.value,
      borderBottom: `1px solid ${toolbarBorderColor.value}`,
    }));

    // Shared height for ALL toolbar buttons so they visually align
    const _btnH = computed(() => `${navBtnHeight.value}px`);

    const navBtnStyle = computed(() => ({
      background:   navBtnBg.value,
      color:        navBtnColor.value,
      border:       `1px solid ${navBtnBorderColor.value}`,
      borderRadius: `${navBtnRadius.value}px`,
      height:       _btnH.value,
      minWidth:     _btnH.value,
      padding:      `0 ${navBtnPaddingX.value}px`,
      cursor:       'pointer',
    }));

    // Nav button style when disabled — cursor:auto instead of not-allowed
    const navBtnDisabledStyle = computed(() => ({
      ...navBtnStyle.value,
      opacity: 0.4,
      cursor:  'auto',
    }));

    const zoomBtnStyle = computed(() => ({
      background:   zoomBtnBg.value,
      color:        zoomBtnColor.value,
      border:       `1px solid ${zoomBtnBorderColor.value}`,
      borderRadius: `${zoomBtnRadius.value}px`,
      height:       _btnH.value,
      minWidth:     _btnH.value,
      padding:      `0 ${zoomBtnPaddingX.value}px`,
      cursor:       'pointer',
    }));

    // Reset zoom: opaque + cursor:auto when already at 1 (not pointer-events:none so title still works)
    const resetZoomBtnStyle = computed(() => ({
      ...zoomBtnStyle.value,
      opacity: zoomLevel.value === 1 ? 0.4 : 1,
      cursor:  zoomLevel.value === 1 ? 'auto' : 'pointer',
    }));

    const downloadBtnStyle = computed(() => ({
      background:   downloadBtnBg.value,
      color:        downloadBtnColor.value,
      border:       `1px solid ${downloadBtnBorderColor.value}`,
      borderRadius: `${downloadBtnRadius.value}px`,
      height:       _btnH.value,
      padding:      `0 ${downloadBtnPaddingX.value}px`,
      gap:          '6px',
    }));

    // Numeric page buttons
    const pagesBtnStyle = computed(() => ({
      background:   pagesBtnBg.value,
      color:        pagesBtnColor.value,
      border:       `1px solid ${navBtnBorderColor.value}`,
      borderRadius: `${pagesBtnRadius.value}px`,
      height:       _btnH.value,
      minWidth:     _btnH.value,
      padding:      `0 ${navBtnPaddingX.value}px`,
      fontSize:     `${pageInfoFontSize.value}px`,
      cursor:       'pointer',
    }));

    const pagesActiveBtnStyle = computed(() => ({
      ...pagesBtnStyle.value,
      background: pagesBtnActiveBg.value,
      color:      pagesBtnActiveColor.value,
      border:     `1px solid ${pagesBtnActiveBg.value}`,
      cursor:     'default',
      fontWeight: '600',
    }));

    const downloadBtnTextStyle = computed(() => ({
      fontSize:   `${downloadBtnFontSize.value}px`,
      fontFamily: downloadBtnFontFamily.value || undefined,
      fontWeight: downloadBtnFontWeight.value,
    }));

    // Icon img styles (for custom image icons)
    const navIconImgStyle      = computed(() => ({ width: `${navIconSize.value}px`,  height: `${navIconSize.value}px`,  objectFit: 'contain' }));
    const zoomIconImgStyle     = computed(() => ({ width: `${zoomIconSizeProp.value}px`, height: `${zoomIconSizeProp.value}px`, objectFit: 'contain' }));
    const downloadIconImgStyle = computed(() => ({ width: `${downloadIconSize.value}px`, height: `${downloadIconSize.value}px`, objectFit: 'contain' }));

    // Page counter "X / Y" and input
    const pageInfoStyle = computed(() => ({
      fontSize:   `${pageInfoFontSize.value}px`,
      color:      pageInfoColor.value,
      fontFamily: pageInfoFontFamily.value || undefined,
    }));

    const pageInputStyle = computed(() => ({
      height:       _btnH.value,
      width:        '52px',
      fontSize:     `${pageInfoFontSize.value}px`,
      color:        pageInfoColor.value,
      fontFamily:   pageInfoFontFamily.value || undefined,
      border:       `1px solid ${navBtnBorderColor.value}`,
      borderRadius: `${navBtnRadius.value}px`,
      background:   navBtnBg.value,
      textAlign:    'center',
      padding:      '0 4px',
    }));

    // Prev / Next text labels (when paginationIcon === 'text')
    const navTextStyle = computed(() => ({
      fontSize: `${navTextSize.value}px`,
      color:    navTextColor.value,
    }));

    // Loading
    const spinnerStyle = computed(() => ({
      width:          `${spinnerSize.value}px`,
      height:         `${spinnerSize.value}px`,
      borderTopColor: spinnerColor.value,
      borderWidth:    `${Math.max(2, Math.round(spinnerSize.value / 10))}px`,
    }));
    const loadingTextStyle = computed(() => ({
      color: spinnerColor.value,
    }));

    // Code viewer (JSON / Text)
    const codeBlockStyle = computed(() => ({
      background: codeBg.value,
      color:      codeColor.value,
    }));

    // Markdown viewer
    const markdownStyle = computed(() => ({
      background: markdownBg.value,
      color:      markdownColor.value,
    }));

    // Page input handler
    const onPageInputChange = (e) => {
      const val = parseInt(e.target.value, 10);
      if (!isNaN(val)) goToPage(val);
    };

    // ── State ─────────────────────────────────────────────────────────────────
    const isLoading     = ref(false);
    const iframeLoading  = ref(false);
    const iframeTimedOut = ref(false);
    let _iframeTimeout   = null;
    const error         = ref("");
    const pdfCanvas     = ref(null);

    const currentPage = ref(1);
    const totalPages  = ref(0);
    const pdfDocument = shallowRef(null);
    const pdfjsLibRef = shallowRef(null);

    // Spreadsheet (CSV only — Excel uses Office Online iframe)
    const csvRows = ref([]);

    // Other
    const jsonText     = ref("");
    const markdownHtml = ref("");
    const textContent  = ref("");

    // ── Visible pages list for numeric pagination (arrows-pages / full-pages) ──
    // Returns an array of page numbers or null (for ellipsis).
    const visiblePages = computed(() => {
      const total = totalPages.value;
      const cur   = currentPage.value;
      if (total <= 0) return [];
      if (total <= 9) {
        return Array.from({ length: total }, (_, i) => i + 1);
      }
      const pages = new Set();
      pages.add(1);
      pages.add(total);
      for (let i = Math.max(1, cur - 2); i <= Math.min(total, cur + 2); i++) pages.add(i);
      const sorted = Array.from(pages).sort((a, b) => a - b);
      const result = [];
      for (let i = 0; i < sorted.length; i++) {
        if (i > 0 && sorted[i] - sorted[i - 1] > 1) result.push(null);
        result.push(sorted[i]);
      }
      return result;
    });

    // Icon SVG strings — use navIconSize so they scale with the user's setting
    const chevronLeft  = computed(() => ICONS.chevronLeft.replace(/width="16" height="16"/, `width="${navIconSize.value}" height="${navIconSize.value}"`));
    const chevronRight = computed(() => ICONS.chevronRight.replace(/width="16" height="16"/, `width="${navIconSize.value}" height="${navIconSize.value}"`));
    const arrowLeft    = computed(() => ICONS.arrowLeft.replace(/width="16" height="16"/, `width="${navIconSize.value}" height="${navIconSize.value}"`));
    const arrowRight   = computed(() => ICONS.arrowRight.replace(/width="16" height="16"/, `width="${navIconSize.value}" height="${navIconSize.value}"`));

    // ── Helpers ───────────────────────────────────────────────────────────────
    const colLetter = (n) => {
      let s = ""; n++;
      while (n > 0) { n--; s = String.fromCharCode(65 + (n % 26)) + s; n = Math.floor(n / 26); }
      return s;
    };


    const getExtensionFromUrl = (url) => {
      if (!url) return "";
      try {
        const clean = url.split("?")[0].split("#")[0].toLowerCase();
        const parts = clean.split(".");
        return parts.length > 1 ? parts.pop() : "";
      } catch { return ""; }
    };

    // ── Resolved type ─────────────────────────────────────────────────────────
    const resolvedType = computed(() => {
      const dt = documentType.value;
      // Backward compat: "doc" and "docx" both resolve to "word"
      if (dt === "doc" || dt === "docx") return "word";
      if (dt !== "auto") return dt;
      const ext = getExtensionFromUrl(documentUrl.value);
      if (ext === "pdf") return "pdf";
      if (["png","jpg","jpeg","gif","webp","svg"].includes(ext)) return "image";
      if (ext === "csv") return "csv";
      if (["xls","xlsx","xlsm","xlsb","ods"].includes(ext)) return "excel";
      if (ext === "json") return "json";
      if (["md","markdown"].includes(ext)) return "markdown";
      if (["doc","docx","docm","dotx","dotm","odt"].includes(ext)) return "word";
      if (["ppt","pptx","pptm","potx","potm","ppsx","ppsm","odp"].includes(ext)) return "powerpoint";
      if (["txt","log"].includes(ext)) return "text";
      return "unsupported";
    });

    // Office Online: preconnect hint — starts DNS + TLS handshake early, before iframe is created.
    // Saves ~200–500 ms on first load. The <link> is injected once and reused across loads.
    const _isOfficeType = computed(() => {
      const t = resolvedType.value;
      return t === 'excel' || t === 'word' || t === 'powerpoint';
    });
    let _preconnectLink = null;
    watch(_isOfficeType, (isOffice) => {
      if (isOffice && !_preconnectLink) {
        _preconnectLink = document.createElement("link");
        _preconnectLink.rel = "preconnect";
        _preconnectLink.href = "https://view.officeapps.live.com";
        _preconnectLink.crossOrigin = "anonymous";
        document.head.appendChild(_preconnectLink);
      }
    }, { immediate: true });

    // Office Online iframe handlers
    const onIframeLoad = () => {
      iframeLoading.value = false;
      iframeTimedOut.value = false;
      clearTimeout(_iframeTimeout);
      emit("trigger-event", { name: "loaded", event: { type: resolvedType.value, pages: 0 } });
    };

    // Office Online iframe URL for Excel, Word, and PowerPoint
    const onlineViewerUrl = computed(() => {
      const url = documentUrl.value;
      if (!url) return "";
      const type = resolvedType.value;
      if (type === 'excel' || type === 'word' || type === 'powerpoint') {
        return `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(url)}`;
      }
      return "";
    });

    // ── Reset ─────────────────────────────────────────────────────────────────
    const resetState = () => {
      error.value = ""; csvRows.value = [];
      jsonText.value = ""; markdownHtml.value = ""; textContent.value = "";
      currentPage.value = 1; totalPages.value = 0;
      zoomLevel.value = 1; iframeLoading.value = false; iframeTimedOut.value = false;
      clearTimeout(_iframeTimeout);
      pdfCssWidth.value = 0; pdfCssHeight.value = 0;
      if (pdfDocument.value) { pdfDocument.value.destroy?.(); pdfDocument.value = null; }
      // Note: isLoading is NOT cleared here — the caller (loadDocument / IntersectionObserver)
      // manages it to avoid a single-tick flash where the empty content branch renders.
    };

    // ── Library loaders (local imports from package.json) ───────────────────
    const getPdfLib = async () => {
      if (pdfjsLibRef.value) return pdfjsLibRef.value;
      const pdfjs = _PDFJS_MOD.default ?? _PDFJS_MOD;
      if (!pdfjs) throw new Error("pdfjs-dist failed to load.");
      // v5: worker must be loaded from CDN since bundled worker entry was removed
      if (pdfjs.GlobalWorkerOptions && !pdfjs.GlobalWorkerOptions.workerSrc) {
        pdfjs.GlobalWorkerOptions.workerSrc = "https://unpkg.com/pdfjs-dist@5.6.205/build/pdf.worker.min.mjs";
      }
      pdfjsLibRef.value = pdfjs;
      return pdfjs;
    };

    const getMarkedLib = async () => {
      if (typeof _MARKED_MOD.marked?.parse === "function") return _MARKED_MOD.marked;
      if (typeof _MARKED_MOD.parse === "function") return _MARKED_MOD;
      const s = _MARKED_MOD.default ?? _MARKED_MOD;
      if (typeof s?.parse === "function") return s;
      throw new Error("marked failed to load.");
    };

    // ── PDF ───────────────────────────────────────────────────────────────────
    let _activeRenderTask = null;
    const renderPdfPage = async (pageNum, isInitial = false) => {
      // Cancel any in-flight render to prevent overlapping draws on the same canvas
      if (_activeRenderTask) { _activeRenderTask.cancel(); _activeRenderTask = null; }
      if (!pdfDocument.value || !pdfCanvas.value) return;
      const page     = await pdfDocument.value.getPage(pageNum);
      // Use devicePixelRatio so text is crisp on HiDPI / Retina screens
      const dpr      = window.devicePixelRatio || 1;
      const baseScale = pdfRenderScale.value;
      const scale    = baseScale * dpr;
      const viewport = page.getViewport({ scale });
      const canvas   = pdfCanvas.value;
      const ctx      = canvas.getContext("2d");
      // Physical pixels = viewport size
      canvas.width  = viewport.width;
      canvas.height = viewport.height;
      // Store CSS display size in reactive refs so Vue :style binding controls it
      // (avoids canvas.style.width fighting with Vue reconciliation / max-width CSS)
      pdfCssWidth.value  = Math.round(viewport.width  / dpr);
      pdfCssHeight.value = Math.round(viewport.height / dpr);
      const renderTask = page.render({ canvasContext: ctx, viewport });
      _activeRenderTask = renderTask;
      try {
        await renderTask.promise;
      } catch (err) {
        if (err?.name === 'RenderingCancelledException') return;
        throw err;
      }
      _activeRenderTask = null;
      if (!isInitial) {
        emit("trigger-event", { name: "pageChange", event: { page: currentPage.value, totalPages: totalPages.value } });
      }
    };

    const nextPage = async () => {
      if (!pdfDocument.value || currentPage.value >= totalPages.value) return;
      currentPage.value++;
      try { await renderPdfPage(currentPage.value); }
      catch { currentPage.value--; }
    };

    const prevPage = async () => {
      if (!pdfDocument.value || currentPage.value <= 1) return;
      currentPage.value--;
      try { await renderPdfPage(currentPage.value); }
      catch { currentPage.value++; }
    };

    const goToPage = async (pageNumber) => {
      const page = Number(pageNumber);
      if (!pdfDocument.value || Number.isNaN(page) || page < 1 || page > totalPages.value) return false;
      const prev = currentPage.value;
      currentPage.value = page;
      try { await renderPdfPage(page); }
      catch { currentPage.value = prev; return false; }
      return true;
    };

    // ── CSV (robust parser) ───────────────────────────────────────────────────
    const parseCsvRobust = (text) => {
      const rows = [];
      let row = [], cur = "", inQ = false;
      for (let i = 0; i <= text.length; i++) {
        const ch = text[i];
        if (i === text.length || (ch === "\n" && !inQ) || (ch === "\r" && !inQ)) {
          row.push(cur.trim()); cur = "";
          if (row.some(c => c !== "")) rows.push(row);
          row = [];
          if (ch === "\r" && text[i + 1] === "\n") i++;
        } else if (ch === '"') {
          if (inQ && text[i + 1] === '"') { cur += '"'; i++; }
          else { inQ = !inQ; }
        } else if (ch === "," && !inQ) {
          row.push(cur.trim()); cur = "";
        } else {
          cur += ch;
        }
      }
      return rows;
    };

    const loadCsv = async (signal) => {
      const res = await fetch(documentUrl.value, { signal });
      if (!res.ok) throw new Error("Failed to load CSV file.");
      const rows = parseCsvRobust(await res.text());
      if (signal.aborted) return;
      if (!rows.length) { csvRows.value = []; return; }
      const maxCols = Math.max(...rows.map(r => r.length));
      csvRows.value = rows.map(r => { const p = [...r]; while (p.length < maxCols) p.push(""); return p; });
    };

    // ── Other types ───────────────────────────────────────────────────────────
    const loadJson = async (signal) => {
      const res = await fetch(documentUrl.value, { signal });
      if (!res.ok) throw new Error("Failed to load JSON file.");
      const parsed = JSON.stringify(await res.json(), null, 2);
      if (signal.aborted) return;
      jsonText.value = parsed;
    };

    const loadMarkdown = async (signal) => {
      const [marked, res] = await Promise.all([getMarkedLib(), fetch(documentUrl.value, { signal })]);
      if (!res.ok) throw new Error("Failed to load Markdown file.");
      const text = await res.text();
      if (signal.aborted) return;
      const raw = typeof marked.parse === "function" ? marked.parse(text) : marked(text);
      // Sanitize: strip <script>, event handlers, and dangerous tags
      const div = document.createElement("div");
      div.innerHTML = raw;
      div.querySelectorAll("script, iframe, object, embed, form, input, textarea, select, button").forEach(el => el.remove());
      div.querySelectorAll("*").forEach(el => {
        for (const attr of [...el.attributes]) {
          if (attr.name.startsWith("on") || attr.name === "srcdoc" || (attr.name === "href" && attr.value.trim().toLowerCase().startsWith("javascript:"))) {
            el.removeAttribute(attr.name);
          }
        }
      });
      markdownHtml.value = div.innerHTML;
    };

    const loadText = async (signal) => {
      const res = await fetch(documentUrl.value, { signal });
      if (!res.ok) throw new Error("Failed to load text file.");
      const text = await res.text();
      if (signal.aborted) return;
      textContent.value = text;
    };

    const onImageLoaded = () => emit("trigger-event", { name: "loaded", event: { type: "image", pages: 0 } });
    const onImageError  = () => {
      error.value = "Failed to load image.";
      emit("trigger-event", { name: "error", event: { message: error.value, error: "Failed to load image." } });
    };

    // ── Master loader ─────────────────────────────────────────────────────────
    let _loadAbortCtrl = null;
    let _pdfLoadingTask = null;
    const loadDocument = async () => {
      // Cancel any in-flight fetch / PDF load from the previous call
      _loadAbortCtrl?.abort();
      if (_pdfLoadingTask) { _pdfLoadingTask.destroy(); _pdfLoadingTask = null; }
      _loadAbortCtrl = new AbortController();
      const signal = _loadAbortCtrl.signal;

      isLoading.value = true;
      resetState();
      if (!documentUrl.value) { error.value = ""; isLoading.value = false; return; }
      // Yield to Vue renderer so the spinner paints before any blocking work starts.
      await nextTick();
      if (signal.aborted) return;
      try {
        const type = resolvedType.value;
        if (type === "pdf") {
          const pdfjs = await getPdfLib();
          // Destroy previous PDF worker before replacing — prevents thread leak on URL change
          if (pdfDocument.value) { pdfDocument.value.destroy?.(); pdfDocument.value = null; }
          _pdfLoadingTask = pdfjs.getDocument(documentUrl.value);
          pdfDocument.value = await _pdfLoadingTask.promise;
          _pdfLoadingTask = null;
          if (signal.aborted) { pdfDocument.value.destroy?.(); pdfDocument.value = null; return; }
          totalPages.value  = pdfDocument.value.numPages;
          currentPage.value = 1;
          // isLoading must be false before nextTick so Vue mounts the canvas into the DOM.
          // If renderPdfPage fails, restore isLoading so the finally block clears it properly.
          isLoading.value   = false;
          await nextTick();
          try {
            await renderPdfPage(1, true);
          } catch (renderErr) {
            isLoading.value = true;
            throw renderErr;
          }
          emit("trigger-event", { name: "loaded", event: { type: "pdf", pages: totalPages.value } });
        } else if (type === "csv") {
          await loadCsv(signal);
          emit("trigger-event", { name: "loaded", event: { type, pages: 0 } });
        } else if (type === "json")     { await loadJson(signal);     emit("trigger-event", { name: "loaded", event: { type, pages: 0 } }); }
        else if (type === "markdown") { await loadMarkdown(signal); emit("trigger-event", { name: "loaded", event: { type, pages: 0 } }); }
        else if (type === "text")     { await loadText(signal);     emit("trigger-event", { name: "loaded", event: { type, pages: 0 } }); }
        // Image: <img> tag handles loading — "loaded" event fires from onImageLoaded
        else if (type === "image") { /* noop — browser loads the img */ }
        // Excel, Word, PowerPoint — Office Online iframe, no timeout
        else if (type === 'excel' || type === 'word' || type === 'powerpoint') {
          iframeLoading.value = true;
          iframeTimedOut.value = false;
        }
        else {
          emit("trigger-event", { name: "loaded", event: { type, pages: 0 } });
        }
      } catch (err) {
        // AbortError means a newer loadDocument() call cancelled this one — not a user-visible error
        if (err?.name === 'AbortError') return;
        error.value = err?.message || "Failed to load document.";
        emit("trigger-event", { name: "error", event: { message: error.value, error: err?.message || "Unknown error" } });
      } finally {
        // Only clear the spinner if this call is still the active one.
        // An aborted (superseded) call must not clear isLoading for the newer call that is still running.
        if (isLoading.value && signal === _loadAbortCtrl?.signal) isLoading.value = false;
      }
    };

    // ── Download ──────────────────────────────────────────────────────────────
    const downloadFile = async () => {
      if (!documentUrl.value) return;
      try {
        const res = await fetch(documentUrl.value);
        if (!res.ok) throw new Error("Failed to download file.");
        const blob    = await res.blob();
        const blobUrl = window.URL.createObjectURL(blob);
        const a       = document.createElement("a");
        a.href        = blobUrl;
        a.download    = documentUrl.value.split("/").pop()?.split("?")[0] || "file";
        document.body.appendChild(a);
        try { a.click(); } finally { a.remove(); setTimeout(() => window.URL.revokeObjectURL(blobUrl), 100); }
        emit("trigger-event", { name: "download", event: { url: documentUrl.value } });
      } catch (err) {
        const msg = err?.message || "Download failed.";
        error.value = msg;
        emit("trigger-event", { name: "error", event: { message: msg, error: msg } });
      }
    };

    // ── Watchers / lifecycle ──────────────────────────────────────────────────
    // Debounce subsequent loads so rapid editor changes (typing a URL, switching type)
    // don't trigger dozens of fetch→abort→fetch cycles. First load fires immediately.
    let _debounceTimer = null;
    let _firstWatch = true;
    watch(() => [documentUrl.value, documentType.value], () => {
      clearTimeout(_debounceTimer);
      if (_firstWatch) { _firstWatch = false; loadDocument(); return; }
      _debounceTimer = setTimeout(() => loadDocument(), 400);
    }, { immediate: true });

    // IntersectionObserver — reset when hidden to free memory; reload when visible again.
    // The first callback fires on mount when the element enters the viewport — we skip it
    // because the watcher with { immediate: true } already triggered the initial load.
    // Reset is delayed by 3 s so brief layout shifts (popup animation, editor panel resize)
    // don't wipe already-loaded content.
    let _intersectionObserver = null;
    let _resetTimeout = null;
    let _needsReload = false;
    onMounted(() => {
      if (typeof IntersectionObserver === 'undefined' || !viewerEl.value) return;
      let _firstCallback = true;
      _intersectionObserver = new IntersectionObserver(([entry]) => {
        if (_firstCallback) { _firstCallback = false; return; }
        clearTimeout(_resetTimeout);
        if (!entry.isIntersecting) {
          _resetTimeout = setTimeout(() => { _loadAbortCtrl?.abort(); resetState(); isLoading.value = false; _needsReload = true; }, 3000);
        } else if (_needsReload && documentUrl.value) {
          _needsReload = false;
          clearTimeout(_debounceTimer);
          loadDocument();
        }
      }, { threshold: 0 });
      _intersectionObserver.observe(viewerEl.value);
    });

    onBeforeUnmount(() => {
      _loadAbortCtrl?.abort();
      if (_pdfLoadingTask) { _pdfLoadingTask.destroy(); _pdfLoadingTask = null; }
      if (_activeRenderTask) { _activeRenderTask.cancel(); _activeRenderTask = null; }
      clearTimeout(_debounceTimer);
      clearTimeout(_resetTimeout);
      clearTimeout(_iframeTimeout);
      _intersectionObserver?.disconnect();
      if (_preconnectLink) { _preconnectLink.remove(); _preconnectLink = null; }
      if (pdfDocument.value) { pdfDocument.value.destroy?.(); pdfDocument.value = null; }
    });

    // ── Expose ────────────────────────────────────────────────────────────────
    expose({ goToPage, nextPage, prevPage, zoomIn, zoomOut, resetZoom, downloadFile });

    return {
      // refs
      viewerEl,
      // state
      documentUrl, resolvedType, isLoading, iframeLoading, error, pdfCanvas,
      currentPage, totalPages, zoomLevel, minZoom, maxZoom,
      csvRows,
      jsonText, markdownHtml, textContent,
      // settings
      showControlsValue, showDownloadButtonValue, showZoom,
      downloadLabel, paginationIcon, paginationMode,
      loadingText,
      // custom icons
      customPrevIcon, customNextIcon, customDownloadIcon,
      customZoomInIcon, customZoomOutIcon, customResetZoomIcon,
      resetZoomIcon,
      // icon sizes
      downloadIconSize, zoomIconSize,
      // icon SVGs (computed refs for reactive sizing)
      chevronLeft, chevronRight, arrowLeft, arrowRight,
      firstPageIcon, lastPageIcon,
      resetIconRefresh, resetIconHome, resetIconX,
      // computed styles
      containerStyle, toolbarStyle,
      navBtnStyle, navBtnDisabledStyle,
      zoomBtnStyle, resetZoomBtnStyle,
      downloadBtnStyle, downloadBtnTextStyle,
      pagesBtnStyle, pagesActiveBtnStyle,
      pageInfoStyle, pageInputStyle, navTextStyle,
      navIconImgStyle, zoomIconImgStyle, downloadIconImgStyle,
      spinnerStyle, loadingTextStyle,
      codeBlockStyle, markdownStyle,
      pdfCanvasStyle,
      // computed data
      visiblePages,
      // methods
      colLetter,
      nextPage, prevPage, goToPage,
      zoomIn, zoomOut, resetZoom,
      onPageInputChange,
      downloadFile,
      onImageLoaded, onImageError,
      // online viewer
      onlineViewerUrl, iframeTimedOut, onIframeLoad,
    };
  },
};
</script>

<style lang="scss">
/* ── Root ── */
.document-viewer {
  width: 100%; height: 100%; min-height: 320px;
  display: flex; flex-direction: column;
  border-radius: 12px; overflow: hidden; position: relative;
  color: #111827;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}

/* ── Toolbar ── */
.viewer-toolbar {
  display: flex; align-items: center; gap: 6px;
  padding: 7px 12px; flex-shrink: 0; flex-wrap: nowrap;
}
.toolbar-group { display: flex; align-items: center; gap: 4px; }
.toolbar-spacer { flex: 1; min-width: 8px; }

/* ── Control buttons ── */
.ctrl-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 5px;
  /* padding is now fully driven by inline styles from navBtnPaddingX / zoomBtnPaddingX */
  cursor: pointer; transition: opacity 0.15s, filter 0.15s;
  line-height: 1; white-space: nowrap; box-sizing: border-box;
  &:hover:not(:disabled) { filter: brightness(0.92); }
  &:disabled { opacity: 0.4; cursor: auto; }
}
/* Nav buttons: cursor auto when disabled — inline style from navBtnDisabledStyle also handles this */
.ctrl-btn--nav:disabled { cursor: auto; }
.ctrl-btn--download { gap: 6px; font-weight: 500; }
/* Numeric page buttons */
.ctrl-btn--page {
  font-size: 13px; font-weight: 500;
  min-width: 30px;
  &:disabled { opacity: 1; cursor: default; }
}
/* ctrl-icon: let SVG size match the surrounding font / explicit w/h attribute */
.ctrl-icon {
  display: flex; align-items: center;
  svg { display: block; }
}
.ctrl-label { font-size: inherit; }

/* ── Page info & input ── */
.page-info {
  min-width: 44px; text-align: center; user-select: none;
}
.page-input-wrap {
  display: inline-flex; align-items: center; gap: 4px;
}
.page-numbers-wrap {
  display: inline-flex; align-items: center; gap: 3px;
  flex-wrap: wrap;
}
.page-ellipsis {
  display: inline-flex; align-items: center; padding: 0 2px;
  user-select: none; opacity: 0.6;
}
.page-input {
  box-sizing: border-box; outline: none;
  -moz-appearance: textfield;
  appearance: textfield; /* standard property alongside vendor prefix */
  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button { -webkit-appearance: none; appearance: none; margin: 0; }
}

/* ── Viewer body ── */
.viewer-body {
  flex: 1; overflow: hidden; display: flex; flex-direction: column;
}

/* ── State boxes ── */
.state-box {
  flex: 1; min-height: 200px;
  display: flex; flex-direction: column; gap: 12px;
  align-items: center; justify-content: center;
  padding: 24px; text-align: center;
}
.state-title { font-size: 17px; font-weight: 600; }
.state-text  { font-size: 14px; color: #6b7280; max-width: 480px; }
.error-box .state-title { color: #b91c1c; }

.fallback-download-btn {
  border: none; border-radius: 8px;
  background: #2563eb; color: white;
  padding: 8px 18px; font-size: 14px; font-weight: 500;
  cursor: pointer;
  &:hover { background: #1d4ed8; }
}

/* ── Spinner ── */
.spinner {
  width: 32px; height: 32px;
  border: 3px solid rgba(0,0,0,0.1); border-top-color: #2563eb;
  border-radius: 50%; animation: spin 0.85s linear infinite;
}

/* ── PDF ── */
.pdf-wrap {
  flex: 1; overflow: auto;
  padding: 20px;
  /* No flex centering — flex justify-content:center causes inaccessible left-overflow when zoomed.
     Instead, canvas uses margin:0 auto for centering without breaking scroll. */
}
.pdf-canvas {
  display: block; margin: 0 auto;
  background: white;
  box-shadow: 0 4px 24px rgba(0,0,0,0.12);
  border-radius: 4px;
  /* No max-width — canvas has explicit pixel dimensions set via Vue :style */
}

/* ── Image ── */
.image-wrap {
  flex: 1; overflow: auto; padding: 20px;
}
.image-preview {
  display: block; margin: 0 auto;
  height: auto; max-width: 100%;
  border-radius: 6px; box-shadow: 0 4px 24px rgba(0,0,0,0.1);
}

/* ── Spreadsheet (CSV) ── */
.spreadsheet-outer {
  flex: 1; overflow: hidden; background: #e8e8e8;
  display: flex; flex-direction: column;
}

/* ── Iframe wrapper (Excel / Word / PowerPoint) ── */
.iframe-outer {
  flex: 1; position: relative;
  display: flex; flex-direction: column;
}
.iframe-loading-overlay {
  position: absolute; top: 0; left: 0; right: 0; bottom: 0;
  display: flex; flex-direction: column; gap: 12px;
  align-items: center; justify-content: center;
  z-index: 2;
}
.spreadsheet-scroll {
  flex: 1; overflow: auto;
  /* thin scrollbars */
  scrollbar-width: thin;
  scrollbar-color: #b0b0b0 #f0f0f0;
  &::-webkit-scrollbar { width: 8px; height: 8px; }
  &::-webkit-scrollbar-track { background: #f0f0f0; }
  &::-webkit-scrollbar-thumb { background: #b0b0b0; border-radius: 4px; }
}
.spreadsheet-table {
  border-collapse: separate;
  border-spacing: 0;
  border-top: 1px solid #c8c8c8;
  border-left: 1px solid #c8c8c8;
  font-family: "Calibri", "Segoe UI", Arial, sans-serif;
  font-size: 13px; background: white;
  width: max-content; min-width: 100%;
}

/* Column letters header */
.col-header-row { position: sticky; top: 0; z-index: 4; }
.col-letter-cell {
  background: #f0f0f0; border-right: 1px solid #c8c8c8; border-bottom: 1px solid #c8c8c8;
  padding: 2px 6px; text-align: center;
  font-size: 11px; font-weight: 600; color: #666;
  min-width: 72px; user-select: none;
  position: sticky; top: 0; z-index: 3;
}

/* Frozen first-row header */
.frozen-header-row {
  position: sticky; top: 21px; z-index: 3; background: #e8f0fe;
}
.header-cell {
  background: #e8f0fe; border-right: 1px solid #c0c8d8; border-bottom: 1px solid #c0c8d8;
  padding: 4px 8px; font-weight: 700;
  white-space: nowrap; min-width: 72px;
}

/* Row number column */
.row-num-cell {
  position: sticky; left: 0; z-index: 2;
  background: #f0f0f0; border-right: 1px solid #c8c8c8; border-bottom: 1px solid #c8c8c8;
  padding: 3px 6px; text-align: right;
  font-size: 11px; color: #888;
  min-width: 36px; width: 36px; user-select: none;
}
.col-header-row .row-num-header { z-index: 5; }

/* Data cells — right+bottom only so edges don't double with separate borders */
.data-cell {
  border-right: 1px solid #d6d6d6;
  border-bottom: 1px solid #d6d6d6;
  padding: 3px 8px; white-space: nowrap;
  min-width: 72px; max-width: 280px;
  overflow: hidden; text-overflow: ellipsis;
}

/* Row stripes */
.row-even .data-cell { background: #ffffff; }
.row-odd  .data-cell { background: #f8f8f8; }
/* ── JSON / Text ── */
.text-scroll { flex: 1; overflow: auto; padding: 16px; }
.code-block {
  padding: 18px; border-radius: 8px;
  font-size: 13px; line-height: 1.65; margin: 0;
  min-height: 100%;
  white-space: pre-wrap;
  word-break: break-word;
}

/* ── Markdown ── */
.markdown-scroll { flex: 1; overflow: auto; }
.markdown-wrap {
  padding: 28px 32px; margin: 16px auto;
  max-width: 820px; width: 100%;
  border-radius: 8px; box-shadow: 0 2px 16px rgba(0,0,0,0.07);
  line-height: 1.7;
}
.markdown-wrap h1, .markdown-wrap h2, .markdown-wrap h3 { margin: 1.1em 0 0.4em; }
.markdown-wrap p { margin: 0.7em 0; }
.markdown-wrap table { width: 100%; border-collapse: collapse; }
.markdown-wrap td, .markdown-wrap th { border: 1px solid #e5e7eb; padding: 7px 10px; }
.markdown-wrap th { background: #f9fafb; font-weight: 600; }

/* ── Online viewer iframe ── */
.online-viewer-frame {
  flex: 1; width: 100%; border: none; min-height: 300px; display: block;
}

/* ── Keyframes ── */
@keyframes spin { to { transform: rotate(360deg); } }
</style>