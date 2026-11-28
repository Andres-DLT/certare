/**
 * Site settings. Empty values are hidden on the site, except in the privacy notice, which shows them as
 * bracketed gaps until they are filled in — fill `legal` before the public launch.
 */
export const SITE = {
  url: 'https://certare.web.app',
  /** Public contact email. When empty, the "prefer to write?" line is hidden. */
  contactEmail: '',
  legal: {
    entityName: '',
    address: '',
    email: '',
    lastUpdated: '2026-11-28',
  },
} as const;

/**
 * Firebase web configuration of the `smartfoodie-dda27` project. These values identify the project to the
 * browser and are public by design; access is controlled by the Firestore rules deployed to that project.
 */
export const FIREBASE_WEB_CONFIG = {
  apiKey: "AIzaSyAPuh9YGxn4KA7HPy2yoRuomPuOtDXIfY8",
  authDomain: "smartfoodie-dda27.firebaseapp.com",
  projectId: "smartfoodie-dda27",
  storageBucket: "smartfoodie-dda27.firebasestorage.app",
  messagingSenderId: "626578601404",
  appId: "1:626578601404:web:1de784bee9aac0581e27b9",
} as const;
