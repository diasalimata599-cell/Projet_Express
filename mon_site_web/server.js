const express = require('express');
const app = express();
const path = require('path');

// Middleware pour vérifier les heures de travail
function checkBusinessHours(req, res, next) {
  const now = new Date();
  const day = now.getDay(); // 0 = dimanche, 1 = lundi, ..., 6 = samedi
  const hour = now.getHours();

  if (day === 0 || day === 6 || hour < 9 || hour >= 17) {
    return res.send('<h1>Nous sommes fermés. Horaires : lundi - vendredi, 9h à 17h.</h1>');
  }

  next();
}

// Appliquer le middleware globalement
app.use(checkBusinessHours);

// Servir les fichiers CSS (public/)
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'accueil.html'));
});

app.get('/services', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'services.html'));
});

app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'contact.html'));
});

// Démarrer le serveur
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});