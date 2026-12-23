import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

const IMG = /\.(jpe?g|png|webp|avif|gif)$/i;

// Lists every image in public/gallery as /gallery/photos.json (dev and build).
function galleryManifest() {
  const dir = path.resolve('public/gallery');
  const list = () =>
    (fs.existsSync(dir) ? fs.readdirSync(dir) : [])
      .filter((f) => IMG.test(f))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  return {
    name: 'gallery-manifest',
    configureServer(server) {
      server.middlewares.use('/gallery/photos.json', (_req, res) => {
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(list()));
      });
    },
    closeBundle() {
      const out = path.resolve('dist/gallery');
      fs.mkdirSync(out, { recursive: true });
      fs.writeFileSync(path.join(out, 'photos.json'), JSON.stringify(list()));
    },
  };
}

export default defineConfig({ envPrefix: ['VITE_', 'NEXT_PUBLIC_'], plugins: [react(), galleryManifest()] });
