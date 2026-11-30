# AGENTS.md

Master engineering guide for AI coding agents (Claude Code, Cursor, Antigravity, Codex, etc.) customizing or extending **Folio**.

Read this file first before modifying any code. For deep dives, see:

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — Module graph, data schemas, message bus, local capture vs opt-in remote cover flow, and MV3 Service Worker lifecycle.
- [docs/UI_DESIGN_SYSTEM.md](docs/UI_DESIGN_SYSTEM.md) — `oklch.fyi`-inspired OKLCH color tokens, typography scale, `0.5px` hairline rules, component anatomy, custom scrollbar, and zero-lag custom cursor.
- [docs/CUSTOMIZATION_GUIDE.md](docs/CUSTOMIZATION_GUIDE.md) — Step-by-step modification recipes and common pitfalls for safe customization.

---

## 1. Project Identity & Non-Negotiable Invariants

Folio is a **zero-build, Manifest V3 Chrome Extension** overriding `chrome_url_overrides.newtab` with a minimalist visual bookmark gallery.

Preserve these five invariants unless the user explicitly asks to change them:

1. **Single Source of Truth (`chrome.bookmarks`)**: Never maintain a separate bookmark database. Chrome's native bookmark tree is authoritative. Store only compressed WebP thumbnails in IndexedDB (keyed by `normalizeUrl(url)`) and lightweight UI preferences in `chrome.storage.local`.
2. **Zero-Build Native ESM**: All JS files use native ES modules (`type="module"`) with zero `npm` runtime dependencies and no bundler. Users load the repo folder directly in `chrome://extensions/` and refresh UI changes with `Cmd + R`.
3. **Pure-Local Privacy by Default (`remoteCoverEnabled: false`)**:
   - In default mode, Folio MUST make **zero** third-party network requests and never send any bookmark URL off-device. Covers come exclusively from local `chrome.tabs.captureVisibleTab` when the user visits a non-excluded bookmark.
   - Optional remote cover fetching is strictly opt-in (`remoteCoverEnabled === true`) and enforces **Plan A origin-only sanitization** via `toSafePublicOrigin(url)` (strips all paths, document IDs, `?query`, `#hash`, credentials, raw IPs, and non-standard ports) plus `credentials: 'omit'` and `referrerPolicy: 'no-referrer'`.
4. **Unbypassable Exclusion Rules (Fail-Closed)**:
   - Private/internal URLs (`isPrivateOrInternalUrl`) and excluded folders (`excludedFolderIds`, auto-seeded with `公司`/`工作`/`内网`/etc. on first launch) must NEVER be captured locally, fetched remotely, or rendered with covers.
   - `force: true` on `START_BATCH_CAPTURE` ONLY bypasses thumbnail TTL expiration — it MUST NEVER bypass `meta.excluded` or `remoteCoverEnabled`.
   - If the same URL exists in both an excluded folder and a public folder, both frontend (`state.excludedKeys`) and backend (`bookmarkedMeta`) treat it as excluded.
5. **Dual Mode Compatibility (`IS_EXTENSION`)**:
   - Everything UI-related must keep working both inside Chrome (`IS_EXTENSION === true`) and over local HTTP (`python3 -m http.server`, `IS_EXTENSION === false`) via [src/shared/chrome-bridge.js](src/shared/chrome-bridge.js).

---

## 2. Repository Map

```text
folio-bookmarks/
├── manifest.json                 # MV3 manifest, permissions, newtab override, ESM background worker
├── newtab.html                   # Page skeleton, shared OKLCH + Nucleo mono SVG <defs>, sidebar, topbar layout toggle, horizontal folder tabs + sticky compact bar, unified banner, split Settings pane, modals
├── welcome.html                  # Standalone single-screen visual onboarding page (auto-opened on fresh install)
├── styles/
│   ├── folio.css                 # Full design system: OKLCH Light/Dark tokens, unified bookmark cards, horizontal tabs + fade masks, shared visual preference widgets, custom cursor & vertical overlay scrollbar
│   └── welcome.css               # Welcome page stage layout, top bar, and responsive breakpoints (inherits shared widgets from folio.css)
├── icons/                        # Extension PNG icons (16 / 32 / 48 / 128 px)
├── src/
│   ├── app.js                    # UI controller: tree model, dual layout (default horizontal tabs / sidebar), gallery, minimal favorites rail, unified banner, DnD, Spotlight, Settings, scrollbar, custom cursor
│   ├── welcome.js                # Standalone onboarding controller: live Chrome bar preview, cover mode cards, folder skip chips, skip/finish flows
│   ├── newtab-gate.js            # Early <head> launch gate & layout/sidebar pre-paint boot guard (defaults to horizontal tabs layout; handles ?source=install & launchOnNewTab fallback)
│   ├── shockwave.js              # WebGL2 Shockwave Glow renderer triggered on Spotlight search activation
│   ├── background.js             # MV3 Service Worker: install onboarding auto-open, launch routing, local capture, opt-in remote queue, alarms
│   ├── icons.js                  # Dual icon registry: Nucleo Glass (sidebar/chips) + Tabler Icons (controls) + vector SVG shortcut keycap helper
│   └── shared/
│       ├── chrome-bridge.js      # Unified Chrome API / HTTP preview mock adapter + preferences load/save
│       ├── db.js                 # IndexedDB wrapper (folio_bookmark_gallery / thumbnails)
│       └── url.js                # URL normalization, privacy/internal guards, Plan A toSafePublicOrigin, favicon & hue helpers
├── README.md                     # User-facing overview, installation, shortcuts, privacy boundaries
├── AGENTS.md                     # This file (AI agent entry point)
└── docs/
    ├── ARCHITECTURE.md           # Deep technical architecture, data schemas & runtime flows
    ├── UI_DESIGN_SYSTEM.md       # Visual tokens, layout geometry, components & micro-interactions
    └── CUSTOMIZATION_GUIDE.md    # Concrete modification recipes & gotchas
```

---

## 3. Quick "Where to Edit What" Matrix

| Goal | Primary Files | Key Symbols / Sections |
| :--- | :--- | :--- |
| Change default preferences | `src/shared/chrome-bridge.js`, `src/app.js`, `src/background.js` | `loadPreferences()`, `state.prefs`, `getSettings()` |
| Modify launch modes (newtab / action / startup / shortcut) | `manifest.json`, `src/newtab-gate.js`, `src/background.js`, `src/app.js` | `openOrFocusFolioTab()`, `findExistingFolioTab()`, `syncActionState()`, `getActiveLaunchModeCount()` |
| Modify bookmark tree / folder flattening | `src/app.js`, `src/background.js` | `buildTreeModel()`, `collectBookmarkEntries()` |
| Switch/edit page layouts (horizontal tabs / sidebar) | `newtab.html`, `src/newtab-gate.js`, `src/app.js`, `styles/folio.css` | `layoutMode`, `applyLayoutPreferences()`, `renderHorizontalFolderTabs()`, `initHorizontalTabsScrollCollapse()`, `#hfolder-deck`, `#hfolder-sticky-host` |
| Change card layout / columns / 2-row preview & View All pill | `styles/folio.css`, `src/app.js` | `.card-grid`, `.bookmark-card`, `.card-new-tag`, `getGridColumnCount()`, `createGroupMoreBar()`, `createCardElement()` |
| Modify minimal Favorites quick rail | `src/app.js`, `styles/folio.css` | `syncFavoritesSection()`, `buildFavoritesSectionElement()`, `toggleFavoriteKey()`, `.favorites-rail`, `.is-favorite-portal` |
| Modify card context menu or Edit Bookmark modal | `newtab.html`, `src/app.js`, `src/shared/chrome-bridge.js`, `styles/folio.css` | `#card-context-menu`, `#edit-bookmark-overlay`, `openBookmarkInSplitView()`, `updateBookmark()` |
| Edit Spotlight search or IME behavior | `src/app.js`, `newtab.html`, `styles/folio.css` | `openSpotlight()`, `updateSpotlightResults()`, `spotlightComposing` |
| Modify standalone onboarding page | `welcome.html`, `styles/welcome.css`, `src/welcome.js`, `src/background.js` | `finishOnboarding()`, `renderLaunchList()`, `renderCoverAndFolders()`, `onInstalled` |
| Edit unified status & guidance banner | `newtab.html`, `src/app.js`, `styles/folio.css`, `src/shared/chrome-bridge.js` | `#batch-banner`, `renderBatchBanner()`, `bannerHintDismissed`, `missingBannerSnoozeUntil` |
| Add/edit Settings controls or Health tab | `src/app.js`, `styles/folio.css` | `renderTidyContent()`, `.welcome-browser-mock`, `.welcome-mode-cards`, `.welcome-folder-chips`, `els.tidyContent` listeners |
| Change exclusion or URL sanitization rules | `src/shared/url.js`, `src/background.js`, `src/app.js` | `isPrivateOrInternalUrl()`, `toSafePublicOrigin()`, `rebuildExcludedKeySet()` |
| Change thumbnail size / WebP quality / TTL | `src/background.js` | `TARGET_WIDTH`, `TARGET_HEIGHT`, `compressBlobToWebP()`, `DEFAULT_REFRESH_DAYS` |
| Change sidebar icons (Nucleo Glass) | `src/icons.js`, `src/app.js`, `newtab.html`, `styles/folio.css` | `ICONS.glass*`, `getSidebarFolderIcon()`, `<svg><defs>` (`#ng-*` & resting `#ng-mono*`) |
| Change UI control icons & shortcut keycaps | `src/icons.js`, `src/app.js`, `styles/folio.css` | `ICONS.*` (Tabler 24x24), `renderShortcutKeycapsHtml()`, `.kbd-group` / `.kbd-cap` |
| Edit theme colors / borders / typography | `styles/folio.css` | `:root`, `[data-theme="dark"]`, `--border-hairline` (`0.5px`) |
| Edit sidebar bottom isometric boxes | `src/app.js`, `styles/folio.css`, `newtab.html` | `initSidebarBackgroundBoxes()`, `#sidebar-bg-boxes` |
| Edit floating overlay scrollbars | `src/app.js`, `styles/folio.css` | `initOverlayScrollbars()`, `suppressOverlayScrollbars()`, `.folio-scrollbar` |
| Edit zero-lag custom cursor & pill | `src/app.js`, `styles/folio.css` | `initCustomCursor()`, `resolveCursorPill()`, `.folio-cursor-pill` |
| Edit watermark footer / back-to-top | `newtab.html`, `styles/folio.css`, `src/app.js` | `#gallery-footer`, `#btn-back-to-top` |
| Update preview mock dataset | `src/shared/chrome-bridge.js` | `mockTree`, `MOCK_VISUAL_PRESETS` |

---

## 4. Design & Engineering Guardrails

1. **Theme**: Strictly achromatic (`C = 0`) Light (`oklch(0.991 0 0)`) and Dark (`oklch(0.17 0 0)`) neutrals following `prefers-color-scheme` automatically (`applyTheme()`). Only accents, Nucleo Glass sidebar icons, sidebar background boxes, and cursor semantics carry OKLCH chroma.
2. **Hairlines & Scroll**:
   - Use **`0.5px`** borders and ring hairlines sitewide (do not introduce `1px` borders).
   - Keep all native scrollbars hidden (`scrollbar-width: none` / `::-webkit-scrollbar { display: none }`) and preserve global `overscroll-behavior: none`. Horizontal scroll rails (`.favorites-rail`, `.hfolder-deck`, `.hfolder-compact-track`) must never show scrollbars and instead use dynamic `mask-image` fade cues (`.has-fade-left` / `.has-fade-right`).
   - Whenever animating a width-changing panel (sidebar or Settings split pane), call `suppressOverlayScrollbars(340)` so synthetic resize scroll events do not flash `.folio-scrollbar`.
3. **Icon Separation**:
   - Left sidebar and horizontal folder tab items use **Nucleo Glass** layered OKLCH SVGs (`ICONS.glass*`, with official monochrome `#ng-mono*` fill & stroke override at rest).
   - Every other UI button (layout toggle, sidebar collapse, settings gear, right collapse `chevrons-right`, search, card hover actions, back-to-top) uses **Tabler Icons** (`24×24`, `1.75px` round stroke).
4. **Motion & Performance**:
   - Never use `transition: all`; always name explicit CSS properties.
   - Respect `@media (prefers-reduced-motion: reduce)`.
   - Never add CSS `transition` or JS lerp/rAF delay to `.folio-cursor-pill` position (`translate3d`); keep pointer arrows on OS hardware `cursor: image-set(...)`.
   - Always revoke blob URLs (`URL.revokeObjectURL`) when clearing or replacing cached thumbnails.
5. **Copy, Docs & Security Hygiene**:
   - Keep Chinese UI copy concise, direct, UI-first (let controls speak instead of paragraphs), and free of em-dashes (`—`).
   - Proactively sync `AGENTS.md`, `docs/ARCHITECTURE.md`, and `README.md` before committing whenever architecture, layouts, preferences, or major UX behaviors change — do not wait for the user to remind you.
   - Escape every untrusted bookmark title, URL, host, and folder name with `escapeHtml()` before HTML interpolation.
   - Keep imports inside `src/shared/` sibling-relative (`./url.js`, `./db.js`), never `./shared/...`.
   - Preserve CJK IME composition guards (`isComposing`, `keyCode === 229`, `compositionend` timestamp grace) on Spotlight and global keydown handlers.

---

## 5. Verification Checklist (Run After Every Change)

### 5.1 Syntax & Security Unit Check
```bash
node --check src/app.js && \
node --check src/welcome.js && \
node --check src/newtab-gate.js && \
node --check src/background.js && \
node --check src/icons.js && \
node --check src/shared/url.js && \
node --check src/shared/db.js && \
node --check src/shared/chrome-bridge.js
```

Run the Plan A URL sanitizer invariant check whenever touching `src/shared/url.js` or `src/background.js`:
```bash
node --input-type=module -e "
import assert from 'node:assert/strict';
import { toSafePublicOrigin, isPrivateOrInternalUrl } from './src/shared/url.js';
assert.equal(toSafePublicOrigin('https://u:p@docs.google.com/d/secret?token=1#a'), 'https://docs.google.com');
for (const u of ['http://localhost:3000', 'http://10.0.0.1', 'http://192.168.1.1', 'http://[::1]', 'http://wiki.internal.company/x', 'https://jira.corp.example.com', 'https://8.8.8.8', 'https://example.com:8443']) {
  assert.equal(toSafePublicOrigin(u), null, 'Must block: ' + u);
}
assert.equal(isPrivateOrInternalUrl('http://[fd00::1]'), true);
console.log('SECURITY_OK');
"
```

### 5.2 Local HTTP Visual Preview (No Chrome Install Needed)
```bash
python3 -m http.server 8765 --bind 127.0.0.1
```
- Normal gallery: `http://127.0.0.1:8765/newtab.html` (append `?theme=light|dark` and/or `?layout=tabs|sidebar` to force specific QA states)
- Standalone onboarding page: `http://127.0.0.1:8765/welcome.html` (`newtab.html?onboarding=1` also redirects here)

### 5.3 Real Chrome Extension Reload Rules
- Edits to `newtab.html`, `welcome.html`, `styles/*.css`, `src/app.js`, `src/welcome.js`, `src/icons.js`, or `src/shared/*`: press `Cmd + R` (`Ctrl + R`) on the page.
- Edits to `manifest.json` or `src/background.js`: open `chrome://extensions/` and click the reload (`↻`) button on the Folio card to restart the MV3 Service Worker.

---

## 6. Version-Based Release Workflow (Mandatory)

Follow a strict **1 Release = 1 Branch = 1 PR = 1 Tag/Release** model:

1. **`main` strictly represents the latest published release**:
   - NEVER commit unpublished edits directly to `main`.
   - Before starting any edit, verify you are on the active release branch (`dev/vX.Y`, e.g., `dev/v0.2`). If currently on `main`, immediately create and switch to the next `dev/vX.Y` branch first.
2. **Iterate freely on `dev/vX.Y`**:
   - All changes planned for the upcoming release — whether large features or tiny copy/CSS tweaks — are committed and previewed on `dev/vX.Y`.
   - Proactively sync `AGENTS.md`, `docs/ARCHITECTURE.md`, and `README.md` alongside code changes before release.
3. **Ship when the user decides to release `vX.Y`**:
   - Update `manifest.json` `"version"` to `X.Y` (and refresh `docs/assets/preview-*.png` if the UI changed meaningfully).
   - Push `dev/vX.Y` to GitHub and open **one consolidated Pull Request** (`dev/vX.Y` -> `main`) summarizing the full release.
   - After merge into `main`, create annotated tag `vX.Y`, package a clean runtime-only `dist/folio-vX.Y.zip` (`manifest.json`, `newtab.html`, `welcome.html`, `LICENSE`, `icons/`, `src/`, `styles/`), and publish the GitHub Release `vX.Y` with the zip attached.
   - Cut the next `dev/vX.(Y+1)` branch from the updated `main` to begin the next cycle.
