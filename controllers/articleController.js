const Article = require('../models/articleModel');

// GET /api/articles
exports.getAllArticles = (req, res) => {
  try {
    const { categorie, auteur, date } = req.query;
    const articles = Article.getAll({ categorie, auteur, date });
    res.status(200).json({ articles });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

// GET /api/articles/:id
exports.getArticleById = (req, res) => {
  try {
    const article = Article.getById(req.params.id);
    if (!article) {
      return res.status(404).json({ message: 'Article non trouvé' });
    }
    res.status(200).json(article);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

// POST /api/articles
exports.createArticle = (req, res) => {
  try {
    const { titre, contenu, auteur } = req.body;

    if (!titre || titre.trim() === '') {
      return res.status(400).json({ message: 'Le titre est obligatoire' });
    }
    if (!auteur || auteur.trim() === '') {
      return res.status(400).json({ message: "L'auteur est obligatoire" });
    }
    if (!contenu || contenu.trim() === '') {
      return res.status(400).json({ message: 'Le contenu est obligatoire' });
    }

    const newArticle = Article.create(req.body);
    res.status(201).json({
      message: 'Article créé avec succès',
      article: newArticle,
    });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

// PUT /api/articles/:id
exports.updateArticle = (req, res) => {
  try {
    const updated = Article.update(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ message: 'Article non trouvé' });
    }
    res.status(200).json({
      message: 'Article mis à jour avec succès',
      article: updated,
    });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

// DELETE /api/articles/:id
exports.deleteArticle = (req, res) => {
  try {
    const deleted = Article.remove(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Article non trouvé' });
    }
    res.status(200).json({ message: 'Article supprimé avec succès' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

// GET /api/articles/search?query=texte
exports.searchArticles = (req, res) => {
  try {
    const { query } = req.query;
    if (!query || query.trim() === '') {
      return res.status(400).json({ message: 'Le paramètre query est requis' });
    }
    const results = Article.search(query);
    res.status(200).json({ articles: results });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};
