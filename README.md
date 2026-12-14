# Kasa : application web de location immobilière

Front-end de **Kasa**, une plateforme de location de logements entre particuliers, développé avec **React**. L'application affiche une liste de logements, le détail de chaque logement et une page de présentation, en version mobile et desktop.

> Projet réalisé dans le cadre de la formation Développeur Web d'OpenClassrooms.

## Fonctionnalités

- **Accueil** : bannière et galerie des logements sous forme de cartes cliquables
- **Fiche logement** : carrousel de photos, informations, tags, hôte, note sur 5 étoiles, description et équipements
- **À propos** : valeurs de Kasa présentées dans des panneaux dépliables
- **Page 404** : affichée pour toute URL inconnue ou tout identifiant de logement inexistant
- **Responsive** : mise en page adaptée au mobile et au desktop

## Technologies

- [React](https://react.dev/) 19
- [React Router](https://reactrouter.com/) 7 pour la navigation
- [Vite](https://vite.dev/) pour le serveur de développement et le build
- [Sass](https://sass-lang.com/) (SCSS) avec la méthodologie BEM
- ESLint et Prettier pour la qualité et le formatage du code

## Installation

**Prérequis :** [Node.js](https://nodejs.org/) version 20.19 ou plus récente.

```bash
# 1. Cloner le dépôt
git clone https://github.com/Eyliph-dev/Projet-n-5-Application-web-de-location-immobiliere-avec-React.git

# 2. Aller dans le dossier du projet
cd Projet-n-5-Application-web-de-location-immobiliere-avec-React

# 3. Installer les dépendances
npm install

# 4. Lancer le serveur de développement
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
├── data/          # Données des logements (logements.json)
├── pages/         # Pages de l'application (Home, LogementDetail, About, ErrorPage)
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
