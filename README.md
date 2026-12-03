# Les petits trésors – site vitrine

Site statique (HTML, CSS, JS), sans étape de build.

## Mise en ligne sur Netlify

**Option 1 – depuis GitHub (recommandé)**
1. Pousser ce dépôt sur GitHub.
2. Sur Netlify : *Add new site → Import an existing project* → choisir le dépôt.
3. Laisser les réglages par défaut : `netlify.toml` indique déjà qu'il n'y a pas de commande de build.
4. *Deploy*. Chaque `git push` met le site à jour automatiquement.

**Option 2 – glisser-déposer**
Aller sur https://app.netlify.com/drop et déposer ce dossier. (Avec cette option, Decap ne peut pas fonctionner : il a besoin de GitHub.)

## Structure
- `index.html` : la page
- `mentions-legales.html`, `404.html` : pages annexes
- `admin/` : interface Decap CMS
- `assets/data/content.json` : le contenu modifiable
- `assets/` : CSS, JS, polices, images
- `netlify.toml` : configuration Netlify

## Modifier le contenu avec Decap CMS

Les textes, photos, marques et horaires sont rangés dans `assets/data/content.json`.
Le script `assets/js/contenu.js` les affiche sur la page. Le HTML garde une version de secours
si le fichier ne se charge pas.

L'interface d'administration est sur **/admin** (par exemple `https://votre-site.netlify.app/admin/`).
Chaque enregistrement crée un commit sur GitHub, et Netlify remet le site à jour tout seul.

### Mise en place (une seule fois)
1. Sur GitHub : *Settings → Developer settings → OAuth Apps → New OAuth App*.
   - Homepage URL : l'adresse du site Netlify
   - Authorization callback URL : `https://api.netlify.com/auth/done`
2. Copier le *Client ID* et générer un *Client secret*.
3. Sur Netlify : *Site configuration → Access & security → OAuth → Install provider → GitHub*, coller les deux valeurs.
4. La personne qui modifie le site doit avoir accès en écriture au dépôt GitHub `King-Arkeyan/Les-petits-tresors`.

### Tester en local
Dans ce dossier : `npx decap-server`, puis dans un autre terminal `npx serve .` et ouvrir `/admin/`.
