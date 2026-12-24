import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import { projects } from './src/projects.js'

const base = '/aman-portfolio/' // Change if repo name differs

// Gives every project a real page, so links work directly and show the right title when shared.
const projectPages = () => ({
  name: 'project-pages',
  apply: 'build',
  closeBundle() {
    const html = fs.readFileSync('dist/index.html', 'utf8')
    const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;')
    for (const p of projects) {
      const title = esc(`${p.name} | Aman Tiwari`), text = esc(p.summary)
      const url = `https://brahminladka.github.io${base}projects/${p.slug}/`
      const page = html
        .replace(/<title>.*?<\/title>/, () => `<title>${title}</title>`)
        .replace(/(name="description" content=")[^"]*/, (_, a) => a + text)
        .replace(/(property="og:title" content=")[^"]*/, (_, a) => a + title)
        .replace(/(property="og:description" content=")[^"]*/, (_, a) => a + text)
        .replace(/(property="og:url" content=")[^"]*/, (_, a) => a + url)
        .replace(/(rel="canonical" href=")[^"]*/, (_, a) => a + url)
      fs.mkdirSync(`dist/projects/${p.slug}`, { recursive: true })
      fs.writeFileSync(`dist/projects/${p.slug}/index.html`, page)
    }
    fs.copyFileSync('dist/index.html', 'dist/404.html')
  },
})

export default defineConfig({ plugins: [react(), projectPages()], base })
