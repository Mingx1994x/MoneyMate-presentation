import { modal } from './modal.js'
import { pixelIcon } from './pixel-icon.js'

// 按分隔符號切成一段一段的 inline-block，太長時只在分隔符號後面換行，不會把「PostgreSQL 16」這種詞切成兩半
// 分隔符號結尾的空格放在兩段之間（放在 inline-block 裡面會被吃掉）
const list = (text, sep = '、') =>
  text
    .split(sep)
    .map((part, i, all) => `<span class="inline-block">${part}${i < all.length - 1 ? sep.trimEnd() : ''}</span>`)
    .join(sep.endsWith(' ') ? ' ' : '')

/**
 * 使用的技術，一類一欄，翻到這頁就全部顯示。
 * icon 用 brand-sprites.js 的 Logo（24 格，畫成 48px）。
 * items 的寫法是 { 欄位: '內容' }，照寫的順序一行一行列出來；內容裡的項目用「、」隔開。
 */
export const techStack = (columns) => `
<div class="grid gap-4 md:grid-cols-3 lg:gap-5 2xl:gap-8">
  ${columns.map(({ icon, label, name, items }) => `
  <section class="card">
    <h2 class="bg-forest-deep px-5 py-1.5 text-lg font-black text-coin 2xl:px-8 2xl:py-3 2xl:text-[28px]">${label}</h2>
    <div class="px-5 pt-4 pb-5 2xl:px-8 2xl:pt-6 2xl:pb-8">
      <p class="flex h-12 items-center gap-3 text-[28px] leading-none font-black 2xl:h-18 2xl:gap-5 2xl:text-[44px]">${pixelIcon(icon, { size: 48, className: '2xl:h-auto 2xl:w-18' })}${name}</p>
      <dl class="mt-4 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-base leading-snug 2xl:mt-6 2xl:gap-x-5 2xl:gap-y-3 2xl:text-[26px]">
        ${Object.entries(items).map(([key, text]) => `<dt class="font-black">${key}</dt><dd class="font-bold text-ink-soft">${list(text)}</dd>`).join('')}
      </dl>
    </div>
  </section>`).join('')}
</div>`

// 像素箭頭（→），8×8 格，畫成 24px／32px（每格 3px／4px）
const ARROW =
  '<svg viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true" class="h-6 w-6 2xl:h-8 2xl:w-8"><path fill="currentColor" d="M4 0h1v1h-1z M4 1h2v1h-2z M4 2h3v1h-3z M0 3h8v1h-8z M0 4h8v1h-8z M4 5h3v1h-3z M4 6h2v1h-2z M4 7h1v1h-1z"/></svg>'

// 像素三角形（▼），7×4 格，指向選到的元件下面的說明卡片
const POINTER =
  '<svg viewBox="0 0 7 4" shape-rendering="crispEdges" aria-hidden="true" class="absolute top-full left-1/2 mt-1.5 hidden h-3 w-[21px] -translate-x-1/2 text-coin-deep peer-aria-selected:block 2xl:mt-3 2xl:h-4 2xl:w-7"><path fill="currentColor" d="M0 0h7v1h-7z M1 1h5v1h-5z M2 2h3v1h-3z M3 3h1v1h-1z"/></svg>'

// 箭頭和下面的字，元件之間、框之間都用這個
const arrow = (label) => `
    <span class="flex w-(--arrow) shrink-0 flex-col items-center justify-center gap-1.5 text-moss 2xl:gap-3">
      ${ARROW}
      <span class="text-center text-sm leading-tight font-black 2xl:text-xl">${label}</span>
    </span>`

// 框裡的一個元件（不能點，點的是外面的框）
const box = ({ label, name, desc, host }) => `
      <span class="card flex min-w-0 flex-1 flex-col px-4 py-2.5 2xl:px-6 2xl:py-6">
        ${label ? `<span class="mb-1 text-sm font-black text-moss 2xl:mb-2 2xl:text-xl">${label}</span>` : ''}
        <span class="text-2xl leading-tight font-black 2xl:text-[36px]">${name}</span>
        ${desc ? `<span class="mt-1 text-base leading-snug font-bold text-ink-soft 2xl:mt-2 2xl:text-2xl">${list(desc, ' · ')}</span>` : ''}
        ${host ? `<span class="mt-auto pt-2 2xl:pt-5"><span class="badge badge-green text-sm 2xl:px-3 2xl:py-1 2xl:text-xl">${host}</span></span>` : ''}
      </span>`

/**
 * 系統架構：上面一排是請求依序經過的元件，分成幾個框（例如前端、後端）；下面是選到的框的說明卡片。
 * 一個框是一步：翻到這頁先選第一個，按「下一步」換下一個，也可以直接點框；最後一個講完再翻頁。
 * groups：{ label, boxes, links, notes }
 *   boxes：框裡的元件 { label, name, desc, host }，label 選填；desc 的項目用「 · 」隔開；host 是部署在哪裡（選填）
 *   links：框裡元件之間箭頭下的字，數量比 boxes 少一個
 *   notes：說明卡片 { title, text, modal }，最多 3 張，可以省略（只選到框、下面不出現卡片）；卡片是金色，和選到的框同色
 *     卡片寬度固定是整排的 1/3，整組盡量置中在框下面，超出邊界就靠左或靠右（style.css 的 .arch-panel）
 *     modal（選填）：{ button, title, subtitle, body }，卡片下面多一顆按鈕；每個 Modal 多佔一步，卡片出現後按「下一步」打開
 * links：框之間箭頭下的字，數量比 groups 少一個
 * 框的寬度照裡面的元件數分配，所以每個元件差不多一樣寬。
 */
export const architecture = ({ groups, links }) => {
  // 每個框佔的步數：選到框是一步，每個 Modal 再多一步
  let next = 0
  const steps = groups.map((group) => {
    const tab = next
    const modals = (group.notes ?? []).map((note) => (note.modal ? ++next : null))
    next += 1
    return { tab, modals, all: Array.from({ length: next - tab }, (_, k) => tab + k).join(' ') }
  })

  // 每個框的中心在整排的哪裡（給 .arch-panel 對齊卡片用）：框寬照元件數分配，框之間有箭頭
  const units = groups.reduce((sum, group) => sum + group.boxes.length, 0)
  let before = 0
  const centers = groups.map((group, i) => {
    const ratio = (before + group.boxes.length / 2) / units
    before += group.boxes.length
    return `calc((100% - ${groups.length - 1} * var(--arrow)) * ${ratio} + ${i} * var(--arrow))`
  })

  return `
<div class="space-y-5 [--arrow:3.5rem] [--gap:1rem] lg:[--gap:1.25rem] 2xl:space-y-10 2xl:[--arrow:5rem] 2xl:[--gap:2rem]">
  <div role="tablist" class="flex items-stretch">
    ${groups.map((group, i) => `
    ${i > 0 ? arrow(links[i - 1]) : ''}
    <div class="relative flex min-w-0" style="flex: ${group.boxes.length} 1 0%">
      <button type="button" role="tab" data-tab="${steps[i].all}" data-show="${steps[i].tab}" data-selected-class="card-coin"
        class="peer card flex w-full cursor-pointer flex-col gap-1.5 px-3 pt-1.5 pb-2.5 text-left aria-[selected=false]:[--card-bg:var(--color-mint)] aria-[selected=false]:hover:[--card-bg:var(--color-sprout-hi)] 2xl:gap-3 2xl:px-5 2xl:pt-3 2xl:pb-5">
        <span class="text-base font-black 2xl:text-[28px]">${group.label}</span>
        <span class="flex flex-1 items-stretch">
          ${group.boxes.map((b, j) => `${j > 0 ? arrow(group.links[j - 1]) : ''}${box(b)}`).join('')}
        </span>
      </button>
      ${group.notes?.length ? POINTER : ''}
    </div>`).join('')}
  </div>
  <div class="grid">
    ${groups.map((group, i) => (group.notes?.length ? `
    <ul role="tabpanel" data-panel="${steps[i].all}" style="--center: ${centers[i]}; --n: ${group.notes.length}" class="arch-panel col-start-1 row-start-1 grid auto-cols-fr grid-flow-col gap-(--gap) self-start">
      ${group.notes.map(({ title, text, modal }, j) => `
      <li class="card card-coin flex flex-col px-5 py-4 2xl:px-8 2xl:py-7">
        <p class="text-xl font-black 2xl:text-[32px]">${title}</p>
        <p class="mt-2 text-base leading-relaxed font-bold text-ink-soft 2xl:mt-3 2xl:text-2xl">${text}</p>
        ${modal ? `<div class="mt-auto pt-3 2xl:pt-5"><button type="button" data-show="${steps[i].modals[j]}" class="btn btn-primary 2xl:px-6 2xl:py-3 2xl:text-xl">${modal.button}</button></div>` : ''}
      </li>`).join('')}
    </ul>` : '')).join('')}
  </div>
  ${groups.map((group, i) => (group.notes ?? []).map((note, j) => (note.modal ? modal({ ...note.modal, step: steps[i].modals[j], close: steps[i].tab }) : '')).join('')).join('')}
</div>`
}
