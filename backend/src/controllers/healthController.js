/**
 * Controller de disponibilidade: GET /health responde { status: 'ok' }.
 * Não consulta banco nem autenticação; serve para monitoramento.
 */
const healthController = {
  check: (req, res) => {
    return res.status(200).json({ status: 'ok' });
  }
};

module.exports = healthController;
