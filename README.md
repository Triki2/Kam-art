# KAM ART CLOTHING — Site B2B textile

Site vitrine B2B (Angular 22, composants standalone, signals, SCSS) qui présente **KAM ART CLOTHING**,
société de service en prêt-à-porter en Tunisie (pas de production) : bureau d’étude (patronage,
gradation, placement et impression des tracés aux formats HPGL, PLT et PLX), intermédiaire entre les
marques et les ateliers façonniers selon le budget et la gamme, logistique / transport / douane,
planification, et contrôle qualité à la demande du client. KAM ART ne reçoit pas les matières
premières : imports et commandes vont directement aux ateliers.

**4 langues** : français, anglais, arabe (de droite à gauche) et italien, avec un sélecteur dans l’en-tête.

Ce n’est **pas** une boutique : pas de panier, pas de paiement, pas de catalogue produits.
L’objectif est de générer des demandes de devis et des contacts WhatsApp.

## Lancer le projet

```bash
npm install
npm start            # http://localhost:4200
npm run build        # production → dist/kam-art-clothing/browser
```

> Si la compilation SCSS échoue sous Windows (« Failed to canonicalize path … sass.snapshot »),
> lancez avec la variable `NG_BUILD_SASS_EMBEDDED=0`.

## Pages

Chaque URL commence par la langue : `/fr/…`, `/en/…`, `/ar/…`, `/it/…`.
Une adresse sans langue (ex. `/contact`) redirige vers la langue du visiteur (choix mémorisé,
sinon langue du navigateur, sinon français).

| Page | URL |
|---|---|
| Accueil | `/fr` |
| Sous-traitance & orientation usine | `/fr/subcontracting` (l’ancienne `/garment-manufacturing` redirige) |
| (ancienne page Impression textile) | `/fr/textile-printing` redirige vers `/fr/expertise` |
| Expertise (9 services, ancres `#patronage`, `#controle-qualite`…) | `/fr/expertise` |
| Méthode de collaboration | `/fr/process` |
| Galerie (filtre `?category=pattern`…) | `/fr/gallery` |
| Contact / devis (`?service=sub`, `?service=placement`… présélectionne le service) | `/fr/contact` |

## Les textes : `src/app/i18n/`

| Fichier | Langue |
|---|---|
| `fr.ts` | Français |
| `en.ts` | Anglais (modèle : définit la liste des clés) |
| `ar.ts` | Arabe |
| `it.ts` | Italien |

Tous les fichiers ont **exactement les mêmes clés** : on modifie le texte entre guillemets, jamais la clé.
Si une clé manque dans une langue, la compilation (`npm run build`) le signale.
Les messages WhatsApp pré-remplis sont dans la clé `wa` de chaque langue.

## Réglages (hors textes) : `src/app/config/site.config.ts`

| Quoi | Clé |
|---|---|
| Nom, logo (`/images/logo.png`), domaine | `brand` |
| Couleurs de la marque (violet du logo) | `theme` |
| Téléphone, e-mail, adresse, horaires (vide = masqué) | `contact` |
| **Numéro WhatsApp** (format `216XXXXXXXX`, vide = tous les boutons masqués) | `whatsappNumber` |
| Facebook / Instagram / LinkedIn (vide = masqué) | `social` |
| Photos des pages | `home`, `sub`, `processImages` |
| Sous-traitance : périmètre (vide = masqué) | `sub.scope` |
| Ordre des 9 services d’expertise (terme français, icône, photo) | `expertise` |
| Galerie (photos + catégories) | `gallery`, `galleryCategories` |
| Ordre des services du formulaire de devis | `quoteServices` |
| Envoi direct du formulaire (optionnel) | `formEndpoint` |

### Informations à confirmer avant la mise en ligne

Le site n’invente rien : les champs ci-dessous sont **vides** et donc **masqués** tant qu’ils ne sont pas remplis.

  Une section « Techniques » apparaît automatiquement dès qu’ils sont remplis.
- `sub.scope` — types de vêtements, quantités minimales, délais.
- Les traductions arabe et italienne gagneraient à être relues par un locuteur natif.
- `contact.openingHours`, `social.instagram`, `social.linkedin`.
- Le téléphone, l’e-mail, l’adresse et le numéro WhatsApp proviennent de la page Facebook
  publique de l’entreprise : **à reconfirmer**.
- `brand.siteUrl` — le vrai nom de domaine.

### Remplacer les photos

Les photos sont des images libres de droits (Unsplash) servies en placeholder, toutes déclarées dans
l’objet `IMAGES` en haut de `site.config.ts`.

1. Copiez vos photos dans `public/images/` (ex. `public/images/atelier.jpg`).
2. Remplacez la valeur correspondante : `operatorSewing: '/images/atelier.jpg'`.

Toutes les pages qui utilisent cette photo sont mises à jour.

### Formulaire de devis

- **Par défaut (sans backend)** : le formulaire valide les champs puis ouvre WhatsApp (ou l’application
  e-mail) avec la demande pré-remplie — nom, société, service, quantité, description. Le visiteur envoie
  lui-même le message ; le site n’affiche jamais un faux « message envoyé ».
- **Avec envoi direct** : renseignez `formEndpoint` avec une URL qui accepte un POST JSON
  (ex. Formspree `https://formspree.io/f/xxxxxxx`). Un bouton « Send my request » apparaît, et le message
  de succès ne s’affiche que si le serveur confirme la réception.

## Architecture

```
src/app/
  config/site.config.ts      réglages (photos, contact, couleurs, ordre des services)
  i18n/                      textes en 4 langues + service de langue (I18n)
  core/                      services : SEO (title/meta/canonical/hreflang), WhatsApp (liens wa.me / mailto)
  layout/                    header (menu mobile), footer, logo
  shared/                    composants réutilisables : page-hero, cta-band, wa-button, photo, icon, reveal
  pages/                     home, manufacturing (sous-traitance), expertise, process, gallery, contact, not-found
```

L’ancienne version « boutique » (panier, catalogue produits) a été déplacée, intacte, dans
`../_retail-shop-backup/`.

## Référencement (SEO)

- Les 24 pages (6 pages × 4 langues) sont **pré-générées en HTML** au build (`outputMode: "static"`,
  routes dans `src/app/app.routes.server.ts`) : Google, Bing et les robots d’IA lisent le texte sans JavaScript.
- `public/sitemap.xml` liste ces pages avec leurs versions hreflang ; à soumettre dans Google Search Console
  et Bing Webmaster Tools. Si une page est ajoutée, l’ajouter dans `app.routes.server.ts` **et** dans le sitemap.
- `public/_redirects` : `/` redirige vers la langue du visiteur ; les autres URL inconnues passent par
  `index.csr.html` (redirections et page 404 gérées par Angular).
- Le dossier à déposer sur Netlify reste `dist/kam-art-clothing/browser`.
