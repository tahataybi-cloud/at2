const express = require('express');
const path = require('node:path');
const db = require('./db');
const app = express();
app.disable('x-powered-by');
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));
app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.get('/users/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id) || id <= 0) return res.status(400).json({ erreur: 'id invalide' });
  try {
    const user = await db.getUser(id);
    if (!user) return res.status(404).json({ erreur: 'utilisateur introuvable' });
    return res.json(user);
  } catch {
    return res.status(503).json({ erreur: 'base indisponible' });
  }
});
// Identifiants de démonstration locale uniquement, conformément au périmètre de l'atelier.
app.post('/login', (req, res) => {
  if (req.body.username === 'admin' && req.body.password === 'atelier') return res.json({ message: 'Bienvenue dans la boutique' });
  return res.status(401).json({ erreur: 'identifiants invalides' });
});
module.exports = app;
