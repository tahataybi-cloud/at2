const app = require('./app');
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Mini-boutique : http://localhost:${port}`));
