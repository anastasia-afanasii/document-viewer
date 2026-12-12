# Document Viewer — WeWeb Custom Component

## File Roles (never confuse these)

| File | Owns |
|------|------|
| `ww-config.js` | Every user-facing property, trigger event, and exposed action declaration |
| `src/wwElement.vue` `<template>` | UI structure — toolbar, viewers, states |
| `src/wwElement.vue` `<script>` | Vue Composition API logic: p()/pN() prop helpers, computed styles, state, library loaders, format renderers, exposed actions |
| `AI.md` | WeWeb AI assistant documentation — must stay in sync with ww-config.js |
| `package.json` | npm deps (pdfjs-dist, marked) |

## Architecture Rules

### p() / pN() convention
- `p(key, fallback)` — for strings, booleans, colors. Uses `??` so `0` and `""` are valid values.
- `pN(key, fallback)` — for numeric sizes/radii/padding. Uses `||` because `0` means "not set".
- Every `ww-config.js` property MUST have a corresponding `p()` or `pN()` call in `setup()`.

### Computed style convention
- Every style property is a `computed(() => ({ ... }))` object.
- Inline CSS values always use `.value` to unwrap refs.
- All toolbar buttons share `_btnH` for height alignment — do not override height individually.

### Emit convention
- Events fire via `emit("trigger-event", { name: "<eventName>", event: { ...payload } })`.
- Event names must match exactly what is declared in `ww-config.js` `triggerEvents[].name`.

### expose() convention
- All exposed actions are listed at the bottom of `setup()` in the `expose({})` call.
- Action function names in `expose()` must match `ww-config.js` `actions[].action` values exactly.

### Format renderers
- Each document format has: a `resolvedType` branch in the computed, a `<template v-else-if>` block, a loader function (`get<Lib>Lib`), and a handler in `loadDocument()`.
- `resetState()` must clear all state refs for every format — add new ones there.

---

## When to use agents vs skills

| Task | Use |
|------|-----|
| Add one property | `/add-property` skill |
| Add a full styled element (6+ props) | `dv-add-style-group` agent |
| Add a new file format | `/add-format` skill |
| Add a trigger event or action | `/add-action` skill |
| Rename a property key | `/rename-property` skill |
| AI.md is stale | `dv-sync-docs` agent |
| Check for drift / inconsistencies | `dv-audit-component` agent |
| After any code change | `dv-code-reviewer` agent |
| Something renders wrong / won't load | `dv-debug` agent |

---

## Change Routing (orchestration)

Before touching any file, identify the change type and follow the checklist:

### Adding a style property (color, size, radius, font...)
1. `ww-config.js` → add to `properties` with correct `type`, `section: "style"`, `bindable: true`, `defaultValue`
2. `src/wwElement.vue` script → add `p()` or `pN()` call near similar properties
3. `src/wwElement.vue` script → add or extend the relevant `computed()` style object
4. `src/wwElement.vue` template → bind the new style if the element isn't already bound
5. `AI.md` → add to the Properties list

### Adding a settings/feature-toggle property
1. `ww-config.js` → add to `properties` with `section: "settings"`, `bindable: true`
2. `src/wwElement.vue` script → add `p()` or `pN()` call (see note on OnOff below)
3. `src/wwElement.vue` template → add `v-if` / `v-show` or conditional logic
4. `AI.md` → add to the Properties list

> **OnOff boolean note:** The component defaults booleans to `true` using `computed(() => props.content?.myProp !== false)` rather than `p("myProp", true)`. Use this pattern for any toggle that should be ON by default, so WeWeb treats an unset prop as enabled.

### Adding a new document format
1. `ww-config.js` → add `{ value: "...", label: "..." }` to `documentType.options.options`
2. `src/wwElement.vue` script → `resolvedType` computed: add extension → type mapping
3. `src/wwElement.vue` script → declare state refs; clear them in `resetState()` ← must exist before step 4
4. `src/wwElement.vue` script → add library loader if a new dep is needed
5. `src/wwElement.vue` script → add render/parse handler in `loadDocument()`
6. `src/wwElement.vue` template → add `<div v-else-if="resolvedType === '...'">` block
7. `package.json` → add dep if needed (`npm install`)
8. `AI.md` → update supported formats list

### Adding a trigger event
1. `ww-config.js` → add to `triggerEvents` array with `name`, `label`, `event` shape
2. `src/wwElement.vue` script → add `emit("trigger-event", { name: "...", event: {...} })` at the right place
3. `AI.md` → add to Events list

### Adding an exposed action
1. `ww-config.js` → add to `actions` array with `action`, `label`, optional `args`
2. `src/wwElement.vue` script → implement the function
3. `src/wwElement.vue` script → add to the `expose({})` call at bottom of `setup()`
4. `AI.md` → add to Exposed Actions list

### Style/layout only
- Touch `src/wwElement.vue` only (template + `<style>`).

### Logic bug fix
- Touch `src/wwElement.vue` script only unless the bug is in property shape → also fix `ww-config.js`.
- After fixing, run `dv-code-reviewer` agent.

### Removing a property
1. `ww-config.js` → delete the property entry
2. `src/wwElement.vue` script → delete the `p()`/`pN()` call and remove from any computed style
3. `src/wwElement.vue` template → remove `:style` binding if that style object is now empty
4. `AI.md` → remove from Properties list

### Renaming a property key
Use `/rename-property` skill — it handles all 3 files atomically.

### CSS / `<style>` section only
- Class names use kebab-case (`.viewer-toolbar`, `.ctrl-btn--nav`)
- All classes are unscoped — WeWeb renders components outside shadow DOM
- Do not add `!important` — fix specificity at the selector level
- New format wrappers follow the pattern: `.<format>-wrap` (e.g. `.pdf-wrap`, `.docx-wrap`)

---

## Key Locations in src/wwElement.vue

| What | Where |
|------|-------|
| All `p()` / `pN()` prop declarations | ~line 455–540 |
| Computed styles | ~line 591–740 |
| State refs | ~line 747–768 |
| `resolvedType` computed | ~line 819 |
| `resetState()` | ~line 835 |
| Library loaders | ~line 846–898 |
| PDF renderer | ~line 901 |
| Format handlers / `loadDocument()` | ~line 950+ |
| `expose({})` call | bottom of `setup()` |

## Supported Formats (current)
pdf · image (png/jpg/jpeg/gif/webp/svg) · csv · excel (xls/xlsx/xlsm/xlsb/ods, Office Online iframe) · json · markdown (md, sanitized HTML) · word (doc/docx/docm/dotx/dotm/odt, Office Online iframe) · powerpoint (ppt/pptx/pptm/potx/potm/ppsx/ppsm/odp, Office Online iframe) · text (txt/log)

## Dependencies
- `pdfjs-dist@5.6.205` — PDF rendering (local import, version matches WeWeb NPM plugin)
- `marked@17.0.5` — Markdown → HTML (local import, version matches WeWeb NPM plugin)
