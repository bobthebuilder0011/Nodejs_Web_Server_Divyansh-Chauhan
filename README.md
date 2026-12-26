# Assignment 6: Creating a Simple Web Server with Node.js

**Author:** Divyansh Chauhan  
**GitHub Repository:** https://github.com/bobthebuilder0011/Nodejs_Web_Server_Divyansh-Chauhan

## How It Works
- Built using Node.js core modules (`http`, `fs.promises`, and `path`) with no external dependencies.
- Listens on port `3000` (configurable via `PORT` environment variable).
- Uses an asynchronous `serveFile()` helper to read HTML/CSS files from `public/` and send them with appropriate `Content-Type` headers and HTTP status codes.
- Normalizes URL paths and matches them against a modular `ROUTES` map:
  - `/` & `/home` → `public/home.html` (`200 OK`)
  - `/about` → `public/about.html` (`200 OK`)
  - `/contact` → `public/contact.html` (`200 OK`)
  - `/services` → `public/services.html` (`200 OK`, enhanced route)
  - `/style.css` → `public/style.css` (`200 OK`)
  - Any invalid route → `public/404.html` (`404 Not Found`)

## Run Locally
```bash
npm start
```
Then visit:
- http://localhost:3000/home
- http://localhost:3000/about
- http://localhost:3000/services
- http://localhost:3000/contact
- http://localhost:3000/invalid (404 test)
