const http = require('node:http');

const version = 'v1';
const port = Number(process.env.PORT ?? 3000);

http.createServer((request, response) => {
  const path = request.url.split('?')[0];
  response.setHeader('Content-Type', 'application/json');
  response.setHeader('Cache-Control', 'no-store');

  if (path !== '/version') {
    response.writeHead(404);
    response.end('{"error":"Not found"}\n');
    return;
  }
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' });
    response.end('{"error":"Method not allowed"}\n');
    return;
  }
  response.end(JSON.stringify({ version }) + '\n');
}).listen(port, '0.0.0.0');
