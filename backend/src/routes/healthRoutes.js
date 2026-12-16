/**
 * Rota de disponibilidade montada em /health.
 * GET / responde o status do servidor (healthController).
 */
const express = require('express');
const healthController = require('../controllers/healthController');

const router = express.Router();

router.get('/', healthController.check);

module.exports = router;
