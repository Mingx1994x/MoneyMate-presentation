## 專案概要

Money Mate 成果發表（2026/12/18）用的互動式簡報。發表時邊講邊參照，Demo 段落切到線上網站操作。

- 時程：12/13 前簡報初稿、12/16 前演練 1 次（產品 repo 的 PRD 20.2）。
- 內容依據：PRD 第二十五節（建議簡報順序）、第二十節（每位組員要說出的 5 點）、第二十六節（AI 協作紀錄）。
- 逐頁大綱：待討論。
- 為什麼獨立成一個 repo：產品 repo（`MoneyMate`）有分支保護和 PR 流程，簡報要改很多次，放在那邊負擔太重。目錄結構照「之後可以整個搬進產品 repo 的 `presentation/`」來設計。

## 技術選擇

- Vite ＋ Tailwind CSS v4（`@tailwindcss/vite`）＋原生 JS，不用 Vue、Nuxt。
- 用 Vite：要沿用網站的 Tailwind 主題就必須建置；開發時改完畫面會自動更新。
- 網站的樣式和圖示資料從產品 repo 複製一份放在 `src/theme/`（見「從產品 repo 複製的檔案」）。

## 目錄結構

```
├── CLAUDE.md
├── package.json        # vite、tailwindcss、@tailwindcss/vite、vite-plugin-singlefile
├── vite.config.js
├── index.html          # 外框：翻頁、講者備註
├── style-guide.html    # 風格樣本（顏色、像素框、按鈕、圖示），只在 npm run dev 看得到
├── src/
│   ├── main.js         # 進入點：畫面、按鍵、進度條、總覽
│   ├── deck.js         # 翻頁的狀態（第幾頁、第幾條）
│   ├── style-guide.js  # 風格樣本的內容
│   ├── pixel-icon.js   # 把像素圖示畫成 SVG
│   ├── brand-sprites.js # 技術的 Logo（Nuxt、NestJS、GitHub），重畫成像素風
│   ├── style.css       # import theme/main.css，再加簡報專用的樣式
│   ├── slides.js       # 每頁的文字和講者備註（組員主要改這裡）
│   ├── cover.js        # 封面、Demo 頁
│   ├── team.js         # 組員卡片
│   ├── product.js      # 產品的難點、功能卡片
│   ├── tech.js         # 使用的技術、系統架構圖
│   ├── modal.js        # Modal（蓋住整個畫面的視窗）
│   ├── er.js           # 資料表關聯圖（ER 圖），照產品 repo 的 schema.prisma
│   ├── dev.js          # 開發的功能、遇到的難點
│   ├── widgets.js      # 互動小工具
│   ├── theme/          # 從產品 repo 複製的檔案，不要改
│   │   ├── main.css
│   │   └── pixel-sprites.ts
│   ├── avatars/        # 組員的 GitHub 頭像，檔名是 GitHub 帳號
│   └── fonts/          # Jersey 15、Silkscreen 的 woff2
└── dist/index.html     # build 後的單一檔案，現場雙擊打開
```

## 常用指令

```bash
npm ci
npm run dev       # 開發，改完自動更新
npm run build     # 產生 dist/index.html
```

## 從產品 repo 複製的檔案

| 這裡的檔案                   | 產品 repo 的來源                      |
| ---------------------------- | ------------------------------------- |
| `src/theme/main.css`         | `frontend/app/assets/css/main.css`    |
| `src/theme/pixel-sprites.ts` | `frontend/app/utils/pixel-sprites.ts` |

- 複製時在下面記下來源的 commit，之後要同步就整個重新複製，所以**不要直接改這兩個檔案**，簡報要調整的樣式寫在 `src/style.css`。
- 複製來源的 commit：`a9cc183`（`dev`，2026/12/07）
- `main.css` 用的是 Tailwind v4 的語法，`tailwindcss` 的版本對齊產品 repo 的 `frontend/`（目前是 4.3）。

## 風格：沿用網站的主題

- 直接用網站的 class，不要自己另訂顏色或字體：
  - 顏色：`forest`、`coin`、`mint`、`moss`、`tomato`、`parchment`、`paper`、`ink` 等（例如 `bg-forest`、`text-coin`），完整清單在 `main.css` 的 `@theme`。
  - 字體：數字用 `font-pixel`，Logo 用 `font-logo`，中文用預設的 `font-sans`。
  - 元件：像素框 `.card`、`.card-dark`、`.card-coin`、`.card-mint`、`.card-red`、`.card-orange`，標籤 `.chip`，缺角 `notch`。
- 簡報專用的樣式（頁面尺寸、翻頁、講者備註、列印）寫在 `src/style.css`。
- 圖示：import `src/theme/pixel-sprites.ts`，照產品 repo `frontend/app/components/PixelIcon.vue` 的寫法用 JS 畫成 SVG。
- 技術的 Logo 放在 `src/brand-sprites.js`（`theme/` 不能改），格式和 `pixel-sprites.ts` 相同，一樣用 `pixelIcon()` 畫。以 Simple Icons（CC0）的官方圖形為底稿，縮成 24 格再手工整理，顏色用品牌官方色；畫成 48px 或 72px，每格才會剛好是整數 px。

## 現場要能離線雙擊打開

- build 用 `vite-plugin-singlefile`，把 JS、CSS、字體全部包進 `dist/index.html`。內嵌的 script 不受 `file://` 限制；一般的 Vite 產出是用外部 module 載入，從 `file://` 打開會一片空白。
- 不連 CDN、不連 Google Fonts：
  - `Jersey 15`、`Silkscreen` 下載 woff2 放進 `src/fonts/`，自己寫 `@font-face`。
  - 中文不放 `Noto Sans TC`（檔案太大），用系統的蘋方、微軟正黑體；`main.css` 的 `--font-sans` 本來就會退回這兩個。
- 圖表用 CSS 或 SVG 自己畫；真的要用套件，要能一起包進單一檔案。
- 驗收：`npm run build` 後關掉網路，在 Chrome 和 Safari 直接雙擊 `dist/index.html`，每一頁都要正常。
- 另外準備一份 PDF 備用：寫 `@media print`，用瀏覽器列印時一頁一張。

## 內容與互動

- 每頁的文字和講者備註都寫在 `src/slides.js`，組員只改這裡，不用碰版面。
- 按「下一步」的兩種方式（`main.js`），一頁用其中一種：
  - 逐條出現：加上 `data-item` 的元素，按一次出現一個，全部出現後才翻頁。
  - 分頁：第 n 步只顯示 `data-panel` 含 n 的內容，`data-tab` 含 n 的按鈕標成選到（`aria-selected`，再加上 `data-selected-class` 寫的 class）。值可以是好幾步，用空白隔開，例如 `data-tab="2 3"`。按鈕加 `data-show="n"`，點了就切到第 n 步。例如從本機開發到上線（`tech.js` 的 `architecture()`）。
- 依序入場（不佔「下一步」）：容器加 `.stagger`，子元素用 `style="--i: n"` 標順序，翻到這頁就一個接一個浮上來，前一個跑到一半下一個接著出來（`style.css`）。例如組員卡片（`team.js`）、我們想解決的難點、我們對產品的想像與規劃（`product.js` 的 `problems()`、`features()`）。容器再加 `data-item` 的話，改成按一次「下一步」才整組入場。
- Modal（`modal.js` 的 `modalTrigger`）用按鈕打開，不佔「下一步」；可以用按鈕、點背景、Esc 關掉，開著時按翻頁鍵只會關掉 Modal。Esc 在有 Modal 開著時只關 Modal，沒有才切換總覽。例如 shinn「開發的功能」的資料庫卡片（資料表關聯由 shinn 介紹，從本機開發到上線頁不放）。
  - 不要把 Modal 做成「下一步」的一步：它蓋住翻頁按鈕，用滑鼠只能先關掉，關掉後不管回到哪一步，往另一個方向翻都會再打開它，一直繞圈。
- 講者備註的做法待決定（按鍵切換顯示，或另開一個同步翻頁的視窗）。
- 互動小工具候選（待確認）：問卷 → 目標 → 里程碑、「一句下一步」的判斷順序、財富自由年齡的逐年模擬。
- 計算一律照 PRD 第十五節，結果要和網站一致。寫之前先對照產品 repo 的 `backend/src/modules/goals/goal-progress.ts`、`backend/src/modules/goals/fire-age.ts`、`backend/src/modules/dashboard/next-step.ts`。驗算案例：40 歲、年支出 60 萬、年儲蓄 60 萬、現在資產 500 萬 → 51 歲（PRD 15.7）。
- 推算結果和網站一樣標示「估計，非投資建議」。
- Demo 段落用線上網站和 Demo 帳號 `demo@moneymate.local`。**簡報裡不寫密碼**。

## 語言與協作

- 簡報文字、程式註解都用繁體中文。
- commit 格式和產品 repo 相同：`<gitmoji> <type>: <中文標題>`，例如 `✨ feat: 加上財富自由年齡的互動頁`。
