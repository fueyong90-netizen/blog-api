# blog-api
# API Blog – INF222 EC1 TAF1

API backend REST pour gérer des articles de blog.

## Technologies
- Node.js + Express
- Stockage JSON (fichier local)

## Installation
```bash
npm install
node server.js
```

## Endpoints

| Méthode | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/articles | Lister tous les articles |
| GET | /api/articles/:id | Récupérer un article |
| POST | /api/articles | Créer un article |
| PUT | /api/articles/:id | Modifier un article |
| DELETE | /api/articles/:id | Supprimer un article |
| GET | /api/articles/search?query=texte | Rechercher des articles |

## Filtres disponibles (GET /api/articles)
```
GET /api/articles?categorie=Tech
GET /api/articles?auteur=Alice
GET /api/articles?date=2026-03-18
```

## Exemple – Créer un article (POST)
```json
{
  "titre": "Introduction à Node.js",
  "contenu": "Node.js est un environnement d'exécution JavaScript...",
  "auteur": "Alice",
  "categorie": "Technologie",
  "tags": ["nodejs", "backend", "javascript"]
}
```

## Codes HTTP utilisés
- 200 : Succès
- 201 : Création réussie
- 400 : Requête invalide
- 404 : Article non trouvé
- 500 : Erreur serveur
