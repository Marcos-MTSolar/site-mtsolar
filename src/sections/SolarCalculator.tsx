import { useState } from 'react';
import { ArrowRight, TriangleAlert } from 'lucide-react';
import { textoPayback, type Ligacao } from '../lib/calculo-solar';
import { consumoDaConta, simular, type TipoImovel } from '../lib/simulacao';
import { goToSection } from '../lib/goToSection';

type InputMode = 'kwh' | 'reais';

const ranges = { kwh: { min: 100, max: 3000 }, reais: { min: 150, max: 5000 } };
const reais = (v: number) => `R$ ${v.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}`;

export default function SolarCalculator() {
  const [mode, setMode] = useState<InputMode>('kwh');
  const [value, setValue] = useState(500);
  const [tipo, setTipo] = useState<TipoImovel>('residencial');
  const [ligacao, setLigacao] = useState<Ligacao | ''>('');
  const [calculated, setCalculated] = useState(false);

  const consumo = mode === 'kwh' ? value : consumoDaConta(value);
  const result = calculated && consumo > 0 ? simular(consumo, tipo, ligacao || 'bi') : null;

  const changeMode = (next: InputMode) => {
    setMode(next);
    setCalculated(false);
  };

  return (
    <section id="calculadora" className="section bg-dark text-white">
      <div className="wrap">
        <div className="max-w-2xl">
          <h2 className="section-title text-white">Simule sua Economia</h2>
          <p className="mt-4 text-lg leading-relaxed text-[#C3CCDF]">
            Descubra o potencial do sol para reduzir sua conta de energia. A estimativa é para um sistema novo e já desconta o Fio B e o ECR.
          </p>
        </div>

        <div className="mt-10 grid overflow-hidden rounded-xl bg-white text-body lg:grid-cols-[5fr_7fr]">
          <form
            className="space-y-6 p-6 md:p-9"
            onSubmit={(e) => { e.preventDefault(); setCalculated(true); }}
          >
            <div className="grid grid-cols-2 rounded-lg bg-[#E9EDF5] p-1">
              {([['kwh', 'Uso em kWh'], ['reais', 'Valor em R$']] as const).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={mode === id}
                  onClick={() => changeMode(id)}
                  className={`rounded-md px-3 py-2.5 font-semibold transition-colors ${mode === id ? 'bg-primary text-white' : 'text-primary'}`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div>
              <label htmlFor="calc-valor" className="font-semibold text-primary">
                {mode === 'kwh' ? 'Consumo Mensal (kWh)' : 'Valor da Conta (R$)'}
              </label>
              <input
                id="calc-valor"
                type="number"
                inputMode="decimal"
                min={1}
                step="any"
                required
                value={value || ''}
                onChange={(e) => setValue(Math.max(0, Number(e.target.value)))}
                className="field mt-2 text-2xl font-bold text-primary"
              />
              <input
                type="range"
                aria-label={mode === 'kwh' ? 'Ajustar consumo mensal' : 'Ajustar valor da conta'}
                {...ranges[mode]}
                step={50}
                value={value}
                onChange={(e) => setValue(Number(e.target.value))}
                className="mt-4 w-full cursor-pointer accent-primary"
              />
              <p className="mt-2 text-sm">
                {mode === 'kwh' ? 'Use a média dos últimos meses, que vem na sua conta de luz.' : 'Desconte a iluminação pública, se souber o valor.'}
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div>
                <label htmlFor="calc-tipo" className="font-semibold text-primary">Tipo de imóvel</label>
                <select id="calc-tipo" value={tipo} onChange={(e) => setTipo(e.target.value as TipoImovel)} className="field mt-2">
                  <option value="residencial">Residência</option>
                  <option value="comercial">Comércio (uso de dia)</option>
                </select>
              </div>
              <div>
                <label htmlFor="calc-ligacao" className="font-semibold text-primary">Tipo de ligação</label>
                <select id="calc-ligacao" value={ligacao} onChange={(e) => setLigacao(e.target.value as Ligacao | '')} className="field mt-2">
                  <option value="">Não sei informar</option>
                  <option value="mono">Monofásica</option>
                  <option value="bi">Bifásica</option>
                  <option value="tri">Trifásica</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn-primary w-full text-lg">Calcular agora</button>
          </form>

          <div aria-live="polite" className="border-t border-line bg-light p-6 md:p-9 lg:border-l lg:border-t-0">
            {result && result.economiaMes < 1 ? (
              <div className="flex h-full flex-col justify-center">
                <p className="text-2xl font-bold tracking-tight text-primary">Com esse consumo, a economia seria muito pequena</p>
                <p className="mt-3 text-lg leading-relaxed">
                  A sua conta já fica perto do valor mínimo cobrado pela distribuidora. Confira o consumo informado ou fale com a nossa equipe.
                </p>
                <button type="button" onClick={() => goToSection('contato')} className="btn-primary mt-6 self-start">
                  Falar com a equipe
                </button>
              </div>
            ) : result ? (
              <>
                <p className="font-medium">Economia estimada no primeiro mês</p>
                <p className="mt-1 text-5xl font-bold tracking-tight text-primary">{reais(result.economiaMes)}</p>
                <p className="mt-2 text-lg">
                  Cerca de <strong className="text-primary">{reais(result.economiaAno)}</strong> no primeiro ano.
                </p>

                <div className="mt-7 space-y-3">
                  <Bar label="Conta hoje" value={result.contaAntes} max={result.contaAntes} className="bg-primary" />
                  <Bar label="Conta com energia solar" value={result.contaDepois} max={result.contaAntes} className="bg-secondary" />
                </div>

                <dl className="mt-7 grid gap-x-6 gap-y-4 border-t border-line pt-6 grid-cols-2 sm:grid-cols-3">
                  <Stat label="Potência" value={`${result.kwp.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kWp`} />
                  <Stat label="Painéis" value={`${result.paineis} un.`} />
                  <Stat label="Retorno estimado" value={textoPayback(result.paybackMeses)} className="col-span-2 sm:col-span-1" />
                </dl>

                <button type="button" onClick={() => goToSection('contato')} className="btn-primary mt-7 w-full sm:w-auto">
                  Solicitar Orçamento
                  <ArrowRight size={20} aria-hidden="true" />
                </button>
              </>
            ) : (
              <div className="flex h-full flex-col justify-center">
                <p className="text-2xl font-bold tracking-tight text-primary">O que você vai ver aqui</p>
                <ul className="mt-5 space-y-3 text-lg">
                  <li>Quanto você pode economizar por mês e no primeiro ano</li>
                  <li>Como a conta pode ficar com energia solar</li>
                  <li>O tamanho do sistema e o tempo de retorno estimado</li>
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 flex gap-4 rounded-xl border border-secondary/60 p-5 md:p-6">
          <TriangleAlert size={24} className="mt-0.5 shrink-0 text-secondary" aria-hidden="true" />
          <div>
            <h3 className="font-semibold text-white">Conexões a partir de 05/04/2027: esta simulação não vale</h3>
            <p className="mt-1 leading-relaxed text-[#C3CCDF]">
              Sistemas conectados a partir dessa data entram na Tarifa Hora Certa, com preços por horário que esta simulação não calcula. Nesse caso, peça um estudo.{' '}
              <a href="/novidades/tarifa-hora-certa" className="font-semibold text-white underline decoration-secondary underline-offset-4">Entenda a Hora Certa</a>
            </p>
          </div>
        </div>

        <div className="mt-6 max-w-4xl space-y-3 leading-relaxed text-[#C3CCDF]">
          <p>
            <strong className="text-white">Os valores são estimativas, não uma proposta.</strong> Fio B e ECR usam suposições nossas: o percentual do ECR para 2027 é oficial, mas a ANEEL pode revisá-lo; o dos anos seguintes ainda não foi definido, nem a regra do Fio B a partir de 2029. Se essas regras mudarem, a economia e o retorno também mudam.
          </p>
          <p>
            Usamos como base as tarifas da Neoenergia Pernambuco. Em Alagoas e na Paraíba os valores são diferentes. Iluminação pública e bandeiras tarifárias ficam fora da conta. Se você não informar o tipo de ligação, consideramos bifásica. O retorno usa um preço de referência e supõe reajustes futuros da tarifa; o preço final depende do seu projeto.
          </p>
        </div>
      </div>
    </section>
  );
}

function Bar({ label, value, max, className }: { label: string; value: number; max: number; className: string }) {
  return (
    <div>
      <div className="flex justify-between gap-4">
        <span>{label}</span>
        <span className="font-semibold text-primary">{reais(value)}</span>
      </div>
      <div className="mt-1 h-3 rounded-sm bg-[#DFE5F0]">
        <div className={`h-full rounded-sm ${className}`} style={{ width: `${Math.min(100, (value / max) * 100)}%` }} />
      </div>
    </div>
  );
}

function Stat({ label, value, className }: { label: string; value: string; className?: string }) {
  return (
    <div className={className}>
      <dt className="text-sm">{label}</dt>
      <dd className="mt-0.5 text-lg font-bold leading-snug text-primary">{value}</dd>
    </div>
  );
}
