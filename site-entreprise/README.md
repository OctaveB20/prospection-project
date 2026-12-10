# Site Next On The Web

Site vitrine de l'entreprise (brief du 10/12/2026). Astro statique, sans cookies, polices auto-hébergées, JavaScript limité au calculateur et aux menus. Projet à part du template client (`site-template/`).

## Pages
| Page | Fichier |
|---|---|
| Accueil | `src/pages/index.astro` |
| Tarifs (bascule annuel / mensuel, tableau, calculateur) | `src/pages/tarifs.astro` |
| Pages métier `/artisans`, `/restaurants`, `/boutiques`, `/coiffeurs` | `src/pages/[metier].astro` |
| Exemples (démos types) | `src/pages/exemples.astro` |
| Ma version gratuite (formulaire) + confirmation | `src/pages/contact.astro`, `src/pages/merci.astro` |
| Mentions légales, Confidentialité, CGV | `src/pages/*.astro` |

**Tout le contenu (prix, arguments, statistiques, FAQ, métiers) est dans `src/data/site.ts`.** Les champs non décidés restent entre crochets (`[téléphone]`, `[SIRET]`, `[régime TVA]`…) et s'affichent surlignés en jaune sur le site jusqu'à ce qu'ils soient remplis.

## Lancer en local
```bash
cd site-entreprise
npm install
npm run dev        # http://localhost:4321
npm run build      # sortie dans dist/
```

## Formulaire
Envoi par Web3Forms (offre gratuite) :
1. Créer une clé sur web3forms.com avec l'adresse qui doit recevoir les demandes.
2. La mettre dans `PUBLIC_WEB3FORMS_KEY` (fichier `.env` en local, variable Cloudflare en ligne).

Sans clé, le bouton d'envoi est désactivé et un avertissement s'affiche.

## Mise en ligne sur Cloudflare Pages (2ᵉ projet, à côté des démos)
Workers & Pages → Create → Pages → Import an existing Git repository → `prospection-project`.

| Réglage | Valeur |
|---|---|
| Project name | `nextontheweb` |
| Production branch | `main` |
| Framework preset | Astro |
| Root directory | `site-entreprise` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Variables | `NODE_VERSION` = `22`, `PUBLIC_WEB3FORMS_KEY` = la clé, `SITE_URL` = `https://nextontheweb.fr` |
| Build watch paths | Include : `site-entreprise/*` |

Penser à mettre aussi `site-template/*` dans les *Build watch paths* du projet des démos, pour que les deux projets ne se reconstruisent pas l'un l'autre.

## Noms de domaine
| Adresse | Projet Cloudflare |
|---|---|
| `nextontheweb.fr` et `www.nextontheweb.fr` | ce site (`nextontheweb`) |
| `demo.nextontheweb.fr` | le projet des démos (`prospection-project`) |

Étapes : acheter `nextontheweb.fr` chez un registrar (ex. OVHcloud), ajouter le domaine dans Cloudflare (offre gratuite) et remplacer les serveurs DNS chez le registrar par ceux que donne Cloudflare, puis dans chaque projet Pages : Custom domains → Set up a custom domain. Ensuite, mettre `DEMOS_URL` à `https://demo.nextontheweb.fr` dans `src/data/site.ts`.
