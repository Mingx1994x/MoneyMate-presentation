import { BRAND_SPRITES } from './brand-sprites.js'
import { PIXEL_SPRITES } from './theme/pixel-sprites.ts'

export const SPRITES = { ...PIXEL_SPRITES, ...BRAND_SPRITES }

/**
 * 像素圖示，回傳 SVG 字串（照產品 repo 的 PixelIcon.vue）。
 * name 可以是網站的圖示（theme/pixel-sprites.ts）或技術的 Logo（brand-sprites.js）。
 * size 是寬度（px），高度依圖示比例；裝飾用，螢幕報讀器會略過。
 */
export function pixelIcon(name, { size = 24, accent = '#F2C230', className = '' } = {}) {
  const { w, h, layers } = SPRITES[name]
  const height = Math.round((size * h) / w)
  const paths = layers.map((l) => `<path d="${l.d}" fill="${l.fill === 'accent' ? accent : l.fill}"/>`).join('')
  return `<svg width="${size}" height="${height}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true" class="shrink-0 ${className}">${paths}</svg>`
}
