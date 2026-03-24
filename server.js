const express = require('express');
const app = express();
const articleRoutes = require('./routes/articles');

app.use(express.json());

// Routes
app.use('/api/articles', articleRoutes);

// Route racine
app.get('/', (req, res) => {
  res.json({ message: 'API Blog - INF222' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});
