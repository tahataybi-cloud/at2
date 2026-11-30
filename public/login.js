document.querySelector('#login').addEventListener('submit', async event => {
  event.preventDefault();
  const message = document.querySelector('#message');
  try {
    const response = await fetch('/login', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: document.querySelector('#username').value, password: document.querySelector('#password').value }),
    });
    const result = await response.json();
    message.textContent = result.message || result.erreur;
  } catch {
    message.textContent = 'Serveur indisponible. Réessayez.';
  }
});
