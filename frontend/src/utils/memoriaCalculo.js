/**
 * Formatadores da memória de cálculo em pt-BR.
 * percentual() e moeda() para exibição; formatarMemoria()
 * prepara faixas/alíquotas PF e PJ para a tela.
 */
export const percentual = valor => (valor * 100).toLocaleString('pt-BR', { maximumFractionDigits: 8 }) + '%';
export const moeda = valor => valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export function formatarMemoria(memoria) {
  return {
    ano: memoria.ano,
    pf: { ...memoria.pf, faixa: memoria.pf.aliquota === 0 ? 'Isento' : percentual(memoria.pf.aliquota) },
    pj: { ...memoria.pj, aliquota: percentual(memoria.pj.aliquota), aliquotaInss: percentual(memoria.pj.aliquotaInss) }
  };
}
