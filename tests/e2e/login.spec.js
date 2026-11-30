const { test, expect } = require('@playwright/test');
test('connexion depuis le navigateur', async ({ page }) => {
  await page.goto('/login.html');
  await page.getByLabel('Identifiant').fill('admin');
  await page.getByLabel('Mot de passe').fill('atelier');
  await page.getByRole('button', { name: 'Se connecter' }).click();
  await expect(page.getByRole('status')).toHaveText('Bienvenue dans la boutique');
});
test('refus des mauvais identifiants', async ({ page }) => {
  await page.goto('/login.html');
  await page.getByLabel('Identifiant').fill('admin');
  await page.getByLabel('Mot de passe').fill('incorrect');
  await page.getByRole('button', { name: 'Se connecter' }).click();
  await expect(page.getByRole('status')).toHaveText('identifiants invalides');
});
