# Yérima Na'ari — site web

Next.js 16 + Tailwind 4 + Firebase (Auth, Firestore) + SasPay. Projet porté par **M. AMS** (l'écrire ainsi).
But : sensibiliser le Grand Nord Cameroun (éveil des consciences, éducation financière, Fulfulde de Garoua) et envoyer les visiteurs vers le **groupe WhatsApp**, puis vers les **e-books** et **formations** à venir.

## Charte graphique (PDF « Charte graphique Yérima Na'ari »)
- Le nom s'écrit **Yérima Na'ari** (accent + apostrophe), dossier `yerima-naari`.
- Couleurs (tokens dans `app/globals.css`) : orange sahélien `#B35C17` (dégradé depuis `#DD7D0C`), turquoise `#258899` (dégradé vers `#105D73`), orange clair `#F6E6CF`, texte `#14233A`.
  Le PDF annonce `#caa144` pour l'orange, mais son RVB (179, 92, 23) et le logo donnent `#B35C17` : c'est celui qu'on garde.
- Polices : Futura (titres) → **Jost**, son équivalent gratuit ; **Montserrat** pour le texte.
- Logos dans `public/brand/`, extraits du PDF (fonds transparents). Ne jamais déformer, aplatir, incliner ni changer les proportions du logo (charte p. 19).

## Design (« l'éveil »)
- Une section = un fichier dans `components/` (hero, ribbons, manifesto, pillars, courage, about, ebooks, trainings, community, faq, footer, sticky-cta).
- Photos et crédits : `lib/photos.ts` + `public/photos/` (licences Pexels, Unsplash, CC0, CC BY-SA ; crédits affichés dans le pied de page). Ne jamais présenter ces personnes comme des membres. Toujours `next/image`.
- Motifs tissés en SVG/CSS dans `components/art.tsx` (visiteurs sur données mobiles : rester léger).
- Boutons : composants `Cta` / `GroupButton` (`components/ui.tsx`), styles `.cta` dans `app/globals.css`.
- Animations en CSS (`app/globals.css`), coupées par « réduire les animations ».
- Vérifier chaque changement à 320, 390, 768, 1024 et 1440 px de large, sans défilement horizontal.

## Règles
- Liens WhatsApp / TikTok : toujours via `lib/contact.ts`, jamais en dur.
- Textes modifiables (menu, changements d'état d'esprit, 5 piliers, e-books, formations, FAQ) : `lib/content.ts`.
- Offres (`lib/offer.ts`) : livre 1 / 2 / 3 versions (fr, ff, en) = 3 000 / 5 000 / 7 000 FCFA ; accès au groupe seul = 1 000 FCFA, offert avec le livre.
- Le lien du groupe WhatsApp ne doit **jamais** être dans le dépôt ni dans une page : il est dans Firestore `settings/group`, modifiable dans /admin, donné par `/api/payments/verify` après paiement.
- Le code QR de la section « La communauté » ouvre `/groupe` (`python3 scripts/qr.py`).
- N'inventer aucun chiffre ni titre. Les stats TikTok se mettent à jour à la main, avec la date.
- On vouvoie le visiteur.
- Next 16 : lire `node_modules/next/dist/docs/` avant d'écrire du code Next (`proxy.ts`, params `await`).
- Ne jamais commiter `.env*`. Un push sur `main` = mise en production (dès que Vercel est branché).

## Backend
- Projet Firebase `yerima-a5279` (forfait Spark), Firestore en `europe-west1`, connexion Google seule, domaine `yerima-naari.vercel.app` autorisé. Fonctions Vercel en `cdg1` (`vercel.json`).
- Pages : `/` (accueil), `/inscription` (formulaire), `/confidentialite`, `/admin` (inscrits + visites).
- Formulaire en 4 étapes, adapté du formulaire d'adhésion d'exemple fourni : champs dans `lib/registration.ts`. La page, la validation, l'admin et l'export CSV suivent cette liste.
- Le livre (ventes ouvertes, `SALES_OPEN`) : PDF français et anglais dans la collection `ebooks` (jamais dans ce dépôt public), chargés avec `scripts/upload-ebook.mjs`, servis par `/api/ebook` aux seules inscriptions `paid`. Sources locales dans `private/ebook/` (ignoré par git). La version fulfulde attend sa relecture.
- La clé SasPay est celle de X-Gen (même compte) : son webhook pointe vers X-Gen. Un paiement est confirmé au retour de l'acheteur, au téléchargement, ou à l'ouverture de l'admin (`reconcilePending`).
- Ne jamais créer de vraie session SasPay en test : pas de `SASPAY_API_KEY` dans `.env.local`.
- Fulfulde : textes dans `lib/fulfulde.ts`, recopiés des deux éditions du livre (ne pas en inventer). La page `/ff` est liée (menu, accueil) avec la mention « en cours de relecture », mais non indexée tant qu'un locuteur ne l'a pas relue. Tout texte fulfulde porte `lang="ff"` (Montserrat : Jost dessine mal ɗ et ɓ).
- Yérima Na'ari, c'est M. AMS : son portrait est `PORTRAIT` (`lib/photos.ts`, hors des photos d'illustration), rond via `components/avatar.tsx`. Ne pas retoucher son visage.
- Solde et retraits : solde = inscriptions `paid` − retraits `paid` (rien de stocké). Seul le porteur du projet demande (minimum 3 000), seul le gestionnaire du site valide après avoir envoyé l'argent à la main (`lib/wallet.ts`, `app/api/admin/retraits`). Une seule demande en attente à la fois. E-mail au gestionnaire seulement si `RESEND_API_KEY` est défini.
- Offre : `lib/offer.ts` (3 000 FCFA jusqu'au 31 janvier 2027 à minuit, puis 5 000 ; `SALES_OPEN` ; texte Fulfulde de l'accompagnement, masqué tant qu'il est vide).
- Routes : `/api/inscription`, `/api/payments/verify`, `/api/webhooks/saspay`, `/api/track`, `/api/admin/{inscrits,visites}`. Code serveur dans `lib/server/`.
- Admin : connexion Google, deux comptes seulement (`lib/server/admin-auth.ts`), vérifiés par chaque route.
- Firestore : `registrations/{yeri_…}`, `analyticsDaily/{jour}`, `analyticsEvents`. Aucun accès client (`firestore.rules`). **firebase-admin reste en v13** (la v14 casse sur Vercel).
- Paiement : montant recalculé côté serveur, statut toujours relu chez SasPay. Jamais de vraie session de paiement dans les tests.
- Application installable : `app/manifest.ts`, `public/sw.js` (sans cache), `components/install-app.tsx`.
- Variables d'environnement : `.env.example`. Clé de service : `node scripts/env-from-key.mjs <clé.json>`.

## Prochaine étape : ouvrir les ventes
Quand le document de l'e-book est reçu : titre dans `lib/content.ts`, décider de la remise du fichier, poser `SASPAY_API_KEY` sur Vercel, puis passer `SALES_OPEN` à `true`.

## Commandes
`npm run dev` (port 3100, `.claude/launch.json`) · `npm run build` · `npm run lint`
