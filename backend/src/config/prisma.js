/**
 * Instância única (singleton) do Prisma Client.
 * Centraliza o acesso ao PostgreSQL para controllers e serviços,
 * evitando múltiplas conexões no mesmo processo.
 */
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

module.exports = prisma;
