/**
 * Catálogo de profissões ativas ordenado para a interface.
 * Expõe código, nome, uso de Fator R, comparativo e anexo.
 */
const prisma = require('../config/prisma');

function listar() {
  return prisma.profissao.findMany({
    where: { ativo: true },
    orderBy: [{ ordem: 'asc' }, { codigo: 'asc' }],
    select: { codigo: true, nome: true, utilizaFatorR: true, permiteComparativo: true, anexo: true }
  });
}

module.exports = { listar };
