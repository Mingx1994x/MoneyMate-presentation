import { pixelIcon } from './pixel-icon.js'

/** 難點與做法，一條一列，翻到這頁就依序入場，不佔「下一步」（style.css 的 .stagger） */
export const problems = (list) => `
<ul class="stagger space-y-4 2xl:space-y-6">
  ${list.map(({ icon, problem, answer }, i) => `
  <li style="--i: ${i}" class="card flex items-center gap-6 px-7 py-5 2xl:gap-9 2xl:px-10 2xl:py-8">
    ${pixelIcon(icon, { size: 48, className: '2xl:h-18 2xl:w-18' })}
    <div>
      <p class="text-2xl leading-tight font-black lg:text-[32px] 2xl:text-[44px]">${problem}</p>
      <p class="mt-2 text-lg font-bold text-moss lg:text-2xl 2xl:mt-3 2xl:text-[32px]">→ ${answer}</p>
    </div>
  </li>`).join('')}
</ul>`

/** 一句主張＋功能卡片，卡片翻到這頁就依序入場，不佔「下一步」（style.css 的 .stagger） */
export const features = ({ lead, list, note }) => `
<div class="space-y-6 2xl:space-y-9">
  <p class="text-xl font-black text-ink-soft lg:text-3xl 2xl:text-[40px]">${lead}</p>
  <ul class="stagger grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
    ${list.map(({ icon, name, text }, i) => `
    <li style="--i: ${i}" class="card px-5 py-6 2xl:px-8 2xl:py-10">
      <span class="flex h-12 items-end 2xl:h-18">${pixelIcon(icon, { size: 48, className: '2xl:h-18 2xl:w-18' })}</span>
      <p class="mt-4 text-2xl font-black 2xl:mt-6 2xl:text-4xl">${name}</p>
      <p class="mt-2 text-lg leading-relaxed font-bold text-ink-soft 2xl:mt-4 2xl:text-[28px]">${text}</p>
    </li>`).join('')}
  </ul>
  <p class="text-sm font-bold text-ink-mute 2xl:text-xl">${note}</p>
</div>`
