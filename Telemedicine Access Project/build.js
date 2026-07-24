/**
 * Build Script for Vercel Static Deployment
 * Telemedicine Access Platform for Rural Healthcare in Tamil Nadu
 */

const fs = require('fs');
const path = require('path');

function copyRecursiveSync(src, dest) {
  const exists = fs.existsSync(src);
  const stats = exists && fs.statSync(src);
  const isDirectory = exists && stats.isDirectory();
  if (isDirectory) {
    if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
    fs.readdirSync(src).forEach((childItemName) => {
      copyRecursiveSync(path.join(src, childItemName), path.join(dest, childItemName));
    });
  } else {
    fs.copyFileSync(src, dest);
  }
}

console.log('📦 Building static distribution for Vercel deployment...');

// Generate build outputs in dist and public directories for maximum compatibility
['dist', 'public'].forEach((dirName) => {
  const targetDir = path.join(__dirname, dirName);
  if (fs.existsSync(targetDir)) {
    fs.rmSync(targetDir, { recursive: true, force: true });
  }
  fs.mkdirSync(targetDir, { recursive: true });

  copyRecursiveSync(path.join(__dirname, 'index.html'), path.join(targetDir, 'index.html'));

  if (fs.existsSync(path.join(__dirname, 'js'))) {
    copyRecursiveSync(path.join(__dirname, 'js'), path.join(targetDir, 'js'));
  }

  if (fs.existsSync(path.join(__dirname, 'styles'))) {
    copyRecursiveSync(path.join(__dirname, 'styles'), path.join(targetDir, 'styles'));
  }
});

console.log('✅ Build complete! Static assets generated in ./dist and ./public directories.');
