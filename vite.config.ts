import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { qualityControlVitePlugin } from './tests/utils/qualityControlVitePlugin';
import { spawn } from 'child_process';
import path from 'path';
import fs from 'fs';

function phpDevMiddlewarePlugin(): Plugin {
  return {
    name: 'vite-plugin-php-dev-server',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const rawUrl = req.url || '';
        const url = rawUrl.replace(/^\/dev\/website-transformation/, '');
        if (url.startsWith('/backend/api/') || url.startsWith('/backend/')) {
          const pathname = url.split('?')[0];
          if (pathname.endsWith('.php')) {
            const scriptPath = path.resolve(__dirname, '.' + pathname);
            if (fs.existsSync(scriptPath)) {
              // Collect request body
              const chunks: Buffer[] = [];
              req.on('data', chunk => chunks.push(chunk));
              req.on('end', () => {
                const body = Buffer.concat(chunks);
                const env = {
                  ...process.env,
                  REQUEST_METHOD: req.method || 'GET',
                  CONTENT_TYPE: req.headers['content-type'] || 'application/json',
                  CONTENT_LENGTH: body.length.toString(),
                  QUERY_STRING: url.includes('?') ? url.split('?')[1] : '',
                  REMOTE_ADDR: req.socket.remoteAddress || '127.0.0.1',
                  HTTP_REFERER: req.headers['referer'] || '',
                  HTTP_USER_AGENT: req.headers['user-agent'] || '',
                  HTTP_AUTHORIZATION: req.headers['authorization'] || '',
                  HTTP_X_ADMIN_TOKEN: (req.headers['x-admin-token'] as string) || '',
                  HTTP_COOKIE: req.headers['cookie'] || '',
                  SCRIPT_FILENAME: scriptPath,
                };

                const php = spawn('php', [scriptPath], { env });
                const stdoutChunks: Buffer[] = [];
                const stderrChunks: Buffer[] = [];

                if (body.length > 0) {
                  php.stdin.write(body);
                }
                php.stdin.end();

                php.stdout.on('data', data => stdoutChunks.push(data));
                php.stderr.on('data', data => stderrChunks.push(data));

                php.on('close', () => {
                  const rawBuf = Buffer.concat(stdoutChunks);
                  if (pathname.endsWith('download_resume.php') && rawBuf.slice(0, 4).toString('utf-8') === '%PDF') {
                    res.statusCode = 200;
                    res.setHeader('Content-Type', 'application/pdf');
                    res.setHeader('Content-Disposition', 'inline; filename="resume.pdf"');
                    res.end(rawBuf);
                    return;
                  }
                  const stdoutStr = rawBuf.toString('utf-8');
                  const stderrStr = Buffer.concat(stderrChunks).toString('utf-8');

                  if (stderrStr && !stdoutStr) {
                    res.statusCode = 500;
                    res.setHeader('Content-Type', 'application/json');
                    res.end(JSON.stringify({ error: stderrStr }));
                    return;
                  }

                  let responseBody = stdoutStr;
                  const headerEndIndex = stdoutStr.indexOf('\r\n\r\n');
                  const altHeaderEndIndex = stdoutStr.indexOf('\n\n');
                  const splitIndex = headerEndIndex !== -1 ? headerEndIndex : altHeaderEndIndex;
                  const splitLen = headerEndIndex !== -1 ? 4 : 2;

                  if (splitIndex !== -1 && (stdoutStr.slice(0, splitIndex).includes('Content-Type:') || stdoutStr.slice(0, splitIndex).includes('HTTP/'))) {
                    const headerPart = stdoutStr.slice(0, splitIndex);
                    responseBody = stdoutStr.slice(splitIndex + splitLen);
                    for (const line of headerPart.split(/\r?\n/)) {
                      const colonIdx = line.indexOf(':');
                      if (colonIdx > 0) {
                        const hKey = line.slice(0, colonIdx).trim();
                        const hVal = line.slice(colonIdx + 1).trim();
                        if (hKey.toLowerCase() === 'status') {
                          res.statusCode = parseInt(hVal.split(' ')[0], 10) || 200;
                        } else {
                          res.setHeader(hKey, hVal);
                        }
                      }
                    }
                  } else {
                    res.setHeader('Content-Type', 'application/json; charset=utf-8');
                  }

                  if (!res.statusCode) res.statusCode = 200;
                  res.end(responseBody);
                });

                php.on('error', err => {
                  res.statusCode = 500;
                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify({ error: `PHP execution error: ${err.message}` }));
                });
              });
              return;
            }
          }
        }
        next();
      });
    }
  };
}

function excludeBuildFilesPlugin(): Plugin {
  return {
    name: 'exclude-build-files-plugin',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const filesToRemove = ['.htaccess', 'robots.txt', 'sitemap.xml'];
      for (const file of filesToRemove) {
        const filePath = path.join(distDir, file);
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      }
    }
  };
}

export default defineConfig(({ command }) => {
  // Production base defaults to '/' for live deployment at https://hexalearn.com/
  // Staging development subdirectory builds can be triggered via VITE_BASE_PATH or STAGING=1
  const base = process.env.VITE_BASE_PATH !== undefined 
    ? process.env.VITE_BASE_PATH 
    : (process.env.STAGING === '1' ? '/dev/website-transformation/' : '/');

  return {
    base,
    plugins: [react(), qualityControlVitePlugin(), phpDevMiddlewarePlugin(), excludeBuildFilesPlugin()],
    build: {
      outDir: 'dist',
      emptyOutDir: true,
    },
    server: {
      host: true, // Listen on all network interfaces (0.0.0.0) so localhost, 192.168.1.223, and network hosts work
      port: 3000,
      open: true,
      cors: true,
    }
  };
});
