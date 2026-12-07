# 實作架構計畫書 (Implementation Plan)：隱番圖鑑庫 (AniAtlas)

> 本計畫依據 `PRD.md` 編撰，嚴格遵守純靜態多頁式架構（HTML5 + 外部共用 `style.css` + 原生 `script.js`），**絕不使用任何前端框架或編譯工具鏈**。

---

## 1. 專案多頁檔案目錄結構樹

```text
Anime-encyclopedia/
├── PRD.md                    # 產品需求文件（唯一真相來源）
├── implementation_plan.md    # 技術實作架構計畫書
├── index.html                # 首頁：網站門面、快速記憶標籤捷徑、冷門精選、四步驟指南
├── catalog.html              # 全部動漫圖鑑：現有全部動漫清單、多維度標籤反查與模糊搜尋
├── gems.html                 # 冷門遺珠專區：四大主題冷門策展、低調神作推薦與鑑賞避雷指南
├── submit.html               # 尋番協尋與收錄投稿：標籤編修準則、FAQ 摺疊、雙向互動表單
├── style.css                 # 全站共用樣式表（:root 變數、Flexbox/Grid、RWD 斷點）
├── script.js                 # 全站共用原生 JS（漢堡選單、18 部動漫資料庫、標籤搜尋、Modal、FAQ/表單）
└── img/                      # 專屬視覺圖片素材目錄
    ├── hero-archive.png      # 首頁主視覺 Hero Banner
    ├── banner-catalog.png    # 圖鑑頁頂部副 Banner
    ├── banner-gems.png       # 冷門遺珠頁頂部副 Banner
    ├── banner-submit.png     # 尋番投稿頁頂部副 Banner
    └── posters/              # 作品專屬矢量海報視覺圖（SVG，確保離線與 GitHub Pages 零破圖）
```

> **架構合規確認**：目錄內**無** `package.json`、`package-lock.json`、`node_modules`、`src/` 或任何 `.jsx` / `.vue` / Tailwind 設定檔，可於任何瀏覽器或 GitHub Pages 直接開啟運行。

---

## 2. 全站色彩計畫、`:root` CSS 變數與 RWD 斷點規劃

### 2.1 `style.css` `:root` 變數設計
```css
:root {
  /* 核心色彩計畫 */
  --bg-main: #0F1420;        /* 深海夜幕藍：全站主背景 */
  --bg-surface: #171E2E;     /* 深靛石板藍：導覽列、篩選區與頁尾 */
  --bg-card: #1E273B;        /* 霧夜深藍：動漫卡片與面板背景 */
  --bg-card-hover: #243049;  /* 卡片懸浮提亮層 */
  --border-subtle: #2D3A54;  /* 微光細邊框 */

  --color-primary: #F5B041;  /* 琥珀燈塔金：主 CTA 按鈕與重點標示 */
  --color-primary-hover: #F7C166;
  --color-accent: #38BDF8;   /* 螢光青碧藍：標籤膠囊與互動高亮 */
  --color-rare: #FB7185;     /* 緋紅茜草色：極冷門遺珠徽章與警示提示 */
  --color-success: #34D399;  /* 翡翠綠：表單送出成功與經典標記 */

  --text-primary: #F1F5F9;   /* 柔霧象牙白：主標題與內文 */
  --text-muted: #94A3B8;     /* 銀灰月光：年份、集數與次要說明 */

  /* 字體與排版系統 */
  --font-heading: 'Noto Serif TC', Georgia, serif;
  --font-body: 'Noto Sans TC', -apple-system, BlinkMacSystemFont, sans-serif;

  /* 間距與圓角 */
  --radius-sm: 6px;
  --radius-md: 12px;
  --radius-lg: 18px;
  --radius-pill: 999px;
  --shadow-card: 0 12px 30px rgba(4, 8, 18, 0.45);
  --container-max: 1200px;
}
```

### 2.2 RWD 響應式斷點規劃
- **桌面版（`> 1024px`）**：導覽列完整展開；動漫圖鑑與策展卡片採 3 欄 CSS Grid（`repeat(3, minmax(0, 1fr))`）；Modal 為左右雙欄視覺配置。
- **平板版（`@media (max-width: 1024px)`）**：卡片網格切換為 2 欄；導覽間距微調以維持單行排列。
- **手機版（`@media (max-width: 768px)`）**：
  - 頂部導覽列收合為右側漢堡按鈕（`#nav-toggle`），點擊由 `script.js` 切換 `.is-open` 展開垂直選單。
  - 全站多欄卡片（核心特色、精選冷門、全部動漫網格、策展專區、Footer 欄位）全面轉為**單欄直向排版（`grid-template-columns: 1fr`）**。
  - 標籤篩選列按鈕維持易於觸控的最小高度（`40px`），並自動換行排列避免水平溢出。

---

## 3. 四個獨立分頁區塊拆解與共用腳本規劃

### 3.1 跨頁統一導覽列 (`<header>` + `<nav>`) 與頁尾 (`<footer>`)
- 導覽連結一律採用乾淨相對路徑：
  - `index.html`（首頁）
  - `catalog.html`（全部動漫圖鑑）
  - `gems.html`（冷門遺珠專區）
  - `submit.html`（尋番與投稿）
- 每個頁面於對應導覽 `<a>` 標籤加入 `class="nav-link active"` 與 `aria-current="page"`。

### 3.2 各分頁 `<main>` 內的 `<section>` 階層拆解

#### A. `index.html`（首頁）
1. `<section class="hero">`：全寬深夜檔案館視覺 Banner、H1 主標、副標說明、「瀏覽全部動漫」與「探索冷門遺珠」雙 CTA 按鈕。
2. `<section class="quick-tags-section">`：想不到片名嗎？點擊記憶線索快速尋番（6–8 個高頻記憶標籤膠囊，點擊帶 `?tag=...` 導向 `catalog.html`）。
3. `<section class="features-section">`：3 欄核心特色卡片（全部作品一覽、多維度標籤交集、冷門神作挖掘）。
4. `<section class="featured-gems-section">`：本週冷門神作精選（3 部高評價冷門作品摘要卡片，附「用標籤找相似作品」與「看全部圖鑑」按鈕）。
5. `<section class="steps-section">`：標籤反查 4 步驟流程圖解（回想片段 ➔ 勾選多維度標籤 ➔ 交集縮小名單 ➔ 確認作品資訊）。

#### B. `catalog.html`（全部動漫圖鑑與標籤反查）
1. `<section class="page-banner">`：頁面標題、收錄總數說明（站內現有全部 18 部動漫一覽）。
2. `<section class="finder-panel">`：
   - 關鍵字／模糊劇情線索搜尋框（`#search-input`）
   - 篩選邏輯切換（符合「全部已選標籤 (AND)」或「任一標籤 (OR)」）與排序選單（預設收錄順序 / 冷門度高到低 / 年份新到舊）
   - 四大標籤維度群組（題材與世界觀、敘事與氛圍、角色與記憶線索、冷門度與規格）
   - 狀態列：即時顯示「目前顯示 `X` / 18 部現有動漫」與「清除篩選，顯示全部動漫」按鈕。
3. `<section class="catalog-grid-section">`：全部動漫卡片列表容器（`#anime-grid`），以及無符合結果時的貼心提示與一鍵恢復全部按鈕（`#empty-state`）。
4. `<div class="modal-backdrop" id="anime-modal" role="dialog">`：點擊任一作品卡片開啟完整資料彈窗（海報、原名/別名、年份/集數、冷門等級、完整劇情與記憶線索關鍵字、標籤連動按鈕）。

#### C. `gems.html`（冷門遺珠專區）
1. `<section class="page-banner">`：副標題與冷門策展宣言。
2. `<section class="curator-standard">`：冷門遺珠評選標準說明（區分「極冷門遺珠」與「小眾口碑」）。
3. `<section class="curated-collections">`：四大冷門策展主題區塊（燒腦懸疑與時間迴圈、異色美學與實驗動畫、治癒公路與日常微光、硬派科幻與群像劇），每區列出精選冷門作品與「於圖鑑中以相同標籤檢索」連動連結。
4. `<section class="viewing-guide">`：3 欄冷門動漫鑑賞避雷指南（給慢熱節奏兩集機會、擁抱獨特復古美術、留意非線性敘事）。

#### D. `submit.html`（尋番協尋與收錄投稿）
1. `<section class="page-banner">`：頁面主旨說明。
2. `<section class="tagging-rules">`：3 欄標籤維度設計與百科收錄準則。
3. `<section class="faq-section">`：原生 JS 驅動的常見尋番與系統 FAQ 手風琴摺疊區塊（4 題）。
4. `<section class="form-section">`：雙模式互動表單（「推薦冷門動漫收錄」／「提供記憶線索請求協尋」），含必填驗證、標籤複選框與即時送出預覽回饋。

### 3.3 `script.js` 原生 JavaScript 模組規劃
- `initMobileNav()`：綁定漢堡按鈕開合選單、點擊連結或視窗放大時自動復位。
- `ANIME_CATALOG`（18 部真實動漫資料常數）：涵蓋冷門遺珠與經典代表作（如《蟲師》、《物怪 Mononoke》、《奇諾之旅》、《四疊半神話大系》、《永生之酒 Baccano!》、《Odd Taxi 奇巧計程車》、《電腦線圈》、《灰羽連盟》、《少女終末旅行》、《Sonny Boy 漂流少年》、《水星領航員》、《昭和元祿落語心中》、《乒乓 Ping Pong》、《惑星奇航 Planetes》、《來自深淵》、《命運石之門》、《吊帶襪天使》、《地球防衛少年》），每部均含：中文名、原文名、別名、年份、集數、冷門等級（`極冷門遺珠` / `小眾口碑` / `經典代表`）、標籤陣列、記憶線索關鍵字、詳細劇情簡介與專屬海報路徑。
- `initCatalogPage()`：解析網址 `?tag=` 參數、動態渲染標籤按鈕群、執行關鍵字與多標籤 AND/OR 交集運算、即時更新結果數、開啟與關閉作品詳情 Modal。
- `initFaqAccordion()` & `initSubmitForm()`：處理手風琴展開狀態（`aria-expanded`）與表單驗證提示。

---

## 4. 網站專屬圖片素材清單

| 檔案名稱 | 用途位置 | 畫面描述 | 建議長寬比 |
| --- | --- | --- | --- |
| `img/hero-archive.png` | `index.html` Hero Banner | 深夜日式檔案圖書館室內，書架擺滿動畫設定集與膠捲盒，暖琥珀桌燈與漂浮藍色光點營造尋寶神秘感，無文字。 | `16:9` |
| `img/banner-catalog.png` | `catalog.html` 頁首底圖 | 深藍夜色背景上漂浮的索引卡片、放大鏡光暈與青藍色標籤網格視覺，科技典藏風格，無文字。 | `21:9` |
| `img/banner-gems.png` | `gems.html` 頁首底圖 | 深海藍岩層中閃耀著溫暖金光的琥珀結晶與老式錄影帶，象徵被挖掘的冷門神作遺珠，無文字。 | `21:9` |
| `img/banner-submit.png` | `submit.html` 頁首底圖 | 深夜書桌特寫，打開的筆記本繪有動畫分鏡草圖與鉛筆，旁有暖色檯燈與茶杯，無文字。 | `21:9` |
| `img/posters/*.svg` | `catalog.html` / `gems.html` / `index.html` 作品卡片 | 18 張依各部動漫題材與主色調繪製的極簡幾何典藏海報插畫（SVG 向量檔），確保 100% 離線與跨平台清晰顯示、零破圖。 | `3:4` |

---

## 5. 待確認規格細節提問清單（供 Phase 2 擴充參考）
1. **標籤篩選預設交集模式**：當使用者同時勾選 2 個以上標籤（例如「時間迴圈」+「銀髮角色」）時，目前預設採用 **嚴格交集 (AND)** 精準縮小範圍，並提供按鈕可一鍵切換為 **聯集 (OR)**；後續是否需要增加「排除特定標籤（NOT）」功能？
2. **個人收藏片單功能**：目前為純靜態無登入架構，後續是否需要透過瀏覽器 `localStorage` 加入「我的待補冷門清單（書籤收藏）」？
3. **擴充動漫筆數**：目前首版先收錄 18 部高代表性冷門與經典作品，後續是否要開放匯入更多季番資料或依年代（1990s / 2000s / 2010s / 2020s）細分篩選？
