import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Local dev/preview helper: serve the branded 404.html with status 404 for
 * unknown HTML navigation routes, matching Cloudflare's 404-page behavior.
 * Existing files and assets are left to Vite's normal static middleware.
 */
function notFoundPagePlugin() {
  let root = process.cwd();
  let outDir = path.resolve(root, 'production_ready_website/public');

  const sendNotFound = (res: any, htmlPath: string) => {
    fs.readFile(htmlPath, (error, html) => {
      if (error) {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.end('Not found');
        return;
      }
      res.statusCode = 404;
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.end(html);
    });
  };

  const makeHandler = (htmlPath: string, knownRoots: string[]) => {
    return (req: any, res: any, next: () => void) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') return next();
      const urlPath = String(req.url || '/').split('?')[0];
      const accept = String(req.headers.accept || '');
      if (!accept.includes('text/html') || /\.[a-zA-Z0-9]+$/.test(urlPath)) return next();

      let decoded: string;
      try {
        decoded = decodeURIComponent(urlPath);
      } catch {
        return next();
      }

      const relative = decoded.replace(/^\/+/, '');
      const candidates = knownRoots.flatMap((base) =>
        relative
          ? [path.join(base, relative), path.join(base, relative, 'index.html')]
          : [path.join(base, 'index.html')],
      );

      const exists = candidates.some((candidate) => {
        try {
          return fs.statSync(candidate).isFile();
        } catch {
          return false;
        }
      });

      if (exists) return next();
      sendNotFound(res, htmlPath);
    };
  };

  return {
    name: 'tracingsignal-not-found-page',
    configResolved(config: any) {
      root = config.root;
      outDir = path.resolve(root, config.build.outDir);
    },
    configureServer(server: any) {
      const htmlPath = path.resolve(root, 'public/404.html');
      const roots = [path.resolve(root, 'public'), path.resolve(root)];
      return () => {
        server.middlewares.use(makeHandler(htmlPath, roots));
      };
    },
    configurePreviewServer(server: any) {
      server.middlewares.use(makeHandler(path.join(outDir, '404.html'), [outDir]));
    },
  };
}

export default defineConfig({
  plugins: [react(), notFoundPagePlugin()],
  // The site is one page with hash anchors only; no client-side routes.
  // "mpa" avoids SPA soft-404s and lets the branded 404.html be served.
  appType: 'mpa',
  build: {
    target: 'es2022',
    // Build straight into the committed Cloudflare deploy directory.
    // No dist/ duplicate or copy script is needed.
    outDir: 'production_ready_website/public',
    emptyOutDir: true,
  },
});
