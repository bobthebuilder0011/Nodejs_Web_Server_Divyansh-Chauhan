const http = require("http");
const fs = require("fs").promises;
const path = require("path");

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, "public");

// Route-to-file mapping for clean modular routing
const ROUTES = {
  "/": "home.html",
  "/home": "home.html",
  "/about": "about.html",
  "/contact": "contact.html",
  "/services": "services.html",
};

/**
 * Asynchronously reads a file from public/ and sends it with the given status and content type.
 */
async function serveFile(res, fileName, contentType, statusCode = 200) {
  const filePath = path.join(PUBLIC_DIR, fileName);
  const content = await fs.readFile(filePath);
  res.writeHead(statusCode, { "Content-Type": contentType });
  res.end(content);
}

/**
 * Main HTTP request handler.
 */
async function handleRequest(req, res) {
  // Normalize pathname (strip query string and trailing slash except for root)
  const reqUrl = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  let pathname = reqUrl.pathname;
  if (pathname.length > 1 && pathname.endsWith("/")) {
    pathname = pathname.slice(0, -1);
  }

  const timestamp = new Date().toISOString();

  try {
    // Serve CSS stylesheet
    if (pathname === "/style.css") {
      await serveFile(res, "style.css", "text/css; charset=utf-8", 200);
      console.log(`[${timestamp}] ${req.method} ${pathname} -> 200 OK`);
      return;
    }

    // Serve HTML page for known routes
    if (Object.prototype.hasOwnProperty.call(ROUTES, pathname)) {
      await serveFile(res, ROUTES[pathname], "text/html; charset=utf-8", 200);
      console.log(`[${timestamp}] ${req.method} ${pathname} -> 200 OK (${ROUTES[pathname]})`);
      return;
    }

    // Handle unknown routes with custom 404 page
    await serveFile(res, "404.html", "text/html; charset=utf-8", 404);
    console.log(`[${timestamp}] ${req.method} ${pathname} -> 404 Not Found`);
  } catch (err) {
    // Unexpected server error
    console.error(`[${timestamp}] ERROR handling ${pathname}:`, err.message);
    res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("500 Internal Server Error");
  }
}

// Create and start the HTTP server
const server = http.createServer((req, res) => {
  handleRequest(req, res);
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/home`);
});
