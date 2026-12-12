import './style.css'
import { createDeck } from './deck.js'
import { pixelIcon } from './pixel-icon.js'
import { SECTIONS, SLIDES } from './slides.js'
import { avatar } from './team.js'

const IDLE_MS = 2500 // 滑鼠停住多久後，翻頁按鈕淡出

const stage = document.querySelector('#stage')
const footer = document.querySelector('#footer')
const progress = document.querySelector('#progress')
const pageNumber = document.querySelector('#page-number')
const prevButton = document.querySelector('#prev')
const nextButton = document.querySelector('#next')
const overview = document.querySelector('#overview')

// ---------- 檢查 slides.js ----------
// 段落名稱打錯時直接顯示在畫面上，不然組員只會看到一片空白
const unknown = SLIDES.find((s) => !SECTIONS.includes(s.section))
const empty = SECTIONS.find((name) => !SLIDES.some((s) => s.section === name))
const problem = unknown
  ? `「${unknown.title}」這頁的段落「${unknown.section}」不在 SECTIONS 裡`
  : empty && `段落「${empty}」沒有任何頁面`
if (problem) {
  document.body.innerHTML = `<p class="card card-red m-10 p-6 text-xl font-black">src/slides.js 有錯：${problem}</p>`
  throw new Error(problem)
}

// ---------- 頁面 ----------
// 一次畫好全部頁面，翻頁只切換顯示，輸入框和小工具的狀態才不會因為翻頁消失
const slideBody = (s) => `
  <div class="flex h-full flex-col justify-center gap-8 px-10 lg:px-[10vw]">
    <div>
      <p class="mb-4 inline-block bg-coin px-3 py-1 text-lg font-black">${s.section}</p>
      <div class="flex items-center gap-6">
        ${s.github ? avatar(s.github, 'h-16 w-16 lg:h-22 lg:w-22') : ''}
        <h1 class="text-5xl leading-tight font-black tracking-wider lg:text-7xl">${s.title}</h1>
      </div>
    </div>
    ${s.items ? `<ul class="space-y-5">${s.items.map((item) => `
      <li data-item class="flex items-center gap-4 text-2xl font-black lg:text-4xl">${pixelIcon('coin', { size: 36 })}<span>${item}</span></li>`).join('')}</ul>` : ''}
    ${s.body ?? ''}
  </div>`

stage.innerHTML = SLIDES.map((s) => `<section class="absolute inset-0" hidden>${s.full ?? slideBody(s)}</section>`).join('')
const slides = [...stage.children]
const itemsOf = slides.map((el) => [...el.querySelectorAll('[data-item]')])
// 分頁（例如系統架構）：第 n 步只顯示 data-panel 含 n 的內容，data-tab 含 n 的按鈕標成選到。
// 值可以是好幾步，用空白隔開（例如 data-tab="2 3"）；Modal 也是一個 data-panel（modal.js）。
// 一頁用逐條內容或分頁其中一種；分頁從第 0 步開始，步數是內容和按鈕裡最大的那個數字（按鈕可以沒有對應的內容）
const stepsOf = (el, key) => el.dataset[key].split(' ').map(Number)
const panelsOf = slides.map((el) => [...el.querySelectorAll('[data-panel]')])
const tabsOf = slides.map((el) => [...el.querySelectorAll('[data-tab]')])
const stepCounts = slides.map((_, i) =>
  Math.max(itemsOf[i].length, ...panelsOf[i].flatMap((el) => stepsOf(el, 'panel')), ...tabsOf[i].flatMap((el) => stepsOf(el, 'tab'))),
)

// ---------- 里程碑進度條（樣式照網站目標頁 goal.vue）----------
const firstPageOf = (section) => SLIDES.findIndex((s) => s.section === section)
const STATION = {
  passed: { box: 'border-forest-deep bg-sprout text-forest-deep', tag: 'text-moss', name: 'text-ink' },
  current: { box: 'border-coin-deep bg-coin-soft text-coin-deep', tag: 'bg-forest-deep px-1.5 text-on-dark', name: 'text-ink' },
  ahead: { box: 'border-dash bg-[#e6ece7] text-ink-mute', tag: 'text-ink-mute', name: 'text-ink-mute' },
}

function station(name, i, current) {
  const state = i < current ? 'passed' : i === current ? 'current' : 'ahead'
  const icon = i === SECTIONS.length - 1 ? 'castle' : { passed: 'flag', current: 'coin', ahead: 'lock' }[state]
  const style = STATION[state]
  const line = state === 'ahead' ? 'bg-[repeating-linear-gradient(90deg,var(--color-dash)_0_6px,transparent_6px_10px)]' : 'bg-moss'
  return `
  <li class="flex items-center ${i > 0 ? 'flex-1' : ''}">
    ${i > 0 ? `<span class="mx-2 h-1.5 flex-1 lg:mx-1 xl:mx-3 ${line}" aria-hidden="true"></span>` : ''}
    <button type="button" data-goto="${firstPageOf(name)}" ${state === 'current' ? 'aria-current="step"' : ''} class="flex cursor-pointer flex-col items-center gap-1 md:flex-row md:gap-3">
      <span class="flex h-11 w-11 shrink-0 items-center justify-center border-[3px] lg:h-14 lg:w-14 ${style.box}" data-icon="${icon}">${pixelIcon(icon, { size: icon === 'lock' ? 18 : 26 })}</span>
      <span class="flex flex-col items-center gap-0.5 whitespace-nowrap md:items-start">
        <span class="text-xs font-black ${style.tag}">${state === 'current' ? '目前' : `第 ${i + 1} 站`}</span>
        <span class="text-sm leading-tight font-black lg:text-lg ${style.name}">${name}</span>
      </span>
    </button>
  </li>`
}

function renderProgress(current) {
  progress.innerHTML = `<ol class="flex items-center">${SECTIONS.map((name, i) => station(name, i, current)).join('')}</ol>`
}

// ---------- 總覽 ----------
function setOverview(open) {
  overview.hidden = !open
  stage.inert = open
  footer.inert = open
  if (!open) return
  overview.innerHTML = `
    <p class="mb-5 flex items-baseline gap-4 text-on-dark"><span class="text-3xl font-black">總覽</span><span class="text-sm font-bold text-on-dark-soft">點一頁跳過去，按 Esc 關閉</span></p>
    <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">${SLIDES.map((s, i) => `
      <button type="button" data-goto="${i}" ${i === deck.index ? 'aria-current="page"' : ''} class="card ${i === deck.index ? 'card-coin' : ''} flex aspect-video cursor-pointer flex-col justify-between p-4 text-left hover:[--card-bg:var(--color-mint)]">
        <span class="flex items-center justify-between text-xs font-black text-ink-soft">${s.section}<span class="font-pixel text-xl leading-none font-normal">${i + 1}</span></span>
        <span class="text-lg leading-tight font-black">${s.title}</span>
      </button>`).join('')}</div>`
  overview.querySelector('[aria-current]').scrollIntoView({ block: 'nearest' })
}

// ---------- 翻頁 ----------
const deck = createDeck(stepCounts, render)
const ACTIONS = {
  next: deck.next,
  prev: deck.prev,
  first: () => deck.goTo(0),
  last: () => deck.goTo(SLIDES.length - 1),
}

// ---------- 用按鈕打開的 Modal（modal.js 的 modalTrigger，不佔「下一步」）----------
let buttonModal = null
function openModal(el) {
  buttonModal = el
  el.classList.remove('invisible')
}
function closeModal() {
  buttonModal?.classList.add('invisible')
  buttonModal = null
}

function render() {
  const { index, step } = deck
  closeModal() // 翻頁時（例如從總覽跳頁）一起關掉
  slides.forEach((el, i) => (el.hidden = i !== index))
  itemsOf[index].forEach((el, i) => el.classList.toggle('invisible', i >= step))
  panelsOf[index].forEach((el) => el.classList.toggle('invisible', !stepsOf(el, 'panel').includes(step)))
  tabsOf[index].forEach((el) => {
    const selected = stepsOf(el, 'tab').includes(step)
    el.setAttribute('aria-selected', String(selected))
    if (el.dataset.selectedClass) el.classList.toggle(el.dataset.selectedClass, selected) // 例如 card-coin
  })
  pageNumber.textContent = `${index + 1} / ${SLIDES.length}`
  prevButton.disabled = !deck.canPrev
  nextButton.disabled = !deck.canNext
  renderProgress(SECTIONS.indexOf(SLIDES[index].section))

  // 網址記住頁碼；用 replaceState 才不會每翻一頁就多一筆瀏覽紀錄
  const hash = `#${index + 1}`
  if (location.hash !== hash) history.replaceState(null, '', hash)
}

function goToHash() {
  const page = Number(location.hash.slice(1))
  deck.goTo(Number.isInteger(page) ? page - 1 : 0)
}
window.addEventListener('hashchange', goToHash)
goToHash()

// ---------- 按鍵（簡報筆送的是 PageUp／PageDown）----------
const KEYS = {
  ArrowRight: 'next',
  ArrowDown: 'next',
  ' ': 'next',
  PageDown: 'next',
  ArrowLeft: 'prev',
  ArrowUp: 'prev',
  PageUp: 'prev',
  Home: 'first',
  End: 'last',
}

document.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return // 瀏覽器快速鍵，例如 Alt＋← 上一頁
  const focused = document.activeElement
  if (focused.matches('input, textarea, select') || focused.isContentEditable) return

  if (e.key === 'Escape') {
    if (e.repeat) return
    // 開著 Modal 時先關 Modal（按它的背景），沒有 Modal 才切換總覽
    const shown = overview.hidden && slides[deck.index].querySelector('[data-modal]:not(.invisible)')
    if (shown) shown.querySelector('[data-close]').click()
    else setOverview(overview.hidden)
    return
  }
  if (!overview.hidden) return
  if (e.key === ' ' && focused.matches('button, a')) return // 用 Tab 選到按鈕時，空白鍵留給那顆按鈕

  const action = KEYS[e.key]
  if (!action) return
  e.preventDefault()
  if (buttonModal) closeModal() // 開著用按鈕打開的 Modal 時，翻頁鍵只關掉 Modal，不翻頁
  else ACTIONS[action]()
})

// ---------- 畫面按鈕 ----------
document.addEventListener('click', (e) => {
  const button = e.target.closest('button')
  if (!button) return
  button.blur() // 焦點留在按鈕上的話，按空白鍵會再觸發一次
  const { action, goto, show, open } = button.dataset
  if (action) ACTIONS[action]()
  if (show) deck.show(Number(show)) // 分頁按鈕、分頁裡的 Modal：停在這頁，切到第幾步
  if (open) openModal(document.getElementById(open)) // 用按鈕打開的 Modal
  if ('dismiss' in button.dataset) closeModal()
  if (goto) {
    setOverview(false)
    deck.goTo(Number(goto))
  }
})

// 滑鼠停住一陣子後，翻頁按鈕淡出（style.css 的 .pager）
let idleTimer
function wake() {
  delete document.body.dataset.idle
  clearTimeout(idleTimer)
  idleTimer = setTimeout(() => (document.body.dataset.idle = ''), IDLE_MS)
}
let mouseX
let mouseY
document.addEventListener('pointermove', (e) => {
  // 畫面變動時瀏覽器可能補送一次座標不變的 pointermove，不算移動，不然用簡報筆翻頁時按鈕會跳出來
  if (e.screenX === mouseX && e.screenY === mouseY) return
  mouseX = e.screenX
  mouseY = e.screenY
  wake()
})
document.addEventListener('pointerdown', wake)
wake()
