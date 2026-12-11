import { pixelIcon } from './pixel-icon.js'

// 背景漂浮的像素道具（裝飾），位置照網站登入頁的 layouts/auth.vue
const FLOATS = [
  ['coin', 96, 'top-[12%] left-[12%]'],
  ['sparkle', 28, 'top-[8%] left-[30%] [animation-delay:-2s]'],
  ['gemSky', 77, 'top-[66%] left-[22%] [animation-delay:-5s]'],
  ['gemGreen', 55, 'top-[80%] left-[8%] [animation-delay:-7s]'],
  ['sparkle', 42, 'top-[10%] right-[24%] [animation-delay:-4s]'],
  ['coin', 72, 'top-[18%] right-[12%] [animation-delay:-1s]'],
  ['heart', 54, 'top-[68%] right-[12%] [animation-delay:-6s]'],
  ['gemRed', 44, 'top-[82%] right-[26%] [animation-delay:-3s]'],
]

const floats = `
  <div class="pointer-events-none absolute inset-0 opacity-70" aria-hidden="true">
    ${FLOATS.map(([name, size, pos]) => pixelIcon(name, { size, className: `absolute animate-float ${pos}` })).join('')}
  </div>`

/** 封面 */
export const COVER = `
<div class="relative flex h-full flex-col items-center justify-center overflow-hidden px-6">
  ${floats}

  <div class="relative flex flex-col items-center gap-8 text-center">
    <div class="flex flex-col items-center gap-5 md:flex-row md:gap-7">
      ${pixelIcon('logo', { size: 120 })}
      <h1 class="font-logo text-4xl font-bold tracking-wider text-ink uppercase [text-shadow:4px_4px_0_var(--color-sprout)] sm:text-6xl lg:text-8xl">MoneyMate</h1>
    </div>
    <p class="text-xl font-black text-ink-soft lg:text-3xl">記帳、繳帳單，一站一站走到財富自由</p>
    <p class="card card-dark flex items-center gap-4 px-7 py-4">
      <span class="text-xl font-black lg:text-2xl">第二組</span>
      <span class="font-pixel text-3xl leading-none text-coin lg:text-4xl">(LV2)</span>
      <span class="text-xl font-black lg:text-2xl">成果發表</span>
    </p>
  </div>
</div>`

/** Demo：只放網址，點了開新分頁。點完要 blur，不然切回來時按空白鍵不會翻頁 */
export const demo = (url) => `
<div class="relative flex h-full flex-col items-center justify-center gap-12 overflow-hidden px-6 text-center">
  ${floats}
  <h1 class="relative flex flex-wrap items-center justify-center gap-x-6 text-6xl text-ink [text-shadow:6px_6px_0_var(--color-sprout)] lg:gap-x-10 lg:text-[140px] lg:leading-none">
    <span class="font-black tracking-wider">前端</span><span class="font-logo font-bold tracking-wider">DEMO</span>
  </h1>
  <a href="${url}" target="_blank" rel="noopener" onclick="this.blur()" class="card card-dark relative px-8 py-5 font-pixel text-3xl leading-none text-coin lg:px-10 lg:py-6 lg:text-5xl">${new URL(url).host}</a>
</div>`
