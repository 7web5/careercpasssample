const http = require('http')
const fs   = require('fs')
const path = require('path')
const url  = require('url')

const ROOT = path.join(__dirname, 'site')
const PORT = process.env.PORT || 3001
const MIME = {
  '.html': 'text/html',
  '.css':  'text/css',
  '.js':   'text/javascript',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.svg':  'image/svg+xml',
  '.ico':  'image/x-icon',
  '.woff2':'font/woff2',
}

http.createServer((req, res) => {
  const pathname = url.parse(req.url).pathname
  let filePath = path.join(ROOT, pathname === '/' ? '/index.html' : pathname)

  // safety: don't escape root
  if (!filePath.startsWith(ROOT)) { res.writeHead(403); return res.end('Forbidden') }

  if (!path.extname(filePath)) filePath += '.html'

  fs.readFile(filePath, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Page not found') }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath)] || 'text/plain' })
    res.end(data)
  })
}).listen(PORT, () => console.log('Server running at http://localhost:' + PORT))
