// Copies the web build into dist/app for Capacitor. The app opens index.html, so it becomes the client-side
// entry page (index.csr.html) instead of the redirect page the static site uses.
import { cp, rm } from 'node:fs/promises';

await rm('dist/app', { recursive: true, force: true });
await cp('dist/certare/browser', 'dist/app', { recursive: true });
await cp('dist/app/index.csr.html', 'dist/app/index.html');
console.log('dist/app ready for Capacitor');
