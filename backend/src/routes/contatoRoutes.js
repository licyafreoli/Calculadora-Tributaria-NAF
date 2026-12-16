/**
 * Rota pública de contato montada em /api/contato.
 * POST / envia nome, e-mail e mensagem ao NAF (emailController).
 */
const express = require('express');
const controller = require('../controllers/emailController');
const router = express.Router();

router.post('/', controller.enviarContato);

module.exports = router;
