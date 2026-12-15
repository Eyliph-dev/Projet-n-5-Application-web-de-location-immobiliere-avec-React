# Kasa : application web de location immobilière

Front-end de **Kasa**, une plateforme de location de logements entre particuliers, développé avec **React**. L'application affiche une liste de logements, le détail de chaque logement et une page de présentation, en version mobile et desktop. Les données des logements sont fournies par une API, à lancer séparément.

> Projet réalisé dans le cadre de la formation Développeur Web d'OpenClassrooms.

## Fonctionnalités

- **Accueil** : bannière et galerie des logements sous forme de cartes cliquables
- **Fiche logement** : carrousel de photos, informations, tags, hôte, note sur 5 étoiles, description et équipements
- **À propos** : valeurs de Kasa présentées dans des panneaux dépliables
- **Page 404** : affichée pour toute URL inconnue, tout identifiant de logement inexistant, ou si l'API ne répond pas sur une fiche logement
- **Chargement et erreurs** : message affiché pendant le chargement des données, et sur l'accueil si l'API ne répond pas
- **Responsive** : mise en page adaptée au mobile et au desktop

## Technologies

- [React](https://react.dev/) 19
- [React Router](https://reactrouter.com/) 7 pour la navigation
- [Vite](https://vite.dev/) pour le serveur de développement et le build
- [Sass](https://sass-lang.com/) (SCSS) avec la méthodologie BEM
- [Docker](https://www.docker.com/) pour lancer l'API
- ESLint et Prettier pour la qualité et le formatage du code

## Installation

**Prérequis :**

- [Node.js](https://nodejs.org/) version 20.19 ou plus récente
- [Docker Desktop](https://www.docker.com/products/docker-desktop/), **démarré** avant de lancer l'API

Le site et l'API sont deux projets distincts : clonez-les dans deux dossiers séparés.

### 1. Lancer l'API

```bash
git clone https://github.com/OpenClassrooms-Student-Center/TesteurLogiciel_appli_location_immobiliere_React.git
cd TesteurLogiciel_appli_location_immobiliere_React
docker compose up -d
```

Pour vérifier qu'elle fonctionne, ouvrez [http://localhost:8080/api/properties](http://localhost:8080/api/properties) : la liste des logements doit s'afficher au format JSON.

Pour l'arrêter : `docker compose down`.

<details>
<summary>Lancer l'API sans Docker</summary>

Depuis le dossier de l'API :

```bash
cd backend
npm install
npm start
```

Laissez ce terminal ouvert tant que vous utilisez le site.

</details>

### 2. Lancer le site

Dans un autre terminal, depuis le dossier de votre choix (hors du dossier de l'API) :

```bash
git clone https://github.com/Eyliph-dev/Projet-n-5-Application-web-de-location-immobiliere-avec-React.git
cd Projet-n-5-Application-web-de-location-immobiliere-avec-React
npm install
npm run dev
```

L'application est ensuite accessible à l'adresse indiquée dans le terminal, par défaut [http://localhost:5173](http://localhost:5173).

## Scripts disponibles

| Commande          | Rôle                                                   |
| ----------------- | ------------------------------------------------------ |
| `npm run dev`     | Lance le serveur de développement                      |
| `npm run build`   | Génère la version de production dans le dossier `dist` |
| `npm run preview` | Prévisualise localement la version de production       |
| `npm run lint`    | Analyse le code avec ESLint                            |
| `npm run format`  | Formate le code du dossier `src` avec Prettier         |

## Structure du projet

```
src/
├── assets/        # Images et icônes (logos, flèches, étoiles, bannières)
├── components/    # Composants réutilisables (Header, Footer, Banner, Card, Collapse, Slideshow)
├── data/          # Contenus fixes du site (aboutValues.js)
├── hooks/         # Hooks personnalisés de chargement des données (useLogements, useLogement)
├── pages/         # Pages de l'application (Home, LogementDetail, About, ErrorPage)
├── services/      # Requêtes vers l'API (api.js)
├── styles/        # Styles globaux et variables Sass
├── App.jsx        # Définition des routes
└── main.jsx       # Point d'entrée de l'application
```

Chaque composant et chaque page a son propre fichier `.scss`, placé à côté de son fichier `.jsx`.

## Routes

| URL                   | Page                |
| --------------------- | ------------------- |
| `/`                   | Accueil             |
| `/fiche-logement/:id` | Fiche d'un logement |
| `/a-propos`           | À propos            |
| toute autre URL       | Page 404            |

## API

| Requête                   | Réponse                                            | Utilisée par   |
| ------------------------- | -------------------------------------------------- | -------------- |
| `GET /api/properties`     | Liste de tous les logements                        | Accueil        |
| `GET /api/properties/:id` | Un logement, ou une erreur 404 si l'id est inconnu | Fiche logement |

L'adresse de l'API (`http://localhost:8080`) est définie dans `src/services/api.js`.
