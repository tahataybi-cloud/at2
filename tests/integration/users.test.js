const request = require('supertest');
const app = require('../../src/app');
const db = require('../../src/db');
beforeAll(async () => {
  await db.pool.query('CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL)');
  await db.pool.query("INSERT INTO users VALUES (1, 'Alice', 'alice@example.test') ON CONFLICT (id) DO NOTHING");
});
afterAll(() => db.close());
test('retourne un utilisateur de PostgreSQL', async () => {
  const res = await request(app).get('/users/1');
  expect(res.status).toBe(200);
  expect(res.body.name).toBe('Alice');
});
test('rejette un identifiant invalide', async () => expect((await request(app).get('/users/abc')).status).toBe(400));
test('utilisateur absent', async () => expect((await request(app).get('/users/999999')).status).toBe(404));
test('rejette une injection SQL', async () => expect((await request(app).get('/users/1%20OR%201=1')).status).toBe(400));
test('ne divulgue pas la technologie du serveur', async () => expect((await request(app).get('/users/1')).headers['x-powered-by']).toBeUndefined());
test('erreur de base gérée', async () => {
  const spy = jest.spyOn(db, 'getUser').mockRejectedValueOnce(new Error('indisponible'));
  expect((await request(app).get('/users/1')).status).toBe(503);
  spy.mockRestore();
});
test('page de connexion disponible', async () => expect((await request(app).get('/login.html')).status).toBe(200));
test('contrôle de santé', async () => expect((await request(app).get('/health')).body.status).toBe('ok'));
test('connexion valide', async () => expect((await request(app).post('/login').send({ username: 'admin', password: 'atelier' })).status).toBe(200));
test('connexion refusée', async () => expect((await request(app).post('/login').send({ username: 'admin', password: 'incorrect' })).status).toBe(401));
