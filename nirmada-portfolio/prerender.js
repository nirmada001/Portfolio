// Puts the rendered page into dist/index.html, because most AI crawlers do not run JavaScript.
import { readFile, writeFile } from 'node:fs/promises'
import { render } from './node_modules/.ssr/entry-server.js'

const file = new URL('./dist/index.html', import.meta.url)
const root = '<div id="root"></div>'
const html = await readFile(file, 'utf8')
const content = render()

if (!html.includes(root)) throw new Error('Prerender failed: empty #root not found in dist/index.html')
if (!content.includes('<h1')) throw new Error('Prerender failed: rendered page has no <h1>')

await writeFile(file, html.replace(root, () => `<div id="root">${content}</div>`))
