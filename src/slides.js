/*
 * 簡報內容，組員只要改這個檔案。
 *
 * SECTIONS：段落，照順序就是畫面底部進度條的一站一站。
 * SLIDES：頁面，照順序就是播放順序。每頁可以寫：
 *   section  屬於哪個段落，要和 SECTIONS 裡的名稱一樣（必填）
 *   title    頁面標題（必填）
 *   items    逐條出現的內容，每按一次「下一步」多顯示一條
 *   body     標題下面的其他內容，寫 HTML
 *   full     整頁自己排版，寫 HTML；寫了就不顯示段落、標題、items 和 body
 */
import { COVER } from './cover.js'

export const SECTIONS = ['開場', 'Demo', '技術', '組員', '結尾']

export const SLIDES = [
  // ---------- 開場 ----------
  { section: '開場', title: '封面', full: COVER },
  {
    section: '開場',
    title: '為什麼需要它',
    items: ['記帳三天就放棄', '財務資料分散', '容易忘記繳費', '財富自由感覺太遠'],
  },
  { section: '開場', title: '設計原則' },

  // ---------- Demo ----------
  {
    section: 'Demo',
    title: '30 秒問卷',
    body: `
      <label class="block max-w-sm">
        <span class="mb-2 block text-xl font-black">每月花費</span>
        <input type="number" inputmode="numeric" min="0" class="field-input" placeholder="例如 30000">
      </label>`,
  },
  { section: 'Demo', title: '每天怎麼用' },
  { section: 'Demo', title: '懶人友善的小設計' },

  // ---------- 技術 ----------
  { section: '技術', title: '架構圖' },
  { section: '技術', title: '資料表' },
  { section: '技術', title: '計算規則' },
  { section: '技術', title: '測試' },

  // ---------- 組員 ----------
  { section: '組員', title: '組員 A' },
  { section: '組員', title: '組員 B' },
  { section: '組員', title: '組員 C' },
  { section: '組員', title: '組員 D' },
  { section: '組員', title: '組員 E' },

  // ---------- 結尾 ----------
  { section: '結尾', title: 'AI 協作' },
  { section: '結尾', title: '如果再多一週' },
  { section: '結尾', title: 'Q&A' },
]
