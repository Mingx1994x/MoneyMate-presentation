import { modalTrigger } from './modal.js'

const BUTTON = 'btn btn-primary shrink-0 text-base 2xl:px-6 2xl:py-3 2xl:text-2xl'

/**
 * 開發的功能，按一次「下一步」出現一張。卡片右上角可以放一顆按鈕，link 和 modal 選一個：
 * link：[按鈕文字, 網址]，點了開新分頁；點完要 blur，不然切回來時按空白鍵不會翻頁
 * modal：{ button, title, subtitle, body }，點了打開 Modal（modal.js 的 modalTrigger），不佔「下一步」
 */
export const devFeatures = (list) => {
  const dialogs = []
  const cards = list.map(({ name, text, link, modal }) => {
    let action = ''
    if (link) action = `<a href="${link[1]}" target="_blank" rel="noopener" onclick="this.blur()" class="${BUTTON}">${link[0]} ↗</a>`
    if (modal) {
      const { button, dialog } = modalTrigger({ ...modal, className: BUTTON })
      action = button
      dialogs.push(dialog)
    }
    return `
  <li data-item class="card px-6 py-6 2xl:px-9 2xl:py-10">
    <div class="flex min-h-11 items-center justify-between gap-4 2xl:min-h-16">
      <p class="text-2xl leading-tight font-black lg:text-[32px] 2xl:text-[44px]">${name}</p>
      ${action}
    </div>
    <p class="mt-3 text-lg leading-relaxed font-bold text-ink-soft lg:text-xl 2xl:mt-5 2xl:text-[30px]">${text}</p>
  </li>`
  })
  return `
<ul class="grid gap-4 md:grid-cols-2 lg:gap-5 2xl:gap-7">${cards.join('')}
</ul>${dialogs.join('')}`
}

// 標籤顏色；要寫完整的 class 名稱，Tailwind 才掃得到
const BADGE = { 困難: 'badge-red', 解決: 'badge-amber', 驗證: 'badge-green' }

/** 一個難點：困難 → 解決 → 驗證，翻到這頁就全部顯示；tag 要是 BADGE 裡的名稱 */
export const difficulty = (steps) => `
<ul class="space-y-4 2xl:space-y-6">
  ${steps.map(({ tag, title, text }) => `
  <li class="card flex items-center gap-6 px-7 py-5 2xl:gap-10 2xl:px-10 2xl:py-8">
    <span class="badge ${BADGE[tag]} shrink-0 px-3 py-1 text-xl 2xl:px-5 2xl:py-2 2xl:text-3xl">${tag}</span>
    <div>
      <p class="text-2xl leading-tight font-black lg:text-[32px] 2xl:text-[44px]">${title}</p>
      <p class="mt-2 text-lg font-bold text-ink-soft lg:text-[22px] 2xl:mt-3 2xl:text-[30px]">${text}</p>
    </div>
  </li>`).join('')}
</ul>`

/** 兩個難點：左右各一框，翻到這頁先顯示左邊，按一次「下一步」整框顯示右邊 */
export const difficulties = (groups) => `
<div class="grid gap-6 md:grid-cols-2 lg:gap-8 2xl:gap-12">
  ${groups.map(({ name, steps }, i) => `
  <section ${i > 0 ? 'data-item' : ''} class="card">
    <h2 class="bg-forest-deep px-6 py-2 text-xl font-black text-coin 2xl:px-8 2xl:py-4 2xl:text-[32px]">難點 ${i + 1}：${name}</h2>
    <ul class="divide-y-[3px] divide-dash px-6 2xl:px-8">
      ${steps.map(({ tag, title, text }) => `
      <li class="flex items-start gap-4 py-3 2xl:gap-6 2xl:py-6">
        <span class="badge ${BADGE[tag]} shrink-0 px-2 text-lg 2xl:px-3 2xl:py-1 2xl:text-2xl">${tag}</span>
        <div>
          <p class="text-2xl leading-tight font-black 2xl:text-4xl">${title}</p>
          <p class="mt-1.5 text-lg leading-snug font-bold text-ink-soft 2xl:mt-3 2xl:text-[28px]">${text}</p>
        </div>
      </li>`).join('')}
    </ul>
  </section>`).join('')}
</div>`
