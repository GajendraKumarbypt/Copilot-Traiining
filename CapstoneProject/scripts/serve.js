// Minimal static server for demo `npm start` (not for production)
const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.env.PORT || 3000;
const publicDir = path.join(__dirname, '..', 'public');

const server = http.createServer((req, res) => {
  let file = req.url === '/' ? '/index.html' : req.url;
  const full = path.join(publicDir, file);
  fs.readFile(full, (err, data) => {
    if (err) {
      res.statusCode = 404;
      res.end('Not found');
      return;
    }
    res.end(data);
  });
});

server.listen(port, () => {
  console.log(`Dev server running at http://localhost:${port}`);
});
