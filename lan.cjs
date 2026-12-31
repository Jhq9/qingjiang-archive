// Run with Node 22+: node lan.cjs [local IPv4 address]
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const fs = require('node:fs');
const { BlockList } = require('node:net');

const ips = Object.values(os.networkInterfaces()).flat()
  .filter(i => i.family === 'IPv4' && !i.internal && i.cidr);
const nic = ips.find(i => i.address === process.argv[2]) ||
  (!process.argv[2] && ips.find(i => i.address.startsWith('10.0.76.')));
if (!nic) throw new Error('Specify your LAN IPv4 address: node lan.cjs <address>');
const port = 1999;
const clients = new BlockList();
clients.addSubnet(nic.address, Number(nic.cidr.split('/')[1]));

const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg'
};
const files = new Map();
for (const entry of fs.readdirSync(path.join(__dirname, 'episode'), {withFileTypes: true})) {
  if (entry.isFile() && Object.hasOwn(types, path.extname(entry.name))) {
    files.set('/' + entry.name, path.join(__dirname, 'episode', entry.name));
  }
}
files.set('/', files.get('/index.html'));
files.set('/assets/case01_radio.jpg', path.join(__dirname, 'assets', 'case01_radio.jpg'));

http.createServer((req, res) => {
  const fail = code => res.writeHead(code).end();
  if (!clients.check(req.socket.remoteAddress)) return fail(403);
  if (req.method !== 'GET' && req.method !== 'HEAD') return fail(405);
  const file = files.get(req.url.split('?')[0]);
  if (!file) return fail(404);
  fs.stat(file, (error, info) => {
    if (error || !info.isFile()) return fail(404);
    const size = info.size;
    let start = 0, end = size - 1;
    res.setHeader('Content-Type', types[path.extname(file)]);
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Accept-Ranges', 'bytes');
    // Browsers seek in the cassette recording with HTTP byte ranges.
    const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    if (range && (range[1] || range[2])) {
      start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
      if (range[1] && range[2]) end = Math.min(end, Number(range[2]));
      if (start > end) {
        res.setHeader('Content-Range', 'bytes */' + size);
        return fail(416);
      }
      res.statusCode = 206;
      res.setHeader('Content-Range', 'bytes ' + start + '-' + end + '/' + size);
    }
    res.setHeader('Content-Length', end - start + 1);
    if (req.method === 'HEAD') return res.end();
    const stream = fs.createReadStream(file, {start, end});
    stream.on('error', () => res.destroy());
    res.on('close', () => stream.destroy());
    stream.pipe(res);
  });
}).listen(port, nic.address, () => console.log('http://' + nic.address + ':' + port + '/'));
