import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import { findMaxGamutEdgeIndex, getGamutEdgePath } from '@classroom-tools/oklch-colors'

const path = '/class-group-shuffler/'
const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1]
const gamutEdge = getGamutEdgePath('oklch-plus', 0.001)

export default defineConfig(({ command }) => ({
  base: command === 'serve'
    ? path
    : process.env.BASE_URL ?? (process.env.GITHUB_ACTIONS && repoName ? `/${repoName}${path}` : '/'),
  plugins: [svelte()],
  define: { __OKLCH_GROUP_EDGE__: JSON.stringify(gamutEdge[findMaxGamutEdgeIndex(gamutEdge)]) },
  server: { port: 5199, strictPort: true },
}))
