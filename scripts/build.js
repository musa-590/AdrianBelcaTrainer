const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { execSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const srcDir = path.join(root, 'src');
const publicDir = path.join(root, 'public');
const distDir = path.join(root, 'dist');
const assetsDir = path.join(distDir, 'assets');

// 1. Limpiar carpeta dist/
fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(assetsDir, { recursive: true });

// 2. Compilar y purgar Tailwind CSS minificado
const tempCssPath = path.join(assetsDir, 'styles.css');
execSync(
  `npx tailwindcss -i "${path.join(srcDir, 'styles.css')}" -o "${tempCssPath}" --minify`,
  { cwd: root, stdio: 'inherit' }
);

const cssContent = fs.readFileSync(tempCssPath);
const cssHash = crypto.createHash('sha256').update(cssContent).digest('hex').slice(0, 8);
const cssFileName = `styles.${cssHash}.css`;
fs.renameSync(tempCssPath, path.join(assetsDir, cssFileName));

// 3. Versionar app.js con hash para caché inmutable en Vercel Edge
const jsContent = fs.readFileSync(path.join(srcDir, 'app.js'));
const jsHash = crypto.createHash('sha256').update(jsContent).digest('hex').slice(0, 8);
const jsFileName = `app.${jsHash}.js`;
fs.writeFileSync(path.join(assetsDir, jsFileName), jsContent);

// 4. Generar dist/index.html inyectando rutas con hash
let html = fs.readFileSync(path.join(srcDir, 'index.html'), 'utf8');
html = html
  .replace('{{STYLES_PATH}}', `/assets/${cssFileName}`)
  .replace('{{SCRIPT_PATH}}', `/assets/${jsFileName}`);
fs.writeFileSync(path.join(distDir, 'index.html'), html);

// 5. Copiar archivos estáticos públicos (favicon, robots.txt, etc.)
if (fs.existsSync(publicDir)) {
  for (const entry of fs.readdirSync(publicDir, { withFileTypes: true })) {
    const srcPath = path.join(publicDir, entry.name);
    const destPath = path.join(distDir, entry.name);
    if (entry.isDirectory()) {
      fs.cpSync(srcPath, destPath, { recursive: true });
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

console.log(`Build completado -> dist/ (CSS: ${cssFileName}, JS: ${jsFileName})`);
