# Folio UI 设计系统与交互规范文档

本文档完整记录 Folio 的视觉 Token、排版层级、组件结构、微动效与特殊交互实现，方便人类设计师或 AI Agent 在保持极简建筑感风格一致的前提下扩展界面。

---

## 1. 色彩系统（`oklch.fyi` 风格严格无彩色中性基调 + OKLCH 色轮）

定义位于 `styles/folio.css` 顶部（`:root` 与 `[data-theme="dark"]`），通过 `applyTheme()` 自动跟随浏览器/系统 `prefers-color-scheme`，无手动主题开关。

### 1.1 中性表面与文本（`C = 0` 严格无彩色，消除蓝灰/棕灰偏色）

| Token | 浅色模式（Light） | 深色模式（Dark / Obsidian） | 用途 |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `oklch(0.991 0 0)` | `oklch(0.17 0 0)` | 主画布背景 |
| `--bg-sidebar` | `oklch(0.984 0 0)` | `oklch(0.145 0 0)` | 左侧导航栏背景 |
| `--bg-surface` | `oklch(1 0 0)` | `oklch(0.185 0 0)` | 卡片、弹窗、分屏面板主体 |
| `--bg-surface-subtle` | `oklch(0.971 0 0)` | `oklch(0.215 0 0)` | 占位封面、设置子卡片、次级底面 |
| `--bg-hover` / `--bg-active` | `0.958` / `0.945` | `0.238` / `0.262` | 悬停态与选中态 |
| `--text-primary` | `oklch(0.16 0 0)` | `oklch(0.955 0 0)` | 标题与主文案 |
| `--text-secondary` | `oklch(0.36 0 0)` | `oklch(0.835 0 0)` | 次级说明与正文 |
| `--text-muted` | `oklch(0.51 0 0)` | `oklch(0.66 0 0)` | 域名、计数、辅助信息（WCAG AA >= 5.7:1） |
| `--border-hairline` | `oklch(0.885 0 0)` | `oklch(0.285 0 0)` | 全站统一的 **`0.5px`** 精致描边 |
| `--border-strong` | `oklch(0.79 0 0)` | `oklch(0.38 0 0)` | 悬停边框与弹窗轮廓 |
| `--accent` | `oklch(0.55 0.175 266)` | `oklch(0.73 0.16 270)` | 主强调色（Periwinkle Indigo） |
| `--danger` | `oklch(0.56 0.19 25)` | `oklch(0.7 0.17 24)` | 删除/清空等危险操作 |
| `--workspace-grain` | 无彩色黑色微粒 SVG (`240×240`) | 无彩色白色微粒 SVG (`240×240`) | 内容区 `.workspace::before` 哑光纸感/矿物噪点（平铺 `200px`） |
| `--workspace-grain-opacity` | `0.06` | `0.068` | 内容区背景噪点强度（严格置于卡片下层 `z-index: 0`） |

### 1.2 感知均匀 OKLCH 图标色轮
左侧栏图标渐变和底部交互网格共用一组相同明度/色度（浅色 `--ok-l-hi: 0.72 / --ok-l-lo: 0.56`，深色自动提亮至 `0.78 / 0.61`）、仅按色相 `H` 步进的 OKLCH 变量：
- Indigo `268` · Blue `242` · Cyan `206` · Teal `182` · Emerald `156` · Amber `68` · Rose `8` · Violet `304`

---

## 2. 排版与描边规范

- **字体栈**：`--font-sans`（`"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", ...`），数字与计数开启 `font-variant-numeric: tabular-nums`。
- **核心字号层级**：
  - 页面内文件夹标题（`.section-heading` 与 `.folder-view-title` 保持严格一致）：`22px` / `660`
  - 设置分屏四级层次：面板一级标题 `20px` > 分组卡片标题 `17px` > 条目标题 `14px` > 辅助说明 `13px`
  - 卡片标题与正文：`--text-body`（`15px`）；域名/角标：`--text-sm`（`13px`）
- **0.5px 全站描边与交汇节点装饰**：顶栏底部常驻 `0.5px` 描边、侧栏与分屏分割线、卡片轮廓与阴影环、按钮/表单边框全部统一为 `0.5px`；页面内分组标题下方、横向布局吸顶收起态 Tabs 底部与设置面板 Tabs 下方均不加分割线。在结构分割线交汇处使用全圆角（`stroke-linecap="round"`）且带 `~3px` 呼吸留白的十字形（`+`）与 T 型（`├` / `┤`）端点装饰（`--divider-joint-cross`、`--divider-joint-t-right`）。

---

## 3. 布局结构与响应式断点

```text
┌────────────┬────────────────────────────────────────┬─────────────────┐
│ #sidebar   │ #workspace (flex: 1, min-width: 0)     │ #settings-pane  │
│ 248px /    │ ┌────────────────────────────────────┐ │ 0px -> 420px    │
│ 72px rail  │ │ #topbar (sticky, 64px, 0.5px btm)  │ │ (flex 分屏推挤) │
│            │ │ [搜索触发器]           [设置图标]  │ │                 │
│ 文件夹树   │ ├────────────────────────────────────┤ │ 常规设置 | 体检 │
│            │ │ #gallery-root                      │ │ 分组卡片列表    │
│            │ │  • 顶部收藏条 (.favorites-rail)    │ │                 │
│ 底部交互   │ │  • 1–6 列 16:10 卡片网格           │ │                 │
│ 网格背景   │ │ #gallery-footer (FOLIO 水印 + ↑)   │ │                 │
└────────────┴────────────────────────────────────────┴─────────────────┘
```

- **动态卡片列数（`.card-grid`）**：`grid-template-columns: repeat(auto-fill, minmax(max(170px, calc((100% - 80px - 1px) / 6)), 1fr))` —— 视口宽时最多 6 列，当右侧设置分屏展开压缩 `#workspace` 或窗口缩窄时自动平滑重排为 5 列 → 4 列 → 3 列 → 2 列 → 1 列。
- **顶部收藏条（`.favorites-rail`）**：横向单行卡片宽度采用 `max(156px, calc((100% - 96px) / 6.5))`，宽屏下最多同屏露出 6.5 张卡片（6 张完整卡片 + 第 7 张露出一半作为可横向滚动提示），窄视口下保持最小宽度并自由横滑。
- **响应式断点**：
  - `<= 1200px`：主内容左右内边距收窄至 `24px`，`#settings-pane` 宽度调整为 `380px`。
  - `<= 960px`：`#settings-pane` 由 flex 分屏平滑降级为右侧 `position: fixed` 抽屉浮层。
  - `<= 720px`：`#sidebar` 切换为左侧抽屉（`248px`）+ 半透明遮罩 `#sidebar-backdrop`，卡片网格单列展示。

---

## 4. 图标体系（严格双轨制）

定义集中于 [src/icons.js](../src/icons.js)，线性渐变 `<defs>` 定义在 [newtab.html](../newtab.html#L11-L58)：

1. **左侧边栏导航图标（Nucleo Glass 风格）**：
   - 双层磨砂玻璃 + 高光描边叠加 OKLCH 渐变底色（`glassAllGrid`, `glassInbox`, `glassWork`, `glassForum`, `glassVisual`, `glassGlobe`, `glassTools`, `glassCode`, `glassSpec`, `glassAi`, `glassFolder`）。
   - 由 `getSidebarFolderIcon(title, isActive)` 按中英文语义关键字自动匹配；左侧边栏收起采用「覆盖收起」模式（`248px ↔ 72px`），Logo、顶部入口图标与全部 `32×32px` 文件夹图标共用 `x = 36px` 中轴线保持原尺寸原位锚定，右侧文字、计数、箭头与收起图标随边栏右沿滑过原地淡出。
2. **其余全部 UI 图标（Tabler Icons 规范）**：
   - 统一 `viewBox="0 0 24 24"`、`stroke-width="1.75"`、圆角端点与连接（`sidebarCollapse`, `sidebarExpand`, `sidebarRightCollapse` 双右箭头, `search`, `settings`, `refresh`, `copy`, `move`, `star`, `starFilled`, `arrowRight`, `arrowUp`, `trash`, `plus`, `close`, `menu`, `chevron`）。

---

## 5. 特色组件与微交互实现

### 5.1 左侧栏底部可交互背景网格（`#sidebar-bg-boxes`）
- 灵感源自 Aceternity UI Background Boxes，位于 `initSidebarBackgroundBoxes()`（[src/app.js](../src/app.js)）。
- 高度 `24vh`（`min-height: 128px; max-height: 220px`），通过等距倾斜变换构建 `14×16` 网格，叠加从底到顶透明度 `1 → 0` 的渐变遮罩 `.sidebar-boxes-fade`。
- 鼠标移入单元格瞬间点亮随机 OKLCH 柔和色块，移出后平滑拖尾衰减（`1.4s`）。侧栏收起时自动淡出并禁用指针事件。

### 5.2 零占位悬浮滚动条与防闪烁机制（`.folio-scrollbar`）
- 全站隐藏原生滚动条并设置 `overscroll-behavior: none` 锁定顶部/底部边界防 macOS 橡皮筋抖动。
- `initOverlayScrollbars()` 创建全局垂直/水平两条 `4px` 胶囊滑块，仅在**真实位移 `>= 1px`** 时出现并在 `750ms` 无滚动后淡出。
- 主页面垂直滚动条实时锚定 `#workspace` 的右边缘（`wsRect.right`）且从顶栏下方起始：设置展开时自然落在内容区与设置分屏的交界线之间，设置收起后自动回到屏幕最右侧。
- 侧栏或设置分屏做宽度弹性动画时调用 `suppressOverlayScrollbars(520)` 屏蔽布局压缩引发的合成 `scroll` 事件，彻底消除 `.favorites-rail` 滚动条闪烁。

### 5.2.1 三级物理弹性动效体系（CSS `linear()` Spring Tokens）
定义位于 `styles/folio.css` `:root`，基于阻尼谐振物理方程生成三组原生 `linear()` 弹性曲线，并将空间位移动效与非空间淡入淡出严格解耦：
- **`--ease-spring-smooth`（`ζ = 0.76`，~2.5% 微过冲，`440ms`）**：用于侧边栏收起/展开（`#sidebar`）、设置分屏抽屉（`#settings-pane`）、吸顶精简标签栏（`.hfolder-compact-bar`）、弹窗与 Spotlight（`dialogPop`）及卡片回落，克制顺滑不引发重排抖动。
- **`--ease-spring-snappy`（`ζ = 0.66`，~6.3% 过冲，`340ms`）**：用于开关滑块（`.setting-switch`）、分段滑块（`.segmented-thumb`）、吸顶标签下划线、按钮按压反馈（`:active`）、卡片悬浮操作条、右键菜单及悬浮指针内层胶囊（`.folio-cursor-pill-inner`）。
- **`--ease-spring-bouncy`（`ζ = 0.60`，~9.5% 过冲，`480ms`）**：用于书签卡片悬浮抬升与微倾（`.card-stage`）、文件夹扇形预览微卡（`.folder-mini-card`）、横向文件夹卡片与 Toast 弹出。
- **`--ease-out`（`cubic-bezier(0.22, 1, 0.36, 1)`）**：严格保留给 `opacity`、`color`、`background-color`、`border-color`、`box-shadow` 等非空间属性，避免色彩与透明度过冲。外层 `#folio-cursor-pill` 依然保持 0ms 零过渡硬追踪。

### 5.3 零延迟自定义鼠标指针（参考 Nyx UI Custom Cursor）
- 实现于 `initCustomCursor()`（[src/app.js](../src/app.js)）与 `styles/folio.css` 末尾，仅在 `@media (hover: hover) and (pointer: fine)` 桌面端启用：
  - **指针本体（0ms 延迟）**：动态生成 `24×24`（1x）与 `48×48`（2x Retina）矢量几何箭头 SVG Data URI，通过 `cursor: image-set(...) 3 2` 交给系统硬件光标合成层渲染。默认态随明暗主题自动反色，交互区域按语义切换 6 种 OKLCH 配色（Indigo / Blue / Teal / Violet / Amber / Rose），输入框自动保留原生 `text` 光标。
  - **悬浮语义胶囊（`#folio-cursor-pill`）**：监听高频 `pointerrawupdate` + `pointermove` 直接同步写入 GPU `translate3d`（外层无 `transition`、无缓动插值、无每帧重排），仅在跨元素 `pointerover` 时更新文案与配色，靠近视口右/下边缘时自动反向避让防裁切。

### 5.4 Spotlight 搜索与中文输入法（IME）防误触
- 快捷键 `Cmd + K`、`/` 或画廊内直接打字唤起。
- 通过 `compositionstart` / `compositionend` + `e.isComposing` + `e.keyCode === 229` + 结束组合后 `80ms` 防抖窗口，确保中文拼音输入法按回车确认候选词时不会误触发打开书签。

### 5.5 极简水印页脚（`#gallery-footer`）
- 灵感源自 Aceternity 水印页脚：底部居中大号低透明度 `FOLIO` 字标（独立 `overflow: hidden` 裁切层防止底部溢出），左侧放置 `36×36` 圆形 Tabler `arrow-up` 回到顶部按钮，右侧并排展示 `Bonjour!`、`Follow`（X）、`GitHub` 三个带品牌矢量图标的 `0.5px` 描边胶囊外链。
