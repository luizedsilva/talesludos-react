import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

// Versão do motor do jogo (public/game): muda a cada build e vai no endereço dos arquivos
// (?v=...), para o navegador não usar uma cópia antiga guardada em cache depois de uma publicação.
const VERSAO_MOTOR = Date.now().toString(36)

// As páginas de public/game são copiadas sem processamento; aqui o marcador __VERSAO__
// delas é trocado pela versão do build.
function versaoMotor() {
  let outDir = 'dist'
  return {
    name: 'versao-motor',
    apply: 'build',
    configResolved(config) { outDir = config.build.outDir },
    closeBundle() {
      for (const page of ['game/index.html', 'game/preview.html']) {
        const file = join(outDir, page)
        writeFileSync(file, readFileSync(file, 'utf8').replaceAll('__VERSAO__', VERSAO_MOTOR))
      }
    }
  }
}

// BASE_PATH permite publicar em um subcaminho (ex.: GitHub Pages em /talesludos-react/).
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  define: { __VERSAO_MOTOR__: JSON.stringify(VERSAO_MOTOR) },
  plugins: [react(), versaoMotor()]
})
