/**
 * Rota do catálogo montada em /api/profissoes.
 * GET / lista as profissões ativas e suas flags de cálculo.
 */
const express = require('express');
const profissaoController = require('../controllers/profissaoController');
const router = express.Router();

router.get('/', profissaoController.listar);

module.exports = router;
