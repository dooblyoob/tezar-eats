import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { extname, resolve, sep } from 'node:path'

const root = fileURLToPath(new URL('../dist/', import.meta.url))
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
}
const port = Number(process.env.PORT || 5173)
createServer(async (request, response) => {
  try {
    const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname)
    const file = resolve(root, path === '/' ? 'index.html' : '.' + path)
    if (!file.startsWith(resolve(root) + sep) || !types[extname(file)]) throw Error()
    const data = await readFile(file)
    response.writeHead(200, { 'Content-Type': types[extname(file)] })
    response.end(data)
  } catch {
    response.writeHead(404).end('Page not found')
  }
}).listen(port, '127.0.0.1', () => console.log('Preview at http://127.0.0.1:' + port))
