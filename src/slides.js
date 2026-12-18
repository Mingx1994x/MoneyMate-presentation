/*
 * 簡報內容，組員只要改這個檔案。
 *
 * SECTIONS：段落，照順序就是畫面底部進度條的一站一站。
 * SLIDES：頁面，照順序就是播放順序。每頁可以寫：
 *   section  屬於哪個段落，要和 SECTIONS 裡的名稱一樣（必填）
 *   title    頁面標題（必填）
 *   github   GitHub 帳號，標題左邊會放這個人的頭像
 *   items    逐條出現的內容，每按一次「下一步」多顯示一條
 *   body     標題下面的其他內容，寫 HTML
 *   full     整頁自己排版，寫 HTML；寫了就不顯示段落、標題、items 和 body
 */
import { COVER, demo } from './cover.js'
import { devFeatures, difficulties, difficulty } from './dev.js'
import { features, problems } from './product.js'
import { team } from './team.js'
import { erDiagram } from './er.js'
import { architecture, techStack } from './tech.js'

// 正式機
const SITE = 'https://money-mate-tan.vercel.app'

export const SECTIONS = ['開場', '技術架構', '前端 Demo', '後端開發', '結尾']

export const SLIDES = [
  // ---------- 開場 ----------
  { section: '開場', title: '封面', full: COVER },
  {
    section: '開場',
    title: '組員與分工',
    // name 是簡報上的稱呼，要和後面各頁標題的名字一樣（例如「Aiden：開發的功能」）；github 是 GitHub 帳號，頭像用 src/avatars/ 裡同名的圖
    body: team([
      { name: 'ya_meow', github: 'Mingx1994x', role: 'PM＋前端', work: ['進度與驗收', '首頁、問卷', '目標頁'] },
      { name: 'GianniW', github: 'Gianni1203', role: '前端', work: ['登入、帳戶、記帳', '帳單、貸款畫面', '共用元件'] },
      { name: 'Jason', github: 'Jasongood1', role: '後端・帳務核心', work: ['帳戶、分類、交易', 'Dashboard API', '交易列表頁'] },
      { name: 'shinn', github: 'py-www', role: '資料庫＋後端', work: ['資料表、示範資料', '登入、問卷、目標', '財富自由年齡'] },
      { name: 'Aiden', github: 'aiddchen', role: '後端・平台', work: ['後端骨架、CI', '後端部署', '貸款、帳單'] },
    ]),
  },
  {
    section: '開場',
    title: '我們想解決的難點',
    // icon 可用的名稱見 style-guide.html
    body: problems([
      { icon: 'hourglass', problem: '記帳步驟過於繁瑣，容易漏記，最後就放棄', answer: '快速記帳：填金額、點分類就存好' },
      { icon: 'wallet', problem: '財務資料分散在不同帳戶、App 和表格', answer: '現金、銀行、投資、信用卡，一頁看到合計' },
      { icon: 'clock', problem: '帳單、貸款分開管理，容易忘記繳費', answer: '首頁提醒逾期和 14 天內到期的帳單' },
    ]),
  },
  {
    section: '開場',
    title: '我們對產品的想像與規劃',
    body: features({
      lead: '不要求使用者更自律，而是讓系統更好用',
      list: [
        { icon: 'castle', name: '財富自由試算', text: '照現在的存錢速度，<br>算出幾歲可以財富自由' },
        { icon: 'flag', name: '目標里程碑', text: '大目標拆成一站一站，<br>只看下一站還差多少' },
        { icon: 'bank', name: '貸款還款試算', text: '算出每月該還多少，<br>以及預估總利息' },
        { icon: 'receipt', name: '帳單與資金提醒', text: '繳費自動記帳，<br>14 天內的錢夠不夠付' },
      ],
      note: '試算結果為估計，非投資建議',
    }),
  },

  // ---------- 技術架構 ----------
  {
    section: '技術架構',
    title: '使用的技術',
    body: techStack([
      {
        icon: 'nuxt',
        label: '前端',
        name: 'Nuxt 4',
        items: {
          樣式: 'Tailwind CSS 4',
          圖表: 'Chart.js',
          型別: 'openapi-typescript',
          測試: 'Playwright',
          部署: 'Vercel（dev、main 兩套）',
        },
      },
      {
        icon: 'nestjs',
        label: '後端',
        name: 'NestJS 12',
        items: {
          資料: 'Prisma 7、PostgreSQL 16',
          登入: 'JWT、bcrypt、throttler',
          驗證: 'class-validator＋DTO',
          文件: 'Swagger（OpenAPI）',
          日誌: 'nestjs-pino',
          測試: 'Vitest＋Supertest',
          部署: 'Docker、Render、Supabase',
        },
      },
      {
        icon: 'github',
        label: '品質與協作',
        name: 'GitHub',
        items: {
          'Lint／格式': 'oxlint、Prettier',
          CI: 'GitHub Actions',
          管理: 'GitHub Projects',
        },
      },
    ]),
  },

  {
    section: '技術架構',
    title: '從本機開發到上線',
    // 主軸：本機怎麼開發 → 線上怎麼部署 → 為什麼這樣選（產品 repo docs/decisions.md 的 D-A-002、D-A-003）
    // 口述不放卡片：原本開會只能分享畫面、為什麼不用每個 PR 的預覽網址（CORS）、Supabase 的連線池與直連
    body: architecture({
      links: ['REST<br>JWT'],
      groups: [
        {
          label: '前端',
          boxes: [{ label: '網站', name: 'Nuxt 4', host: 'Vercel' }],
          notes: [
            { title: '測試機 → 正式機', text: '同一個 Vercel 專案、兩個網址：<br>PR 合併進 dev 就更新測試機；<br>驗收通過才合併進 main，更新正式機。' },
          ],
        },
        {
          label: '後端',
          boxes: [
            { label: 'API', name: 'NestJS 12', desc: 'Docker', host: 'Render' },
            { label: '資料庫', name: 'PostgreSQL 16', host: 'Supabase' },
          ],
          links: ['Prisma<br>連線池'],
          pointer: 0.25, // ▼ 指在後端框的前 1/4
          tone: 'green', // 選到時框、▼、說明卡片都是綠色（前端沒寫，用預設的黃色）
          notes: [
            { title: '本機：Docker 跑資料庫', text: '本機用 docker compose up 跑 PostgreSQL 16；本機開發和線上用不同資料庫，在本機怎麼測都不會弄髒線上資料。' },
            { title: '線上：打包成 Docker 映像檔', text: '部署到 Render，啟動時自動套用 migration；設定都放環境變數，之後搬到 AWS 只要改設定。' },
          ],
        },
      ],
    }),
  },

  // ---------- 後端開發（D）----------
  // {
  //   section: '後端開發',
  //   title: 'shinn：開發的功能',
  //   github: 'py-www',
  //   body: devFeatures([
  //     {
  //       name: '資料庫',
  //       text: '設計 7 張資料表；<br>用別人的帳戶記帳，資料庫會直接擋下',
  //       // 資料表關聯圖（ER 圖）只在這裡由 shinn 介紹，從本機開發到上線頁不放
  //       modal: { button: '資料表關聯', title: '資料表關聯', subtitle: '7 張資料表 · 每張業務資料表都有 user_id', body: erDiagram() },
  //     },
  //     { name: '登入', text: '登入後只看得到自己的資料；<br>密碼錯 5 次就鎖住，防止一直猜密碼' },
  //     { name: '新手問卷', text: '2 題算出財富自由目標；<br>填了存款，就直接建好第一個帳戶' },
  //     { name: '財富自由目標', text: '大目標拆成里程碑，<br>算出幾歲可以財富自由', link: ['目標頁', `${SITE}/goal`] },
  //   ]),
  // },
  {
    section: '後端開發',
    title: 'shinn：遇到的難點',
    github: 'py-www',
    body: difficulties([
      {
        name: '重複帳單',
        steps: [
          { tag: '困難', title: '有些規則，Prisma 預設不支援', text: '同一張重複帳單，<br>最多只能有一期還沒繳' },
          { tag: '解決', title: '直接用 SQL 寫進資料庫', text: '就算程式寫錯，<br>資料庫也會擋下' },
          { tag: '驗證', title: '寫測試，故意存第二張待繳帳單', text: '資料庫必須拒絕，<br>測試才會通過' },
        ],
      },
      {
        name: '登入鎖定',
        steps: [
          { tag: '困難', title: '同時送 10 次，就能繞過登入鎖定', text: '一次一次試都正常，<br>同時送 10 次錯的密碼，有 9 次沒被擋' },
          { tag: '解決', title: '先記失敗，再比對密碼', text: '原本比對完才記一次失敗，<br>同時進來的請求就從這個空檔溜過去' },
          { tag: '驗證', title: '加一個同時送 10 次的測試', text: '一次只送一個請求的測試，<br>抓不到這種問題' },
        ],
      },
    ]),
  },

  // ---------- 前端 Demo ----------
  { section: '前端 Demo', title: '前端 Demo', full: demo(SITE) },

  // ---------- 後端開發（C、E）----------
  // 每人先講開發的功能（按鈕連到網站對應的頁面），再講遇到的難點
  {
    section: '後端開發',
    title: 'Jason：開發的功能',
    github: 'Jasongood1',
    body: devFeatures([
      { name: '帳戶', text: '只存初始餘額，餘額由交易即時算；<br>全站共用同一套計算', link: ['帳戶頁', `${SITE}/accounts`] },
      { name: '記帳與交易', text: '收入、支出、轉帳；<br>繳卡費算轉帳，不會重複算支出', link: ['交易頁', `${SITE}/transactions`] },
      { name: '總覽：使用者提醒', text: '一打開總覽，<br>就看到現在最要緊的一件事', link: ['總覽', SITE] },
      { name: '總覽：月收支趨勢', text: '算出最近 6 個月，<br>每個月的收入和支出與相關報表', link: ['總覽', SITE] },
    ]),
  },
  {
    section: '後端開發',
    title: 'Jason：遇到的難點',
    github: 'Jasongood1',
    body: difficulty([
      { tag: '困難', title: '停用帳戶和繳費同時發生', text: '停用時讀到餘額是 0，支出才寫進去：帳戶停用了，餘額卻是 −100' },
      { tag: '解決', title: '用資料庫的鎖，讓兩邊排隊', text: '先到的先做，後到的重新檢查，不符合條件就擋下' },
      { tag: '驗證', title: '故意拿掉鎖，測試必須失敗', text: '7 種會改到餘額的操作，每種都和停用同時送 20 次' },
    ]),
  },
  // {
  //   section: '後端開發',
  //   title: 'shinn：開發的功能',
  //   github: 'py-www',
  //   body: devFeatures([
  //     {
  //       name: '資料庫',
  //       text: '設計 7 張資料表；<br>用別人的帳戶記帳，資料庫會直接擋下',
  //       // 資料表關聯圖（ER 圖）只在這裡由 shinn 介紹，從本機開發到上線頁不放
  //       modal: { button: '資料表關聯', title: '資料表關聯', subtitle: '7 張資料表 · 每張業務資料表都有 user_id', body: erDiagram() },
  //     },
  //     { name: '登入', text: '登入後只看得到自己的資料；<br>密碼錯 5 次就鎖住，防止一直猜密碼' },
  //     { name: '新手問卷', text: '2 題算出財富自由目標；<br>填了存款，就直接建好第一個帳戶' },
  //     { name: '財富自由目標', text: '大目標拆成里程碑，<br>算出幾歲可以財富自由', link: ['目標頁', `${SITE}/goal`] },
  //   ]),
  // },
  // {
  //   section: '後端開發',
  //   title: 'shinn：遇到的難點',
  //   github: 'py-www',
  //   body: difficulties([
  //     {
  //       name: '重複帳單',
  //       steps: [
  //         { tag: '困難', title: '有些規則，Prisma 預設不支援', text: '同一張重複帳單，<br>最多只能有一期還沒繳' },
  //         { tag: '解決', title: '直接用 SQL 寫進資料庫', text: '就算程式寫錯，<br>資料庫也會擋下' },
  //         { tag: '驗證', title: '寫測試，故意存第二張待繳帳單', text: '資料庫必須拒絕，<br>測試才會通過' },
  //       ],
  //     },
  //     {
  //       name: '登入鎖定',
  //       steps: [
  //         { tag: '困難', title: '同時送 10 次，就能繞過登入鎖定', text: '一次一次試都正常，<br>同時送 10 次錯的密碼，有 9 次沒被擋' },
  //         { tag: '解決', title: '先記失敗，再比對密碼', text: '原本比對完才記一次失敗，<br>同時進來的請求就從這個空檔溜過去' },
  //         { tag: '驗證', title: '加一個同時送 10 次的測試', text: '一次只送一個請求的測試，<br>抓不到這種問題' },
  //       ],
  //     },
  //   ]),
  // },
  {
    section: '後端開發',
    title: 'Aiden：開發的功能',
    github: 'aiddchen',
    body: devFeatures([
      { name: '後端骨架', text: '共用的錯誤格式、驗證管線、<br>API 文件、日誌、dockerfile', link: ['API 文件', 'https://moneymate-sclr.onrender.com/api/docs'] },
      { name: '自動檢查與部署', text: 'PR 自動跑測試，沒通過不能合併；<br>合併之後自動部署', link: ['檢查紀錄', 'https://github.com/Mingx1994x/MoneyMate/actions'] },
      { name: '帳單', text: '每月的固定帳單，<br>繳費自動記支出，並產生下一期', link: ['帳單頁', `${SITE}/bills`] },
      { name: '貸款', text: '填金額、利率、結清日，<br>自動算出月付和總利息', link: ['貸款頁', `${SITE}/loans`] },
    ]),
  },

  // ---------- 結尾 ----------
  {
    section: '結尾',
    title: 'AI 協作',
    body: difficulty([
      { tag: '', title: 'CLAUDE.md', text: '約定協作規則' },
      { tag: '', title: 'skill', text: '組內共用 commit skill，統一書寫格式' },
      { tag: '', title: '會議機器人', text: '開會時請機器人錄音，自動整理成會議記錄' },
    ]),
  },
  { section: '結尾', title: '謝謝大家' },
]
