/**
 * Modal：蓋住整個畫面的視窗，用按鈕打開，不佔「下一步」。
 * 可以用右上角的按鈕、點背景、按 Esc 關掉；開著的時候按翻頁鍵只會關掉 Modal，不翻頁。
 * body 放任何 HTML，例如 er.js 的 erDiagram()。
 *
 * Modal 不能當成「下一步」的一步：它蓋住翻頁按鈕，用滑鼠只能先關掉，
 * 關掉後不管回到前一步還是後一步，往另一個方向翻都會再打開它，一直繞圈。
 */
const modal = ({ id, title, subtitle, body }) => `
<div id="${id}" data-modal role="dialog" aria-modal="true" aria-label="${title}"
  class="invisible fixed inset-0 z-40 flex items-center justify-center p-4 2xl:p-10">
  <button type="button" data-dismiss data-close aria-label="關閉" class="modal-backdrop absolute inset-0 cursor-default bg-forest-deep/75"></button>
  <div class="modal-box card relative w-full max-w-[1280px] 2xl:max-w-[1720px]">
    <header class="flex items-center gap-4 bg-forest-deep px-6 py-2.5 2xl:gap-6 2xl:px-10 2xl:py-4">
      <h2 class="text-2xl font-black text-coin 2xl:text-[40px]">${title}</h2>
      ${subtitle ? `<p class="text-base font-bold text-on-dark 2xl:text-2xl">${subtitle}</p>` : ''}
      <button type="button" data-dismiss class="btn btn-secondary ml-auto 2xl:px-6 2xl:py-3 2xl:text-xl">關閉 Esc</button>
    </header>
    <div class="px-6 py-4 2xl:px-10 2xl:py-8">${body}</div>
  </div>
</div>`

let lastId = 0

/**
 * 回傳 { button, dialog }。button 放在要按的地方，dialog 放在同一頁的任何地方（它蓋住整個畫面，放哪裡都一樣）。
 * button 是按鈕上的字，className 是按鈕的樣式；title、subtitle、body 是視窗的內容。
 * 例如 shinn 開發的功能的資料庫卡片（dev.js 的 devFeatures()）。
 */
export const modalTrigger = ({ button, className, ...options }) => {
  const id = `modal-${++lastId}`
  return {
    button: `<button type="button" data-open="${id}" class="${className}">${button}</button>`,
    dialog: modal({ ...options, id }),
  }
}
