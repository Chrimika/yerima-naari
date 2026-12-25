# Yérima Na'ari — site web

Next.js 16 + Tailwind 4, sans base de données pour l'instant. Projet porté par **AMS Solutions**.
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
- Lien du groupe changé ? Relancer `python3 scripts/qr.py` (code QR de la section « La communauté »).
- N'inventer aucun chiffre ni titre. Les stats TikTok se mettent à jour à la main, avec la date.
- On vouvoie le visiteur.
- Next 16 : lire `node_modules/next/dist/docs/` avant d'écrire du code Next (`proxy.ts`, params `await`).
- Ne jamais commiter `.env*`. Un push sur `main` = mise en production (dès que Vercel est branché).

## Prochaine étape : vendre les e-books
1. Dans `lib/content.ts`, passer l'e-book en `status: "disponible"` avec `priceFcfa` : le bouton devient « Commander l'e-book » (message WhatsApp), ce qui permet de vendre avant le paiement en ligne.
2. Paiement SasPay comme X-Gen (`~/Desktop/x-gen/lib/saspay.ts`, `vault/Paiements.md`) : identité via le token Firebase, jamais le montant ou l'email du body, jamais de vraie session de paiement dans les tests.

## Commandes
`npm run dev` (port 3100, `.claude/launch.json`) · `npm run build` · `npm run lint`
