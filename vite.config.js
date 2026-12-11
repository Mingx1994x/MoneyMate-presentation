import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig({
  // singlefile：把 JS、CSS、字體全部包進 dist/index.html，現場離線雙擊就能打開
  plugins: [tailwindcss(), viteSingleFile()],
})
