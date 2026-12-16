/**
 * Rota de parâmetros tributários montada em /api/parametros.
 * GET /?ano=AAAA retorna os parâmetros vigentes do ano.
 */
const express = require('express');
const { consultarAno } = require('../controllers/parametroController');
const router = express.Router();
router.get('/', consultarAno);
module.exports = router;
