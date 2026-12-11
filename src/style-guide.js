import './style.css'
import { pixelIcon } from './pixel-icon.js'
import { PIXEL_SPRITES } from './theme/pixel-sprites.ts'

// 要寫完整的 class 名稱，Tailwind 才掃得到
const COLORS = ['bg-forest', 'bg-forest-deep', 'bg-moss', 'bg-sprout', 'bg-mint', 'bg-coin', 'bg-coin-deep', 'bg-coin-soft', 'bg-tomato', 'bg-tomato-soft', 'bg-sky', 'bg-parchment', 'bg-paper', 'bg-ink', 'bg-ink-soft', 'bg-ink-mute']
const CARDS = ['card', 'card card-mint', 'card card-coin', 'card card-dark', 'card card-red', 'card card-orange']

const section = (title, body) => `
<section class="mb-10">
  <div class="mb-4 flex items-center gap-3">
    <span class="h-2.5 w-2.5 shrink-0 bg-coin" aria-hidden="true"></span>
    <h2 class="text-2xl font-black">${title}</h2>
    <span class="pixel-rule" aria-hidden="true"></span>
  </div>
  ${body}
</section>`

document.querySelector('#app').innerHTML = `
<div class="mx-auto max-w-6xl px-6 py-10">
  <p class="mb-1 text-sm font-bold text-ink-soft">做簡報時對照用，不會出現在 dist</p>
  <h1 class="mb-8 text-[40px] leading-tight font-black tracking-wider">風格樣本</h1>

  ${section('顏色', `<div class="grid grid-cols-4 gap-3 lg:grid-cols-8">${COLORS.map((c) => `
    <div><div class="h-14 border-[3px] border-forest-deep ${c}"></div><p class="mt-1 text-xs font-bold">${c}</p></div>`).join('')}</div>`)}

  ${section('字體', `<div class="card space-y-3 p-6">
    <p><span class="font-logo text-3xl font-bold">MoneyMate</span> <code class="ml-3 text-sm text-ink-soft">font-logo</code></p>
    <p><span class="font-pixel text-5xl leading-none text-moss">NT$413,103</span> <code class="ml-3 text-sm text-ink-soft">font-pixel</code></p>
    <p><span class="text-3xl font-black">一站一站走到財富自由</span> <code class="ml-3 text-sm text-ink-soft">font-sans font-black</code></p>
  </div>`)}

  ${section('像素框', `<div class="grid gap-5 md:grid-cols-3">${CARDS.map((c) => `
    <div class="${c} p-6"><p class="font-black">${c}</p><p class="mt-2 font-pixel text-4xl leading-none">12,345</p></div>`).join('')}</div>`)}

  ${section('按鈕、標籤、選項', `<div class="space-y-4">
    <div class="flex flex-wrap gap-3">${['primary', 'secondary', 'soft', 'danger'].map((v) => `<button type="button" class="btn btn-${v}">btn-${v}</button>`).join('')}</div>
    <div class="flex flex-wrap gap-3">${['gray', 'green', 'amber', 'red'].map((v) => `<span class="badge badge-${v}">badge-${v}</span>`).join('')}</div>
    <div class="flex flex-wrap gap-3"><span class="chip chip-on">chip-on</span><span class="chip chip-off">chip-off</span></div>
  </div>`)}

  ${section('圖示', `<div class="card grid grid-cols-5 gap-5 p-6 md:grid-cols-10">${Object.keys(PIXEL_SPRITES).map((n) => `
    <div class="flex flex-col items-center justify-end gap-2">${pixelIcon(n, { size: 36 })}<span class="text-xs font-bold">${n}</span></div>`).join('')}</div>`)}
</div>
`
