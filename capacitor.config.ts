import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.certare.app',
  appName: 'Certare',
  // Built by `npm run build:app`: the prerendered site with the client-side app as its entry page.
  webDir: 'dist/app',
  backgroundColor: '#0d0f13',
};

export default config;
