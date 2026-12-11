# Portfolio — SAÉ 105 · Dévers × Artisanal chaleureux

Site en ligne : https://pecquet.fr
## Me positionner sur les apprentissages critiques

| Apprentissage critique | Mon niveau | Ma preuve |
|---|---|---|
| AC14.01 · Exploiter de manière autonome un environnement de développement efficace et productif | Fait avec aide | VS Code + Live Server (`.vscode/settings.json`, port 5501), Git et GitHub : 13 commits du 08/12 au 11/12, par ex. `1e88fac` « Pose les variables de la charte et les bases du CSS ». Ticket #2 dans `6da8df7`, ticket #3 dans `627525a`. |
| AC14.02 · Produire des pages Web statiques et fluides utilisant un balisage sémantique efficace | Fait avec aide | `index.html` l. 15 à 44 : `header`, `nav` en `popover` avec `aria-current="page"`, `main`. `contact.html` l. 85-86 : `fieldset` + `legend`. Mise en page fluide en flex sans media query de largeur : `css/style.css` l. 317 (`flex-wrap: wrap`). |
| AC14.03 · Générer des pages Web ou vues à partir de données structurées incluant des interactions simples | Fait avec aide | Filtre des cours : `cours.html` l. 87 (`data-public`, `data-niveau`) lu par `js/script.js` l. 3 à 12 (`submit`, `matches`). Lightbox du ticket #3 : `src/js/lightbox.js` l. 16 à 25 (précédente, suivante, fermer). |
| AC14.04 · Mettre en ligne une application Web en utilisant une solution d’hébergement standard | Fait seul | Site publié sur Netlify : URL dans `README.md` l. 15, commit `20c0f55` « mise en ligne du site ». |

## Ma trace

**Quoi, quand, où.** Vendredi 11 décembre au matin, ticket #3 « Voir les photos des cours en grand », sur les fiches Petits grimpeurs et Technique et lecture de bloc. Après avoir collé le code, un clic sur une photo m’envoyait sur une page « Cannot GET /medias/fiche-1-galerie-1.avif ».

**Pourquoi, comment, ce que je ferais autrement.** J’ai choisi de faire de chaque photo un lien vers l’image en grand, puis de l’ouvrir dans un `dialog` en JavaScript (lightbox du TP 5 de R112) : sans JavaScript, la photo s’ouvre quand même, et au clavier on peut l’atteindre avec Tab. L’erreur venait de deux choses : mon fichier `lightbox.js` était dans `js/` alors que la page le cherchait dans `src/js/`, donc le script ne se chargeait pas et le clic suivait juste le lien ; et le lien pointait vers un dossier `medias` qui n’existait pas dans mon projet. J’ai déplacé le fichier et pointé les liens vers `assets/img/`. La prochaine fois, je regarderais d’abord la console et l’onglet Réseau des outils de développement pour voir quel fichier ne se charge pas, avant de toucher au code. J’ai été aidé par une IA pour écrire ce code, je l’ai noté dans `NOTES.md`.

**Composante essentielle illustrée.** À reprendre mot pour mot dans la grille : celle sur le respect des standards du web et de l’accessibilité (le site marche sans JavaScript et au clavier).
