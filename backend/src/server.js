/**
 * Ponto de entrada do backend: sobe o Express na porta do ambiente
 * (PORT ou BACKEND_PORT, padrão 3000). A aplicação fica em app.js.
 */
const app = require('./app');
// Nuvens (Render etc.) injetam PORT; localmente vale BACKEND_PORT.
const PORT = process.env.PORT || process.env.BACKEND_PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor Express rodando na porta ${PORT}`);
});
