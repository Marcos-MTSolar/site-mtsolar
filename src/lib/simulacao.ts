// Liga o formulário do site ao cálculo de referência (calculo-solar.ts).
// Uso interno: a página mostra só os resultados e os avisos, nunca a conta.
import { PADRAO, consumoPelaConta, projetar, tarifaFinal, type Ligacao } from './calculo-solar.ts';

export type TipoImovel = 'residencial' | 'comercial';

const POTENCIA_PAINEL_W = 585;

// Preço de venda por kWp, arredondado a partir das propostas da empresa (out a dez/2026).
// O piso de cada faixa evita que um sistema maior saia mais barato que um menor.
function precoEstimado(kwp: number) {
  if (kwp < 5) return kwp * 3000;
  if (kwp < 7) return Math.max(kwp * 2500, 15000);
  return Math.max(kwp * 2300, 17500);
}

// Premissas da referência para um cliente novo.
const SIMULTANEIDADE: Record<TipoImovel, number> = { residencial: 0.3, comercial: 0.6 };
const REAJUSTE_ANUAL = 0.05;
const CONEXAO = { anoInicio: 2027, mesInicio: 3 };

/** Converte o valor da conta (sem iluminação pública) em consumo mensal. */
export function consumoDaConta(valor: number) {
  return consumoPelaConta(valor, 0, tarifaFinal(PADRAO, true));
}

export function simular(consumoKwhMes: number, tipo: TipoImovel, ligacao: Ligacao) {
  const paineis = Math.ceil((consumoKwhMes / PADRAO.kwhPorKwpMes) * 1000 / POTENCIA_PAINEL_W);
  const kwp = (paineis * POTENCIA_PAINEL_W) / 1000;
  const r = projetar({
    consumoKwhMes, kwp, ligacao, ...CONEXAO,
    investimento: precoEstimado(kwp),
    simultaneidade: SIMULTANEIDADE[tipo],
    clientePagaIcms: true,
    reajusteAnual: REAJUSTE_ANUAL,
  }, PADRAO, 'fio_b_ecr');

  return {
    paineis,
    kwp,
    contaAntes: r.primeiroMes.contaAntes,
    contaDepois: r.primeiroMes.contaDepois,
    economiaMes: r.primeiroMes.economia,
    economiaAno: r.economiaAno1,
    paybackMeses: r.paybackMeses,
  };
}
