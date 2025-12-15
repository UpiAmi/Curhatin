const fs = require('fs');
const path = require('path');

const src = path.resolve(__dirname, '..', 'generated', 'prisma');
const dest = path.resolve(__dirname, '..', 'node_modules', '.prisma', 'client');

function copyRecursive(srcDir, destDir) {
  if (!fs.existsSync(srcDir)) return;
  if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });
  for (const name of fs.readdirSync(srcDir)) {
    const s = path.join(srcDir, name);
    const d = path.join(destDir, name);
    const stat = fs.statSync(s);
    if (stat.isDirectory()) copyRecursive(s, d);
    else fs.copyFileSync(s, d);
  }
}

try {
  copyRecursive(src, dest);
  console.log('Prisma client copied to', dest);
} catch (e) {
  console.error('Failed to copy Prisma client:', e);
  process.exit(1);
}
