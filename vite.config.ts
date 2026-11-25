import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { createServer, defineConfig, type Plugin } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'

const CONTENT = fileURLToPath(new URL('./content.json', import.meta.url))

function contentMeta(): Plugin {
  return {
    name: 'content-meta',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const { site, hero } = JSON.parse(readFileSync(CONTENT, 'utf8'))
        return html
          .replace('%HERO_PHOTO%', hero.photo.src)
          .replace(/%CONTENT_(\w+)%/g, (_, key: string) => {
            const value = site[key.toLowerCase().replace(/_(\w)/g, (_m: string, c: string) => c.toUpperCase())]
            return String(value ?? '').replace(/"/g, '&quot;')
          })
      },
    },
    configureServer(server) {
      server.watcher.add(CONTENT)
    },
  }
}

function prerender(): Plugin {
  return {
    name: 'prerender',
    apply: 'build',
    async transformIndexHtml(html) {
      const vite = await createServer({
        root: fileURLToPath(new URL('.', import.meta.url)),
        configFile: false,
        plugins: [svelte()],
        appType: 'custom',
        server: { middlewareMode: true },
        logLevel: 'silent',
      })
      try {
        const { render } = await vite.ssrLoadModule('svelte/server')
        const { default: App } = await vite.ssrLoadModule('/src/App.svelte')
        return html.replace('<div id="app"></div>', `<div id="app">${render(App).body}</div>`)
      } finally {
        await vite.close()
      }
    },
  }
}

export default defineConfig({
  plugins: [svelte(), contentMeta(), prerender()],
  build: { target: 'es2022', assetsInlineLimit: 2048 },
  server: { port: 5174, strictPort: true, allowedHosts: ['.trycloudflare.com'] },
  preview: { port: 4174, allowedHosts: ['.trycloudflare.com'] },
})
