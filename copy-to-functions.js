const fs = require('fs-extra');
const path = require('path');

console.log('Copying Next.js files to functions directory...');

const sourceDir = path.join(__dirname);
const functionsDir = path.join(__dirname, 'functions');

// Copy .next build directory
console.log('Copying .next directory...');
fs.copySync(path.join(sourceDir, '.next'), path.join(functionsDir, '.next'));

// Copy public directory
console.log('Copying public directory...');
fs.copySync(path.join(sourceDir, 'public'), path.join(functionsDir, 'public'));

// Copy package.json (for Next.js dependencies)
console.log('Copying package.json...');
const packageJson = require('./package.json');
const functionsPackageJson = require('./functions/package.json');

// Merge dependencies
functionsPackageJson.dependencies = {
    ...functionsPackageJson.dependencies,
    ...packageJson.dependencies
};

fs.writeJsonSync(
    path.join(functionsDir, 'package.json'),
    functionsPackageJson,
    { spaces: 2 }
);

// Copy next.config.mjs
console.log('Copying next.config.mjs...');
fs.copySync(
    path.join(sourceDir, 'next.config.mjs'),
    path.join(functionsDir, 'next.config.mjs')
);

console.log('✓ Copy complete! Functions directory is ready for deployment.');
