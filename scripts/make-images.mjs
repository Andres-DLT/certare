// Renders the PNG icons and the social sharing image from the Certare mark. Run: node scripts/make-images.mjs
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

/** Fonts are inlined: a page opened with setContent cannot load local files. */
const font = (pkg, file) =>
  'data:font/woff2;base64,' + readFileSync(resolve('node_modules/@fontsource-variable', pkg, 'files', file)).toString('base64');
const fonts = `
  @font-face { font-family: 'Space Grotesk'; src: url('${font('space-grotesk', 'space-grotesk-latin-wght-normal.woff2')}'); font-weight: 300 700; }
  @font-face { font-family: 'Inter'; src: url('${font('inter', 'inter-latin-wght-normal.woff2')}'); font-weight: 100 900; }
  @font-face { font-family: 'JetBrains Mono'; src: url('${font('jetbrains-mono', 'jetbrains-mono-latin-wght-normal.woff2')}'); font-weight: 100 800; }
  html, body { margin: 0; }`;

const mark = (size, radius) => `
  <div style="position:relative;width:${size}px;height:${size}px;border-radius:${radius}px;background:#eeebe4;color:#0d0f13;
              display:flex;align-items:center;justify-content:center;font:700 ${size * 0.58}px 'Space Grotesk'">C
    <div style="position:absolute;top:${size * 0.14}px;right:${size * 0.14}px;width:${size * 0.19}px;height:${size * 0.19}px;
                border-radius:${size * 0.03}px;background:#ff6a3d"></div>
  </div>`;

const images = [
  { file: 'public/favicon-32.png', width: 32, height: 32, html: mark(32, 7) },
  { file: 'public/apple-touch-icon.png', width: 180, height: 180,
    html: `<div style="width:180px;height:180px;background:#0d0f13;display:flex;align-items:center;justify-content:center">${mark(132, 30)}</div>` },
  { file: 'public/og-cover.png', width: 1200, height: 630, html: `
    <div style="width:1200px;height:630px;box-sizing:border-box;padding:72px 80px;background:#0d0f13;color:#eeebe4;
                display:flex;flex-direction:column;justify-content:space-between">
      <div style="display:flex;align-items:center;gap:20px">${mark(64, 16)}
        <span style="font:600 26px 'Space Grotesk';letter-spacing:0.22em">CERTARE</span></div>
      <div style="font:500 68px/1.02 'Space Grotesk';letter-spacing:-0.03em;max-width:15ch">IA que funciona en producción, con la ingeniería que la respalda.</div>
      <div style="font:400 22px 'JetBrains Mono';color:#a3a7ae"><span style="color:#ff6a3d">●</span>&nbsp; Consultora tecnológica · Agencia de IA · certare.web.app</div>
    </div>` },
  // Sources for `npx @capacitor/assets generate --android` (launcher icons and splash screens).
  { file: 'assets/icon-only.png', width: 1024, height: 1024,
    html: `<div style="width:1024px;height:1024px;background:#0d0f13;display:flex;align-items:center;justify-content:center">${mark(640, 140)}</div>` },
  { file: 'assets/icon-foreground.png', width: 1024, height: 1024, transparent: true,
    html: `<div style="width:1024px;height:1024px;display:flex;align-items:center;justify-content:center">${mark(520, 116)}</div>` },
  { file: 'assets/icon-background.png', width: 1024, height: 1024, html: '<div style="width:1024px;height:1024px;background:#0d0f13"></div>' },
  { file: 'assets/splash.png', width: 2732, height: 2732,
    html: `<div style="width:2732px;height:2732px;background:#0d0f13;display:flex;align-items:center;justify-content:center">${mark(420, 92)}</div>` },
  { file: 'assets/splash-dark.png', width: 2732, height: 2732,
    html: `<div style="width:2732px;height:2732px;background:#0d0f13;display:flex;align-items:center;justify-content:center">${mark(420, 92)}</div>` },
];

const browser = await chromium.launch();
for (const img of images) {
  const page = await browser.newPage({ viewport: { width: img.width, height: img.height }, deviceScaleFactor: 1 });
  await page.setContent(`<!doctype html><style>${fonts}</style>${img.html}`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: img.file, omitBackground: img.width === 32 || !!img.transparent });
  await page.close();
  console.log('wrote', img.file);
}
await browser.close();
