# Site Institut ZIDNII — zidnii.com

Site vitrine (React + Vite + Tailwind), traduit en français, arabe, anglais, russe, espagnol, allemand et ouzbek.

- Hébergement : GitHub Pages (gratuit), déployé automatiquement à chaque modification de la branche `main`.
- Formulaires (inscription, contact, newsletter) : envoyés par email à institutzidnii@gmail.com via FormSubmit (gratuit).
- Textes : `apps/web/src/lib/translations.js` (et `translations_ar.js` pour l'arabe), pages légales dans `apps/web/src/lib/legalContent.js`.

## Travailler en local

```sh
bun install
npm run dev     # http://localhost:3000
npm run build   # résultat dans dist/site
```
