
const fs = require('node:fs');
const path = require('node:path');

const distDirectory = path.join(__dirname, 'dist');

fs.mkdirSync(distDirectory, { recursive: true });

fs.copyFileSync(
  path.join(__dirname, 'index.html'),
  path.join(distDirectory, 'index.html')
);

const modelDirectory = path.join(distDirectory, 'assets', 'models');
fs.mkdirSync(modelDirectory, { recursive: true });
fs.copyFileSync(
  path.join(__dirname, 'assets', 'models', 'tesla-model-x-2020.glb'),
  path.join(modelDirectory, 'tesla-model-x-2020.glb')
);
fs.copyFileSync(
  path.join(__dirname, 'assets', 'models', 'README.md'),
  path.join(modelDirectory, 'README.md')
);
const vendorDirectory = path.join(distDirectory, 'assets', 'vendor');
fs.mkdirSync(vendorDirectory, { recursive: true });
fs.copyFileSync(
  path.join(__dirname, 'assets', 'vendor', 'three-r128.min.js'),
  path.join(vendorDirectory, 'three-r128.min.js')
);
fs.copyFileSync(
  path.join(__dirname, 'assets', 'vendor', 'GLTFLoader-r128.js'),
  path.join(vendorDirectory, 'GLTFLoader-r128.js')
);
fs.copyFileSync(
  path.join(__dirname, 'assets', 'vendor', 'LICENSE.txt'),
  path.join(vendorDirectory, 'LICENSE.txt')
);

console.log('Website restored successfully. Existing app icons preserved.');
