import { defineConfig, type Plugin } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

function figmaAssetPlugin(): Plugin {
  return {
    name: 'figma-asset-placeholder',
    resolveId(source) {
      if (source.startsWith('figma:asset/')) {
        return '\0' + source
      }
    },
    load(id) {
      if (id.startsWith('\0figma:asset/')) {
        const filename = id.replace('\0figma:asset/', '')
        const label = filename.slice(0, 12)
        const svg = `<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22 viewBox=%220 0 400 300%22><rect width=%22400%22 height=%22300%22 fill=%22%23EEEEEE%22/><text x=%22200%22 y=%22140%22 text-anchor=%22middle%22 font-family=%22Inter,sans-serif%22 font-size=%2214%22 fill=%22%230038BC%22>Figma Asset</text><text x=%22200%22 y=%22170%22 text-anchor=%22middle%22 font-family=%22monospace%22 font-size=%2210%22 fill=%22%23999%22>${label}…</text></svg>`
        return `export default "data:image/svg+xml,${svg}"`
      }
    },
  }
}

export default defineConfig({
  plugins: [
    figmaAssetPlugin(),
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv'],
})
