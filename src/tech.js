import { pixelIcon } from './pixel-icon.js'

/** 使用的技術，一類一列 */
export const techStack = (rows) => `
<ul class="card divide-y-[3px] divide-dash px-7 py-1 2xl:px-10">
  ${rows.map(({ icon, label, items }) => `
  <li class="flex items-center gap-5 py-3.5 2xl:gap-8 2xl:py-6">
    <span class="flex w-10 shrink-0 justify-center 2xl:w-14">${pixelIcon(icon, { size: 32, className: '2xl:h-12 2xl:w-12' })}</span>
    <span class="w-32 shrink-0 text-2xl font-black 2xl:w-48 2xl:text-4xl">${label}</span>
    <span class="flex flex-wrap gap-2.5 2xl:gap-4">${items.map((item) => `<span class="chip chip-off px-4 text-lg 2xl:px-6 2xl:py-3 2xl:text-[28px]">${item}</span>`).join('')}</span>
  </li>`).join('')}
</ul>`
