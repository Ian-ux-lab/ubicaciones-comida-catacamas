import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const outDir = path.resolve('public/images');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const images = [
  {
    src: 'C:\\Users\\Ian Saenz\\.gemini\\antigravity-ide\\brain\\0b432407-c89f-4a43-a179-c84f8b832c1b\\parque_felix_1787849797483.jpg',
    dest: path.join(outDir, 'parque-felix.webp')
  },
  {
    src: 'C:\\Users\\Ian Saenz\\.gemini\\antigravity-ide\\brain\\0b432407-c89f-4a43-a179-c84f8b832c1b\\iglesia_san_francisco_1787849816434.jpg',
    dest: path.join(outDir, 'iglesia-san-francisco.webp')
  },
  {
    src: 'C:\\Users\\Ian Saenz\\.gemini\\antigravity-ide\\brain\\0b432407-c89f-4a43-a179-c84f8b832c1b\\cuevas_talgua_1787849838857.jpg',
    dest: path.join(outDir, 'cuevas-de-talgua.webp')
  },
  {
    src: 'C:\\Users\\Ian Saenz\\.gemini\\antigravity-ide\\brain\\0b432407-c89f-4a43-a179-c84f8b832c1b\\cerro_la_cruz_1787849859487.jpg',
    dest: path.join(outDir, 'cerro-la-cruz.webp')
  }
];

async function convert() {
  for (const img of images) {
    console.log(`Converting ${img.src} -> ${img.dest}`);
    await sharp(img.src)
      .resize(1600, 900, { fit: 'cover' })
      .webp({ quality: 85, effort: 6 })
      .toFile(img.dest);
    console.log(`Saved: ${img.dest}`);
  }
}

convert().then(() => console.log('All images converted to WebP successfully!'));
