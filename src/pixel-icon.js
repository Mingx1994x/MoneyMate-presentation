import { PIXEL_SPRITES } from './theme/pixel-sprites.ts'

/**
 * 像素圖示，回傳 SVG 字串（照產品 repo 的 PixelIcon.vue）。
 * size 是寬度（px），高度依圖示比例；裝飾用，螢幕報讀器會略過。
 */
export function pixelIcon(name, { size = 24, accent = '#F2C230', className = '' } = {}) {
  const { w, h, layers } = PIXEL_SPRITES[name]
  const height = Math.round((size * h) / w)
  const paths = layers.map((l) => `<path d="${l.d}" fill="${l.fill === 'accent' ? accent : l.fill}"/>`).join('')
  return `<svg width="${size}" height="${height}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true" class="shrink-0 ${className}">${paths}</svg>`
}
