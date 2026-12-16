/**
 * Desafio interativo PF × PJ: arraste a renda, aposte no regime
 * vencedor e revele a estimativa animada (ilustrativa, sem API).
 */
import { useMemo, useState } from "react";

const fmt = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

export default function DesafioTributario() {
  const [renda, setRenda] = useState(8000);
  const [aposta, setAposta] = useState(null);
  const [revelado, setRevelado] = useState(false);
  // Estimativas ilustrativas simplificadas para o desafio visual.
  const { pf, pj, vencedor } = useMemo(() => {
    const pfTax = Math.max(0, renda * 0.275 - 896);
    const pjTax = renda * (renda >= 6000 ? 0.06 : 0.155);
    return { pf: pfTax, pj: pjTax, vencedor: pjTax < pfTax ? "PJ" : "PF" };
  }, [renda]);
  const max = Math.max(pf, pj, 1);
  return (
    <section className="w-full px-6 py-20 bg-linear-to-br from-[#0a3d6e] via-[#075985] to-[#0284c7] text-white overflow-hidden relative">
      <div aria-hidden className="absolute -top-24 -right-24 size-80 rounded-full bg-sky-300/25 blur-3xl" />
      <div aria-hidden className="absolute -bottom-32 -left-16 size-96 rounded-full bg-blue-400/20 blur-3xl" />
      <div className="relative max-w-4xl mx-auto text-center">
        <p className="tracking-[.3em] text-sky-200 font-bold text-sm">DESAFIO INTERATIVO · PF × PJ</p>
        <h2 className="text-3xl md:text-5xl font-extrabold mt-3">Quem vence nessa renda?</h2>
        <p className="text-sky-100 mt-4 text-lg">Arraste, aposte e revele. Uma boa pista muda tudo — uma boa conta também.</p>
        <div className="mt-10 rounded-3xl bg-white/10 backdrop-blur border border-white/25 p-6 md:p-10 shadow-2xl text-left">
          <label htmlFor="renda-desafio" className="font-bold">Renda mensal: <span className="text-sky-200 text-2xl">{fmt(renda)}</span></label>
          <input id="renda-desafio" type="range" min="2000" max="15000" step="500" value={renda}
            onChange={(e) => { setRenda(+e.target.value); setRevelado(false); }}
            className="w-full mt-4 accent-sky-300 h-3 cursor-pointer" />
          <div className="grid sm:grid-cols-2 gap-4 mt-8">
            {["PF", "PJ"].map((r) => (
              <button key={r} onClick={() => setAposta(r)} aria-pressed={aposta === r}
                className={`rounded-2xl p-6 font-extrabold text-2xl border-2 transition hover:scale-[1.03] cursor-pointer ${aposta === r ? "bg-white text-[#0a3d6e] border-white" : "bg-white/10 border-white/40"}`}>
                {r === "PF" ? "🧑 Pessoa Física" : "🏢 Pessoa Jurídica"}
              </button>
            ))}
          </div>
          <button disabled={!aposta} onClick={() => setRevelado(true)}
            className="mt-6 w-full rounded-2xl bg-sky-300 text-[#082f49] font-extrabold text-lg py-4 disabled:opacity-40 hover:bg-sky-200 cursor-pointer">
            Revelar o vencedor 🔍
          </button>
          {revelado && (
            <div className="mt-8 space-y-4" role="status">
              {[["PF", pf, "bg-blue-300"], ["PJ", pj, "bg-cyan-300"]].map(([r, v, c]) => (
                <div key={r}>
                  <div className="flex justify-between font-bold"><span>{r}</span><span>{fmt(v)}/mês</span></div>
                  <div className="h-5 rounded-full bg-white/15 overflow-hidden"><div className={`h-full ${c} rounded-full transition-all duration-700`} style={{ width: `${(v / max) * 100}%` }} /></div>
                </div>
              ))}
              <p className="text-center text-xl font-extrabold pt-2">
                {aposta === vencedor ? "🎉 Você acertou!" : "🕵️ Quase!"} Vence <span className="text-sky-200">{vencedor}</span>, economizando {fmt(Math.abs(pf - pj))}/mês.
              </p>
              <p className="text-center text-sky-200 text-sm">Estimativa ilustrativa do desafio — a simulação completa usa as regras oficiais de 2026.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
