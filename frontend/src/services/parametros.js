/**
 * Busca os parâmetros tributários de um ano na API.
 * Aceita AbortSignal para cancelar requisições obsoletas.
 */
import api from './api.js';

export async function buscarParametros(ano, signal) {
  const { data } = await api.get('/api/parametros', { params: { ano }, signal });
  return data;
}
