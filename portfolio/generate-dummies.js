const fs = require('fs');
const path = require('path');

// A 1x1 transparent WebP base64 string
const base64WebP = 'UklGRhoAAABXRUJQVlA4TA0AAAAvAAAAEAcQERGIiP4HAA==';
const buffer = Buffer.from(base64WebP, 'base64');

const dir = path.join(__dirname, 'public', 'sequence');
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

for (let i = 0; i < 120; i++) {
  const filename = `frame_${i}_delay-0.04s.webp`;
  fs.writeFileSync(path.join(dir, filename), buffer);
}
console.log('Generated 120 dummy WebP frames.');
