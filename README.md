# CSP Violation Report Test

This project demonstrates Content Security Policy (CSP) violation reporting using a custom HTTP server with strict CSP headers.

## What it does

- Serves a simple HTML page with JavaScript that intentionally violates CSP rules
- Implements a strict Content Security Policy that:
  - Blocks all sources by default (`default-src 'none'`)
  - Only allows scripts with a specific nonce (`script-src 'nonce-TEST'`)
  - Restricts other resources to same-origin only
  - Reports violations to `/csp-violation-report` endpoint
- Logs CSP violation reports to the console

## How to start the server

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```

3. Open your browser and navigate to `http://localhost:8080`

4. Open the browser's developer console to see CSP violations and check the server console for violation reports.
