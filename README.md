# MON CAP — Site web officiel (moncap.ma)

Site vitrine statique, sans base de données ni serveur : il peut être hébergé partout (hébergement mutualisé, Netlify, Vercel, GitHub Pages, Cloudflare Pages…).

## Contenu du dossier

| Fichier | Rôle |
|---|---|
| `index.html` | Structure de la page et textes français (langue par défaut) |
| `style.css` | Design : couleurs, typographie, mises en page, responsive, animations |
| `script.js` | Fonctionnalités : langues, formulaire → WhatsApp, questionnaire, comparateur, FAQ, menu |
| `translations.js` | Arabe, darija, anglais + contenus dynamiques en 4 langues (dossiers, services, FAQ, message WhatsApp, pages légales) |
| `config.js` | **Le seul fichier à modifier au quotidien** : WhatsApp, e-mail, Instagram, tarifs, informations légales |
| `assets/` | Logo, favicon, icônes |
| `images/` | Image de partage pour les réseaux sociaux (`og-image.jpg`) |
| `sitemap.xml`, `robots.txt`, `site.webmanifest`, `favicon.ico` | Référencement et icônes |

## Modifier les informations (config.js)

Ouvrez `config.js` avec un éditeur de texte (Bloc-notes, VS Code…) :

- **WhatsApp** : `whatsappNumber: "212723701697"` (format international, sans `+`, sans le `0` initial). `whatsappDisplay` est le numéro affiché.
- **E-mail / Instagram** : `email`, `instagramHandle`, `instagramUrl`.
- **Tarifs** : laissez `null` pour afficher « Sur devis ». Indiquez un nombre (ex. `cv_classic: 250`) pour afficher « À partir de 250 MAD ».
- **Informations légales** (section `legal`) : raison sociale, adresse, ICE, RC, IF, hébergeur, moyens de paiement, conditions de révision. Tant qu'un champ est vide, les pages légales affichent « À compléter avant publication ». **Complétez-les avant la mise en ligne.**

## Modifier les textes

- **Français** : directement dans `index.html` (textes visibles) et dans `translations.js` → bloc `fr` (dossiers, services, FAQ, formulaire, message WhatsApp, pages légales).
- **Arabe / darija / anglais** : `translations.js`, blocs `ar`, `dar`, `en`. Chaque texte porte la même clé dans les quatre langues (ex. `"hero.title"`).
- Le texte « Nature et limites de nos prestations » est repris mot pour mot dans `index.html` (clés `lim.*`).

## CAPI, la mascotte guide

CAPI apparaît dans la boussole de l'accueil, dans la section « Un besoin spécifique ? », dans la fenêtre des documents et en bas de l'écran comme guide : son message change selon la section consultée. Ses textes se trouvent dans `translations.js` (bloc `capi` de chaque langue).

## Images Avant / Après

Les deux CV de démonstration sont `images/cv-avant.jpg` et `images/cv-apres.jpg`. Remplacez-les par d'autres images de même format (portrait 3:4) en gardant ces noms.

## Fonctionnement du formulaire

1. Tous les boutons « Préparer mon dossier », « Commander ce service »… mènent au formulaire et le **préremplissent** (service + pays).
2. Le formulaire s'adapte : champs PFE pour une présentation de soutenance, champs spécifiques pour l'Allemagne.
3. À la validation, un **message WhatsApp structuré** est composé dans la langue du site et WhatsApp s'ouvre avec le message prérempli. Le client le vérifie et l'envoie lui-même. Un bouton « Ouvrir WhatsApp » et un bouton « Copier » restent disponibles.
4. **Aucune donnée n'est enregistrée** sur un serveur. Seule la langue choisie est mémorisée dans le navigateur.

Astuce : `https://moncap.ma/?lang=ar` (ou `dar`, `en`) ouvre directement le site dans une langue.

## Publier le site sur moncap.ma

### 1. Le nom de domaine
Les noms de domaine en `.ma` sont enregistrés auprès d'un **bureau d'enregistrement agréé par l'ANRT**. Réservez `moncap.ma` chez l'un d'eux si ce n'est pas déjà fait.

### 2. L'hébergement — deux options simples

**Option A — Hébergement mutualisé (cPanel, Plesk…)**
1. Connectez-vous à l'espace client de l'hébergeur, ouvrez le **Gestionnaire de fichiers** (ou un client FTP comme FileZilla).
2. Ouvrez le dossier `public_html` (ou `www`).
3. Envoyez **le contenu** du dossier du site (pas le dossier lui-même) : `index.html` doit se trouver directement dans `public_html`.
4. Activez le certificat **SSL gratuit (Let's Encrypt)** dans l'espace d'administration pour avoir `https://`.

**Option B — Netlify (gratuit pour un site vitrine)**
1. Créez un compte sur netlify.com.
2. « Add new site » → « Deploy manually » → glissez-déposez le dossier du site.
3. « Domain settings » → « Add a domain » → `moncap.ma`.
4. Chez votre bureau d'enregistrement, modifiez les DNS comme Netlify l'indique (enregistrement A vers l'IP fournie et CNAME `www` vers l'adresse Netlify). Le HTTPS est activé automatiquement.

La propagation DNS peut prendre de quelques minutes à 48 h.

### 3. Après la mise en ligne
- Vérifiez : `https://moncap.ma`, le changement de langue, l'envoi d'un message test WhatsApp.
- **Google Search Console** : ajoutez le domaine, puis soumettez `https://moncap.ma/sitemap.xml`.
- Testez l'aperçu de partage (WhatsApp, Instagram, Facebook) : l'image `images/og-image.jpg` s'affiche.

## Avant publication — checklist

- [ ] Informations légales complétées dans `config.js`
- [ ] Tarifs renseignés (ou laissés « Sur devis »)
- [ ] Moyens de paiement et conditions de révision précisés
- [ ] Message WhatsApp test reçu sur le +212 7 23 70 16 97
- [ ] HTTPS actif

## Accessibilité et performance

- Navigation clavier, libellés ARIA, contrastes AA, respect de « réduire les animations ».
- Aucune bibliothèque externe : seules les polices Google Fonts (Manrope, IBM Plex Sans Arabic) sont chargées.
- Les visuels (documents, drapeaux, icônes) sont dessinés en CSS/SVG : très légers et nets sur tous les écrans.
