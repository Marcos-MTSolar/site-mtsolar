// Referência de cálculo: economia e payback com Fio B e ECR (Neoenergia PE, GD II, tarifa convencional).
// Funções puras, sem dependências. Não arredondar no meio da conta; só ao exibir.
export type Ligacao = 'mono' | 'bi' | 'tri';
export type Cenario = 'sem_encargos' | 'fio_b' | 'fio_b_ecr';

export interface Parametros {
  tarifaCheia: number;      // R$/kWh sem tributos (TUSD + TE)
  tarifaScee: number;       // R$/kWh sem tributos (TUSD + parte da TE que não é energia)
  fioBCheio: number;        // R$/kWh sem tributos
  pisCofins: number;        // fração, por dentro
  icms: number;             // fração, por dentro
  percFioB: Record<number, number>; // por ano civil
  percFioBFuturo: number;   // PREMISSA para anos fora da tabela (2029+)
  fatorEcr: Record<number, number>; // por ano civil
  fatorEcrFuturo: number;   // PREMISSA para anos fora da tabela (2028+)
  icmsSobreEncargos: boolean; // PREMISSA: cobra ICMS sobre Fio B e ECR?
  kwhPorKwpMes: number;     // geração média mensal por kWp
  degradacaoAnual: number;
}
export const PADRAO: Parametros = {
  tarifaCheia: 0.84378, tarifaScee: 0.57518, fioBCheio: 0.2606,
  pisCofins: 0.0633, icms: 0.205,
  percFioB: { 2026: 0.60, 2027: 0.75, 2028: 0.90 }, percFioBFuturo: 1.0,
  fatorEcr: { 2026: 0, 2027: 0.529 }, fatorEcrFuturo: 0.529,
  icmsSobreEncargos: false, kwhPorKwpMes: 135, degradacaoAnual: 0.005,
};
export interface Entrada {
  consumoKwhMes: number; kwp: number; investimento: number;
  simultaneidade: number;   // fração da GERAÇÃO usada na hora (0 a 1)
  ligacao: Ligacao; clientePagaIcms: boolean;
  reajusteAnual: number;    // fração
  anoInicio: number; mesInicio: number; // conexão (mês 1 a 12)
  tarifaFinalInformada?: number; // R$/kWh com tributos, lida da conta (sem CIP e sem bandeira)
}
export const MINIMO_KWH: Record<Ligacao, number> = { mono: 30, bi: 50, tri: 100 };

/** Consumo a partir do valor da conta, quando não houver a média de kWh. */
export function consumoPelaConta(valorConta: number, cip: number, tarifaFinal: number) {
  return tarifaFinal > 0 ? Math.max(0, valorConta - cip) / tarifaFinal : 0;
}
export function tarifaFinal(p: Parametros, pagaIcms: boolean) {
  return p.tarifaCheia / ((1 - p.pisCofins) * (1 - (pagaIcms ? p.icms : 0)));
}
export function encargosPorKwh(p: Parametros, ano: number, cenario: Cenario, pagaIcms: boolean) {
  const perc = cenario === 'sem_encargos' ? 0 : (p.percFioB[ano] ?? p.percFioBFuturo);
  const fator = cenario === 'fio_b_ecr' ? (p.fatorEcr[ano] ?? p.fatorEcrFuturo) : 0;
  const fioB = perc * p.fioBCheio;
  const ecr = Math.max(0, p.tarifaScee - fioB) * fator;
  const div = (1 - p.pisCofins) * (1 - (pagaIcms && p.icmsSobreEncargos ? p.icms : 0));
  return { fioB: fioB / div, ecr: ecr / div };
}
/** Um mês. `indice` = reajuste acumulado da tarifa; `perda` = fator de degradação. */
export function calcularMes(e: Entrada, p: Parametros, ano: number, cenario: Cenario, indice = 1, perda = 1) {
  const T = (e.tarifaFinalInformada ?? tarifaFinal(p, e.clientePagaIcms)) * indice;
  const enc = encargosPorKwh(p, ano, cenario, e.clientePagaIcms);
  const consumo = Math.max(0, e.consumoKwhMes), geracao = Math.max(0, e.kwp * p.kwhPorKwpMes * perda);
  const simultaneo = Math.min(geracao * Math.min(1, Math.max(0, e.simultaneidade)), consumo);
  const daRede = consumo - simultaneo, injetado = geracao - simultaneo;
  const compensado = Math.min(daRede, injetado);
  const naoCompensado = daRede - compensado, sobra = injetado - compensado;
  const minimo = MINIMO_KWH[e.ligacao] * T;
  const fioB = compensado * enc.fioB * indice, ecr = compensado * enc.ecr * indice;
  const contaAntes = Math.max(minimo, consumo * T);
  const contaDepois = Math.max(minimo, fioB + naoCompensado * T) + ecr;
  const economia = Math.max(0, contaAntes - contaDepois);
  return { geracao, simultaneo, compensado, naoCompensado, sobra, minimo, fioB, ecr, contaAntes, contaDepois, economia };
}
export function projetar(e: Entrada, p: Parametros, cenario: Cenario, anos = 25) {
  const fluxo = [-e.investimento]; let acumulado = -e.investimento; let paybackMeses: number | null = null;
  const porAno: { ano: number; economia: number; acumulado: number }[] = [];
  for (let a = 0; a < anos; a++) {
    let soma = 0;
    for (let m = 0; m < 12; m++) {
      const k = e.mesInicio - 1 + a * 12 + m;
      const ano = e.anoInicio + Math.floor(k / 12);
      const r = calcularMes(e, p, ano, cenario, Math.pow(1 + e.reajusteAnual, a), Math.pow(1 - p.degradacaoAnual, a));
      soma += r.economia; acumulado += r.economia;
      if (paybackMeses === null && e.investimento > 0 && acumulado >= 0) paybackMeses = a * 12 + m + 1;
    }
    fluxo.push(soma); porAno.push({ ano: a + 1, economia: soma, acumulado });
  }
  const primeiroMes = calcularMes(e, p, e.anoInicio, cenario);
  return { primeiroMes, economiaAno1: fluxo[1], economiaTotal: acumulado + e.investimento, paybackMeses, tir: tir(fluxo), porAno };
}
/** TIR por bisseção. null quando o investimento não se paga no período. */
export function tir(f: number[]): number | null {
  const vpl = (i: number) => f.reduce((s, v, t) => s + v / Math.pow(1 + i, t), 0);
  if (!(f[0] < 0) || vpl(0) <= 0) return null;
  let lo = 0, hi = 1; while (vpl(hi) > 0 && hi < 1e6) hi *= 2;
  for (let n = 0; n < 200; n++) { const mid = (lo + hi) / 2; if (vpl(mid) > 0) lo = mid; else hi = mid; }
  return (lo + hi) / 2;
}
/** Formata sem nunca gerar "3 anos e 12 meses". */
export function textoPayback(m: number | null) {
  if (m === null) return 'acima do período analisado';
  const a = Math.floor(m / 12), r = m % 12;
  const A = a ? `${a} ${a === 1 ? 'ano' : 'anos'}` : '', R = r ? `${r} ${r === 1 ? 'mês' : 'meses'}` : '';
  return [A, R].filter(Boolean).join(' e ');
}
