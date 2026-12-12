/**
 * 翻頁的狀態，不碰畫面。
 * index 是第幾頁（從 0 開始），step 是這頁走到第幾步（逐條內容是已經出現幾條，分頁是選到第幾個）。
 * stepCounts 是每頁有幾步；狀態改變時呼叫 onChange。
 */
export function createDeck(stepCounts, onChange) {
  const last = stepCounts.length - 1
  let index = 0
  let step = 0

  function move(toIndex, toStep) {
    index = toIndex
    step = toStep
    onChange()
  }

  return {
    get index() {
      return index
    },
    get step() {
      return step
    },
    get canPrev() {
      return step > 0 || index > 0
    },
    get canNext() {
      return step < stepCounts[index] || index < last
    },
    /** 先顯示下一條，全部出現後才翻頁 */
    next() {
      if (step < stepCounts[index]) move(index, step + 1)
      else if (index < last) move(index + 1, 0)
    },
    /** 先收回最後一條；翻回前一頁時，那頁的內容全部顯示 */
    prev() {
      if (step > 0) move(index, step - 1)
      else if (index > 0) move(index - 1, stepCounts[index - 1])
    },
    /** 停在這頁，直接切到第幾步（分頁按鈕用）；超出範圍就停在頭尾 */
    show(toStep) {
      move(index, Math.min(Math.max(toStep, 0), stepCounts[index]))
    },
    /** 直接跳到某一頁，逐條內容從頭開始；超出範圍就停在頭尾 */
    goTo(toIndex) {
      move(Math.min(Math.max(toIndex, 0), last), 0)
    },
  }
}
