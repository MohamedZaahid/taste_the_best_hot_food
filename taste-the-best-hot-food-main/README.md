# Taste the Best Hot Foods — Site statique

Prototype statique HTML/CSS/JS (sans framework) pour un food truck — français / anglais.

Dossier principal:
- `index.html`, `indian.html`, `aperitifs.html`, `chef.html`, `contact.html`
- `css/styles.css` — styles mobile-first
- `js/main.js` — rendu du menu, gestion i18n et modale
- `data/menu-data.js` — données des plats (à remplir / images)
- `lang/` — fichiers de traduction (exemple)
- `assets/images/` — ajouter images ici (pas encore incluses)

Notes:
- Le site a été remplacé par une version one‑page (SPA) en Vue 3 + Tailwind via CDN (pas besoin de Node pour l'instant ; ouvrez `index.html` dans un serveur local pour de meilleures pratiques).
- Ajoutez les images dans `assets/images/` et renseignez `image` dans `data/menu-data.js` si vous souhaitez gérer les images séparément.
- Modale accessible: fermeture ESC et clic fond. Les traductions sont gérées localement (simple objet JS) et peuvent être étendues via `js/main.js`.

Pour modifications: dites-moi quelles sections ou styles vous souhaitez ajuster et je les fais évoluer.