const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/articles.json');

// Lire tous les articles depuis le fichier JSON
function readArticles() {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify({ articles: [], nextId: 1 }));
  }
  const data = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(data);
}

// Sauvegarder les articles dans le fichier JSON
function writeArticles(data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

// Récupérer tous les articles (avec filtres optionnels)
function getAll(filters = {}) {
  const data = readArticles();
  let articles = data.articles;

  if (filters.categorie) {
    articles = articles.filter(
      (a) => a.categorie.toLowerCase() === filters.categorie.toLowerCase()
    );
  }

  if (filters.auteur) {
    articles = articles.filter(
      (a) => a.auteur.toLowerCase() === filters.auteur.toLowerCase()
    );
  }

  if (filters.date) {
    articles = articles.filter((a) => a.date === filters.date);
  }

  return articles;
}

// Récupérer un article par ID
function getById(id) {
  const data = readArticles();
  return data.articles.find((a) => a.id === parseInt(id)) || null;
}

// Créer un article
function create(articleData) {
  const data = readArticles();
  const newArticle = {
    id: data.nextId,
    titre: articleData.titre,
    contenu: articleData.contenu,
    auteur: articleData.auteur,
    date: articleData.date || new Date().toISOString().split('T')[0],
    categorie: articleData.categorie || 'Général',
    tags: articleData.tags || [],
  };
  data.articles.push(newArticle);
  data.nextId += 1;
  writeArticles(data);
  return newArticle;
}

// Modifier un article
function update(id, updates) {
  const data = readArticles();
  const index = data.articles.findIndex((a) => a.id === parseInt(id));
  if (index === -1) return null;

  const allowed = ['titre', 'contenu', 'categorie', 'tags'];
  allowed.forEach((field) => {
    if (updates[field] !== undefined) {
      data.articles[index][field] = updates[field];
    }
  });

  writeArticles(data);
  return data.articles[index];
}

// Supprimer un article
function remove(id) {
  const data = readArticles();
  const index = data.articles.findIndex((a) => a.id === parseInt(id));
  if (index === -1) return false;
  data.articles.splice(index, 1);
  writeArticles(data);
  return true;
}

// Rechercher dans titre ou contenu
function search(query) {
  const data = readArticles();
  const q = query.toLowerCase();
  return data.articles.filter(
    (a) =>
      a.titre.toLowerCase().includes(q) ||
      a.contenu.toLowerCase().includes(q)
  );
}

module.exports = { getAll, getById, create, update, remove, search };
