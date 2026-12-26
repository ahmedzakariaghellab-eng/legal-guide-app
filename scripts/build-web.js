// يحوّل src/index.src.html إلى www/ يعمل بلا إنترنت (Tailwind + FontAwesome + Cairo محلية)
const fs = require('fs'), path = require('path'), cp = require('child_process');
const root = path.join(__dirname, '..'), www = path.join(root, 'www'), V = path.join(www, 'vendor');
fs.mkdirSync(path.join(V, 'webfonts'), { recursive: true });
fs.mkdirSync(path.join(V, 'fonts'), { recursive: true });
const nm = p => path.join(root, 'node_modules', p);

// 1) Tailwind
cp.execSync(`npx tailwindcss -c tailwind.config.js -i scripts/tw.css -o www/vendor/tailwind.css --minify`, { cwd: root, stdio: 'inherit' });
// 2) FontAwesome
let fa = fs.readFileSync(nm('@fortawesome/fontawesome-free/css/all.min.css'), 'utf8');
fa = fa.replace(/\.\.\/webfonts\//g, 'webfonts/').replace(/,\s*url\([^)]*\.ttf[^)]*\)[^;}]*/g, ''); fs.writeFileSync(path.join(V, 'fa.css'), fa);
for (const f of fs.readdirSync(nm('@fortawesome/fontawesome-free/webfonts')))
  if (/fa-(solid|regular|brands)-\d+\.woff2$/.test(f)) fs.copyFileSync(nm('@fortawesome/fontawesome-free/webfonts/' + f), path.join(V, 'webfonts', f));
// 3) Cairo (عربي + لاتيني فقط)
let css = '';
for (const w of [400, 600, 700, 800]) for (const s of ['arabic', 'latin']) {
  const n = `cairo-${s}-${w}-normal.woff2`;
  fs.copyFileSync(nm('@fontsource/cairo/files/' + n), path.join(V, 'fonts', n));
  css += `@font-face{font-family:'Cairo';font-style:normal;font-display:swap;font-weight:${w};src:url(fonts/${n}) format('woff2');unicode-range:${s === 'arabic' ? 'U+0600-06FF,U+0750-077F,U+08A0-08FF,U+FB50-FDFF,U+FE70-FEFF,U+200C-200F,U+0660-0669' : 'U+0000-00FF,U+2000-206F'}}\n`;
}
fs.writeFileSync(path.join(V, 'cairo.css'), css);

// 4) index.html: استبدال الـCDN + إضافات الجوال/PWA
let h = fs.readFileSync(path.join(root, 'src/index.src.html'), 'utf8');
h = h.replace(/<script src="https:\/\/cdn\.tailwindcss\.com"><\/script>/, '<link rel="stylesheet" href="vendor/tailwind.css">')
     .replace(/<link rel="stylesheet" href="https:\/\/cdnjs\.cloudflare\.com\/[^>]*font-awesome[^>]*>/, '<link rel="stylesheet" href="vendor/fa.css">')
     .replace(/<link href="https:\/\/fonts\.googleapis\.com\/[^>]*>/, '<link rel="stylesheet" href="vendor/cairo.css">')
     .replace(/<meta name="viewport"[^>]*>/, '<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">'
       + '\n<meta name="theme-color" content="#f59e0b"><link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icons/icon-192.png">'
       + '\n<link rel="apple-touch-icon" href="icons/icon-192.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">'
       + '\n<link rel="stylesheet" href="native.css">')
     .replace(/<\/body>/, '<script src="native.js"></script>\n</body>');
if (/cdn\.tailwindcss|cdnjs\.cloudflare|fonts\.googleapis/.test(h)) throw new Error('بقي اعتماد على CDN');
fs.writeFileSync(path.join(www, 'index.html'), h);
for (const f of ['manifest.webmanifest', 'sw.js', 'native.css', 'native.js']) fs.copyFileSync(path.join(root, 'src', f), path.join(www, f));
fs.cpSync(path.join(root, 'build/icons'), path.join(www, 'icons'), { recursive: true });
// رقم نسخة الكاش في الـ SW
const sw = fs.readFileSync(path.join(www, 'sw.js'), 'utf8').replace('__BUILD__', Date.now());
fs.writeFileSync(path.join(www, 'sw.js'), sw);
console.log('✔ www جاهز:', (fs.statSync(path.join(www, 'index.html')).size / 1e6).toFixed(1), 'MB');
