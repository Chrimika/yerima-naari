# Yérima Na'ari — site web

Next.js 16 + Tailwind 4, sans base de données pour l'instant. Projet porté par **AMS Solutions**.
But : sensibiliser le Grand Nord Cameroun (éveil des consciences, éducation financière, Fulfulde de Garoua) et envoyer les visiteurs vers le **groupe WhatsApp**, puis vers les **e-books** et **formations** à venir.

## Charte graphique (PDF « Charte graphique Yérima Na'ari »)
- Le nom s'écrit **Yérima Na'ari** (accent + apostrophe), dossier `yerima-naari`.
- Couleurs (tokens dans `app/globals.css`) : orange sahélien `#B35C17` (dégradé depuis `#DD7D0C`), turquoise `#258899` (dégradé vers `#105D73`), orange clair `#F6E6CF`, texte `#14233A`.
  Le PDF annonce `#caa144` pour l'orange, mais son RVB (179, 92, 23) et le logo donnent `#B35C17` : c'est celui qu'on garde.
- Polices : Futura (titres) → **Jost**, son équivalent gratuit ; **Montserrat** pour le texte.
- Logos dans `public/brand/`, extraits du PDF (fonds transparents). Ne jamais déformer, aplatir, incliner ni changer les proportions du logo (charte p. 19).

## Règles
- Liens WhatsApp / TikTok : toujours via `lib/contact.ts`, jamais en dur.
- Textes modifiables (5 piliers, e-books, formations, FAQ) : `lib/content.ts`.
- N'inventer aucun chiffre ni titre. Les stats TikTok se mettent à jour à la main, avec la date.
- On vouvoie le visiteur.
- Next 16 : lire `node_modules/next/dist/docs/` avant d'écrire du code Next (`proxy.ts`, params `await`).
- Ne jamais commiter `.env*`. Un push sur `main` = mise en production (dès que Vercel est branché).

## Prochaine étape : vendre les e-books
1. Dans `lib/content.ts`, passer l'e-book en `status: "disponible"` avec `priceFcfa` : le bouton devient « Commander l'e-book » (message WhatsApp), ce qui permet de vendre avant le paiement en ligne.
2. Paiement SasPay comme X-Gen (`~/Desktop/x-gen/lib/saspay.ts`, `vault/Paiements.md`) : identité via le token Firebase, jamais le montant ou l'email du body, jamais de vraie session de paiement dans les tests.

## Commandes
`npm run dev` (port 3100, `.claude/launch.json`) · `npm run build` · `npm run lint`
