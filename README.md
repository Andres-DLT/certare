# Certare

Sitio web y app de Certare, consultora tecnológica y agencia de IA: **IA que funciona en producción, con la
ingeniería que la respalda.** En español e inglés.

- **Web:** Angular 21 con todas las páginas pre-renderizadas a HTML estático (143 rutas), servidas desde Firebase Hosting.
- **App Android:** el mismo sitio empaquetado con Capacitor 7.
- **Contacto:** formulario en tres pasos que guarda la solicitud en Firestore (`discovery-requests`).

## Desarrollo

Requiere Node 22.

```bash
npm ci
npm start          # servidor de desarrollo en http://localhost:4200
npm run test:ci    # tests unitarios (Vitest)
npm run build      # build de producción + sitemap.xml + 404.html
npm run serve:dist # sirve el build como lo hace Firebase Hosting, en http://localhost:4300
npm run e2e        # pruebas end-to-end y de accesibilidad (Playwright + axe) sobre el build
```

## App Android

```bash
npm run android:sync   # build + copia a android/
npx cap open android   # abre el proyecto en Android Studio
```

El workflow **Quality** compila el APK de depuración en cada push y lo deja como artefacto (`certare-debug-apk`).
Los íconos y la pantalla de inicio salen de `assets/` (`node scripts/make-images.mjs` y luego
`npx @capacitor/assets generate --android`).

## Publicar en Firebase Hosting

El workflow **Deploy** necesita el secreto `FIREBASE_SERVICE_ACCOUNT_SMARTFOODIE_DDA27` en el repo.

- Cada pull request recibe una URL de vista previa que caduca en 7 días.
- Producción (`certare.web.app`) solo se publica a mano: *Actions → Deploy → Run workflow → live*.

`firebase.json` redirige las direcciones del sitio anterior (`/products/list`, `/agency/schedule`…) a las nuevas.

## Dónde está cada cosa

| Qué | Dónde |
| --- | --- |
| Servicios (60), en ES/EN | `src/app/content/services.ts` |
| Artículos (3) | `src/app/content/insights.ts` |
| Prácticas (IA, web, móvil, pruebas, capacitación) | `src/app/content/practices.ts` |
| Textos de la interfaz y de cada página | `src/app/content/copy.ts` |
| Aviso de privacidad | `src/app/content/privacy.ts` |
| Datos legales, email de contacto y config de Firebase | `src/app/config.ts` |
| Rutas de cada idioma (`/es/servicios`, `/en/services`…) | `src/app/i18n/paths.ts` |
| Páginas | `src/app/pages/` |
| Estilos (diseño "Señal") | `src/styles.css` |

Los tests de `src/app/content/content.spec.ts` comprueban que todo el texto exista en los dos idiomas.

## Antes del lanzamiento público

- Completar `SITE.legal` (razón social, domicilio y email) en `src/app/config.ts`. Mientras falten, el aviso de
  privacidad muestra los huecos y no se indexa.
- Opcional: `SITE.contactEmail` para mostrar un email de contacto directo.

## Firestore

Este repo **no** despliega reglas de Firestore: las reglas del proyecto `smartfoodie-dda27` protegen también otras
colecciones. El formulario escribe exactamente los campos que aceptan las reglas actuales de `discovery-requests`
(`name`, `email`, `message`, `status: 'new'`, `createdAt`), y `src/app/contact/discovery.spec.ts` lo comprueba.
