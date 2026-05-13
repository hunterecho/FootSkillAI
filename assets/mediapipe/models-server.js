const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 8084;
const MODELS_DIR = path.join(__dirname, 'models');
const CDN_BASE = 'https://cdn.jsdelivr.net/npm/@mediapipe/pose@0.5.1675469404';

if (!fs.existsSync(MODELS_DIR)) {
  fs.mkdirSync(MODELS_DIR, { recursive: true });
}

const mimeTypes = {
  '.js': 'application/javascript',
  '.wasm': 'application/wasm',
  '.data': 'application/octet-stream',
  '.bin': 'application/octet-stream',
  '.txt': 'text/plain',
  '.mtk': 'application/octet-stream',
  '.html': 'text/html'
};

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url);
  let pathname = parsedUrl.pathname;

  if (pathname === '/' || pathname === '/index.html') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<html><head><title>MediaPipe Models</title></head><body><h1>MediaPipe Pose Models Server</h1><p>Serving local MediaPipe models for mobile testing</p></body></html>');
    return;
  }

  const localPath = path.join(MODELS_DIR, pathname);

  if (fs.existsSync(localPath)) {
    const ext = path.extname(localPath);
    const contentType = mimeTypes[ext] || 'application/octet-stream';
    console.log(`Serving local file: ${pathname}`);
    res.writeHead(200, { 'Content-Type': contentType });
    fs.createReadStream(localPath).pipe(res);
    return;
  }

  const cdnUrl = CDN_BASE + pathname;
  console.log(`Proxying from CDN: ${cdnUrl}`);

  https.get(cdnUrl, (cdnRes) => {
    if (cdnRes.statusCode === 200) {
      const ext = path.extname(pathname);
      const contentType = mimeTypes[ext] || 'application/octet-stream';
      res.writeHead(200, { 'Content-Type': contentType });

      const fileWriteStream = fs.createWriteStream(localPath);
      cdnRes.pipe(fileWriteStream);
      cdnRes.pipe(res);

      fileWriteStream.on('finish', () => {
        console.log(`Cached: ${pathname}`);
      });
    } else {
      res.writeHead(cdnRes.statusCode, { 'Content-Type': 'text/plain' });
      res.end(`Failed to fetch from CDN: ${cdnRes.statusCode}`);
    }
  }).on('error', (err) => {
    console.error(`CDN error: ${err.message}`);
    res.writeHead(500, { 'Content-Type': 'text/plain' });
    res.end(`CDN proxy error: ${err.message}`);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`\n========================================`);
  console.log(`MediaPipe Models Server running!`);
  console.log(`========================================`);
  console.log(`Local URL: http://localhost:${PORT}`);
  console.log(`Network URL: http://192.168.72.175:${PORT}`);
  console.log(`Models directory: ${MODELS_DIR}`);
  console.log(`\nFeatures:`);
  console.log(`- Automatically downloads from CDN on first request`);
  console.log(`- Caches files locally for fast subsequent access`);
  console.log(`- Ready for mobile testing!\n`);
});
