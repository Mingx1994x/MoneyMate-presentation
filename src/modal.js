/**
 * Modal：蓋住整個畫面的視窗，有兩種開法。
 * 1. 分頁的一步（給 step、close）：第 step 步打開，關掉時回到第 close 步（main.js 的分頁機制，data-panel）。
 *    按「下一步」會打開、再按一次會關掉並往下走。例如系統架構（tech.js 的 architecture()）。
 * 2. 用按鈕打開（modalTrigger）：不佔「下一步」，開著的時候按翻頁鍵只會關掉 Modal。例如開發的功能（dev.js 的 devFeatures()）。
 * 兩種都可以用右上角的按鈕、點背景、按 Esc 關掉。body 放任何 HTML，例如 er.js 的 erDiagram()。
 */
export const modal = ({ id, step, close, title, subtitle, body }) => {
  const where = id ? `id="${id}"` : `data-panel="${step}"`
  const closer = id ? 'data-dismiss' : `data-show="${close}"`
  return `
<div ${where} data-modal role="dialog" aria-modal="true" aria-label="${title}"
  class="invisible fixed inset-0 z-40 flex items-center justify-center p-4 2xl:p-10">
  <button type="button" ${closer} data-close aria-label="關閉" class="modal-backdrop absolute inset-0 cursor-default bg-forest-deep/75"></button>
  <div class="modal-box card relative w-full max-w-[1280px] 2xl:max-w-[1720px]">
    <header class="flex items-center gap-4 bg-forest-deep px-6 py-2.5 2xl:gap-6 2xl:px-10 2xl:py-4">
      <h2 class="text-2xl font-black text-coin 2xl:text-[40px]">${title}</h2>
      ${subtitle ? `<p class="text-base font-bold text-on-dark 2xl:text-2xl">${subtitle}</p>` : ''}
      <button type="button" ${closer} class="btn btn-secondary ml-auto 2xl:px-6 2xl:py-3 2xl:text-xl">關閉 Esc</button>
    </header>
    <div class="px-6 py-4 2xl:px-10 2xl:py-8">${body}</div>
  </div>
</div>`
}

let lastId = 0

/**
 * 用按鈕打開的 Modal：回傳 { button, dialog }。
 * button 放在要按的地方，dialog 放在同一頁的任何地方（它蓋住整個畫面，放哪裡都一樣）。
 * button 是按鈕上的字，className 是按鈕的樣式，其他參數和 modal() 一樣。
 */
export const modalTrigger = ({ button, className, ...options }) => {
  const id = `modal-${++lastId}`
  return {
    button: `<button type="button" data-open="${id}" class="${className}">${button}</button>`,
    dialog: modal({ ...options, id }),
  }
}
