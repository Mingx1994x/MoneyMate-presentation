/**
 * 資料表關聯圖（ER 圖），照產品 repo 的 backend/prisma/schema.prisma（a9cc183）畫。
 * 整張是一個 SVG，跟著寬度縮放；高度最多到畫面扣掉 Modal 的標題列，太高時整張等比例縮小。
 * 位置用 SVG 的座標（寬 1200），一張表寬 TABLE_W；改欄位時表格高度會自動算，但連線的位置要自己確認。
 */

const TABLE_W = 330
const HEADER = 36 // 表頭高度
const PAD = 6 // 表頭和第一個欄位、最後一個欄位和下框的距離
const ROW = 26 // 一個欄位的高度
const NOTCH = 4 // 像素框的缺角
const COL = [0, 435, 870] // 三欄的 x
const LAYER = [0, 190, 440] // 三層的 y

// fields：[欄位, 右邊的註記]，註記可以省略
const TABLES = [
  { name: 'goals', zh: '目標', x: COL[0], y: LAYER[0], fields: [['user_id', 'FK 唯一'], ['monthly_spending'], ['target_amount']] },
  { name: 'users', zh: '使用者', x: COL[1], y: LAYER[0], fields: [['email', '唯一'], ['password_hash'], ['dashboard_hidden_blocks']] },
  { name: 'loans', zh: '貸款', x: COL[2], y: LAYER[0], fields: [['outstanding_balance'], ['monthly_payment'], ['balance_updated_at']] },
  { name: 'accounts', zh: '帳戶', x: COL[0], y: LAYER[1], fields: [['account_type'], ['opening_balance', '只存初始'], ['is_active']] },
  {
    name: 'transactions',
    zh: '交易',
    x: COL[1],
    y: LAYER[1],
    fields: [['account_id', 'FK'], ['to_account_id', 'FK 轉帳'], ['category_id', 'FK'], ['bill_id', 'FK 唯一'], ['transaction_type'], ['amount · transaction_date']],
  },
  { name: 'bills', zh: '帳單（一期一筆）', x: COL[2], y: LAYER[1], fields: [['account_id', 'FK'], ['category_id', 'FK'], ['series_id', '同一系列'], ['status · due_date']] },
  { name: 'categories', zh: '分類', x: COL[1], y: LAYER[2], fields: [['type', '收入／支出'], ['user_id', '系統分類為空']] },
]

// 每張表的邊界，連線用
const T = Object.fromEntries(
  TABLES.map((t) => {
    const h = HEADER + PAD * 2 + ROW * t.fields.length
    return [t.name, { ...t, h, left: t.x, right: t.x + TABLE_W, top: t.y, bottom: t.y + h, cx: t.x + TABLE_W / 2, firstRow: t.y + HEADER + PAD + ROW / 2 }]
  }),
)

const busY = (T.users.bottom + LAYER[1]) / 2 // users 往下分給 accounts、transactions、bills 的橫線
const bottomY = T.categories.bottom + 32 // accounts 繞到 bills 的最下面那條線
const usersOut = T.users.firstRow + ROW * 2 // users 接到 categories 的線，從第三個欄位出來
const categoriesIn = T.categories.firstRow + ROW // 接到 categories 的 user_id
const toCategories = T.accounts.right + 35 // 這條線在 accounts 和 transactions 之間往下的 x
const toBills = T.categories.top + 50 // categories 接到 bills 的橫線

// 連線：points 是折線的點；labels 是 [x, y, 文字, 對齊]，標在靠近那張表的一端（1、N、0..1）
const LINKS = [
  { points: [[T.goals.right, T.goals.firstRow], [T.users.left, T.users.firstRow]], labels: [[T.goals.right + 10, T.goals.firstRow - 8, '0..1'], [T.users.left - 10, T.users.firstRow - 8, '1', 'end']] },
  { points: [[T.users.right, T.users.firstRow], [T.loans.left, T.loans.firstRow]], labels: [[T.users.right + 10, T.users.firstRow - 8, '1'], [T.loans.left - 10, T.loans.firstRow - 8, 'N', 'end']] },
  { points: [[T.users.cx, T.users.bottom], [T.users.cx, LAYER[1]]], labels: [[T.users.cx + 10, T.users.bottom + 22, '1'], [T.transactions.cx + 10, LAYER[1] - 6, 'N']] },
  { points: [[T.accounts.cx, LAYER[1]], [T.accounts.cx, busY], [T.bills.cx, busY], [T.bills.cx, LAYER[1]]], labels: [[T.accounts.cx + 10, LAYER[1] - 6, 'N'], [T.bills.cx + 10, LAYER[1] - 6, 'N']] },
  { points: [[T.accounts.right, T.accounts.firstRow], [T.transactions.left, T.transactions.firstRow]], labels: [[T.accounts.right + 10, T.accounts.firstRow - 8, '1'], [T.transactions.left - 10, T.transactions.firstRow - 8, 'N', 'end']] },
  { points: [[T.transactions.right, T.transactions.firstRow], [T.bills.left, T.bills.firstRow]], labels: [[T.transactions.right + 10, T.transactions.firstRow - 8, '0..1'], [T.bills.left - 10, T.bills.firstRow - 8, '0..1', 'end']] },
  { points: [[T.transactions.cx, T.transactions.bottom], [T.categories.cx, T.categories.top]], labels: [[T.transactions.cx + 10, T.transactions.bottom + 22, 'N'], [T.categories.cx - 10, T.categories.top - 4, '0..1', 'end']] },
  { points: [[T.users.left, usersOut], [toCategories, usersOut], [toCategories, categoriesIn], [T.categories.left, categoriesIn]], labels: [[T.users.left - 10, usersOut - 8, '0..1', 'end'], [T.categories.left - 10, categoriesIn - 8, 'N', 'end']] },
  { points: [[T.categories.right, toBills], [T.bills.right - 200, toBills], [T.bills.right - 200, T.bills.bottom]], labels: [[T.categories.right + 10, toBills - 8, '1'], [T.bills.right - 190, T.bills.bottom + 22, 'N']] },
  { points: [[T.accounts.cx, T.accounts.bottom], [T.accounts.cx, bottomY], [T.bills.right - 100, bottomY], [T.bills.right - 100, T.bills.bottom]], labels: [[T.accounts.cx + 10, T.accounts.bottom + 22, '1'], [T.bills.right - 90, T.bills.bottom + 22, 'N']] },
]

// 缺角的像素框；top 只畫上半部的兩個缺角（表頭用）
const frame = (x, y, w, h, top = false) =>
  top
    ? `M${x + NOTCH} ${y}H${x + w - NOTCH}V${y + NOTCH}H${x + w}V${y + h}H${x}V${y + NOTCH}H${x + NOTCH}Z`
    : `M${x + NOTCH} ${y}H${x + w - NOTCH}V${y + NOTCH}H${x + w}V${y + h - NOTCH}H${x + w - NOTCH}V${y + h}H${x + NOTCH}V${y + h - NOTCH}H${x}V${y + NOTCH}H${x + NOTCH}Z`

const table = (t) => `
  <g>
    <path d="${frame(t.x, t.y, TABLE_W, t.h)}" class="fill-paper"/>
    <path d="${frame(t.x, t.y, TABLE_W, HEADER, true)}" class="fill-forest-deep"/>
    <path d="${frame(t.x, t.y, TABLE_W, t.h)}" class="fill-none stroke-forest-deep" stroke-width="3"/>
    <text x="${t.x + 16}" y="${t.y + 25}" font-size="20" font-weight="900"><tspan class="fill-coin">${t.name}</tspan><tspan class="fill-on-dark" dx="8">${t.zh}</tspan></text>
    ${t.fields.map(([field, note], i) => {
      const y = t.y + HEADER + PAD + ROW * i + 18
      return `<text x="${t.x + 16}" y="${y}" font-size="18" font-weight="700" class="fill-ink">${field}</text>${note ? `<text x="${t.x + TABLE_W - 16}" y="${y}" font-size="16" font-weight="900" text-anchor="end" class="fill-moss">${note}</text>` : ''}`
    }).join('')}
  </g>`

const link = ({ points, labels }) => `
  <polyline points="${points.map((p) => p.join(',')).join(' ')}" class="fill-none stroke-moss" stroke-width="3"/>
  ${labels.map(([x, y, text, anchor]) => `<text x="${x}" y="${y}" font-size="26" text-anchor="${anchor ?? 'start'}" class="fill-forest font-pixel">${text}</text>`).join('')}`

const WIDTH = COL[2] + TABLE_W
const HEIGHT = bottomY + 8

export const erDiagram = () => `
<svg viewBox="-6 -6 ${WIDTH + 12} ${HEIGHT + 12}" shape-rendering="crispEdges" role="img" aria-label="資料表關聯圖"
  class="mx-auto block h-auto max-h-[calc(100vh-9rem)] w-full font-sans 2xl:max-h-[calc(100vh-15rem)]">
  ${LINKS.map(link).join('')}
  ${TABLES.map((t) => table(T[t.name])).join('')}
</svg>`
