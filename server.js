const httpServer = require('http-server');
const path = require('path');

const port = 8080;

// Create server with custom headers for strict CSP
const server = httpServer.createServer({
  root: path.join(__dirname),
  cache: -1,
  headers: {
    'Content-Security-Policy': [
      "default-src 'none'",
      "script-src 'nonce-TEST'",
      "style-src 'self'",
      "img-src 'self'",
      "font-src 'self'",
      "connect-src 'self'",
      "report-uri /csp-violation-report"
    ].join('; ')
  }
});

server.server.on("request", (req) => {
  if (req.url === '/csp-violation-report' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      console.log('CSP Violation Report:', JSON.parse(body));
    });
  }
});

server.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});