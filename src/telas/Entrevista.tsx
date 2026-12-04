import { useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Campo } from "../components/Campo";
import type { Briefing, NovoSite, Site, Tom } from "../lib/tipos";
import { NICHOS, PALETAS, gerar } from "../lib/gerador";

type Props = { onCriar: (n: NovoSite) => Promise<Site>; onCancelar: () => void; onCriado: (id: string) => void };

const vazio: Briefing = {
  nome_negocio: "", nicho: "salao", cidade: "", whatsapp: "", publico: "",
  diferencial: "", oferta: "", tom: "amigavel", cor: "azul",
};

const TONS: { id: Tom; nome: string; ex: string }[] = [
  { id: "amigavel", nome: "Amigável", ex: "Conversa de vizinho, calorosa" },
  { id: "profissional", nome: "Profissional", ex: "Sério e transmite confiança" },
  { id: "direto", nome: "Direto", ex: "Curto, vai direto ao ponto" },
];

export function Entrevista({ onCriar, onCancelar, onCriado }: Props) {
  const [passo, setPasso] = useState(0);
  const [b, setB] = useState<Briefing>(vazio);
  const [erros, setErros] = useState<Record<string, string>>({});
  const [salvando, setSalvando] = useState(false);
  const [erroGeral, setErroGeral] = useState("");
  const set = (p: Partial<Briefing>) => setB((x) => ({ ...x, ...p }));

  const validar = () => {
    const e: Record<string, string> = {};
    if (passo === 0) {
      if (!b.nome_negocio.trim()) e.nome_negocio = "Escreva o nome do seu negócio.";
      if (!b.cidade.trim()) e.cidade = "Diga em que cidade você atende.";
    }
    if (passo === 1 && b.whatsapp.replace(/\D/g, "").length < 10) e.whatsapp = "Digite o WhatsApp com DDD. Ex.: (11) 99999-0000";
    setErros(e);
    return Object.keys(e).length === 0;
  };

  const avancar = async () => {
    if (!validar()) return;
    if (passo < 2) return setPasso(passo + 1);
    setSalvando(true);
    setErroGeral("");
    try {
      const s = await onCriar({ ...b, conteudo: gerar(b) });
      onCriado(s.id);
    } catch {
      setErroGeral("Não foi possível salvar o site. Tente de novo.");
      setSalvando(false);
    }
  };

  return (
    <div className="mx-auto max-w-xl space-y-5 lg:my-4 lg:max-w-2xl lg:rounded-2xl lg:border lg:border-neutral-200 lg:bg-white lg:p-8 lg:shadow-sm">
      <div>
        <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">Passo {passo + 1} de 3</p>
        <h1 className="text-2xl font-semibold text-neutral-900">{["Sobre o seu negócio", "Quem você atende", "Estilo do site"][passo]}</h1>
        <div className="mt-2 h-1.5 rounded-full bg-neutral-200">
          <div className="h-full rounded-full bg-neutral-900 transition-all" style={{ width: `${((passo + 1) / 3) * 100}%` }} />
        </div>
      </div>

      {passo === 0 && (
        <div className="space-y-4">
          <Campo label="Nome do negócio" valor={b.nome_negocio} onChange={(v) => set({ nome_negocio: v })} erro={erros.nome_negocio} placeholder="Ex.: Studio Bela Vida" />
          <label className="block space-y-1">
            <span className="text-sm font-medium text-neutral-800">Tipo de negócio</span>
            <select value={b.nicho} onChange={(e) => set({ nicho: e.target.value })} className="min-h-[44px] w-full rounded-xl border border-neutral-300 bg-white px-3 text-base">
              {Object.entries(NICHOS).map(([k, n]) => (
                <option key={k} value={k}>{n.nome}</option>
              ))}
            </select>
            <span className="block text-xs text-neutral-500">Usamos isso para sugerir textos que combinam com o seu ramo.</span>
          </label>
          <Campo label="Cidade" valor={b.cidade} onChange={(v) => set({ cidade: v })} erro={erros.cidade} placeholder="Ex.: Campinas" />
        </div>
      )}

      {passo === 1 && (
        <div className="space-y-4">
          <Campo label="WhatsApp para os clientes" valor={b.whatsapp} onChange={(v) => set({ whatsapp: v })} erro={erros.whatsapp} tipo="tel" placeholder="(11) 99999-0000" ajuda="Os botões do site abrem uma conversa com este número." />
          <Campo label="Quem é o seu cliente? (opcional)" valor={b.publico} onChange={(v) => set({ publico: v })} placeholder="Ex.: famílias do bairro" />
          <Campo label="O que faz você diferente? (opcional)" valor={b.diferencial} onChange={(v) => set({ diferencial: v })} placeholder="Ex.: Atendimento com hora marcada" ajuda="Não sabe? Deixe em branco que usamos um texto padrão." />
          <Campo label="Alguma oferta? (opcional)" valor={b.oferta} onChange={(v) => set({ oferta: v })} placeholder="Ex.: Primeira visita com 10% de desconto" />
        </div>
      )}

      {passo === 2 && (
        <div className="space-y-5">
          <div className="space-y-2">
            <p className="text-sm font-medium">Como o site deve falar?</p>
            {TONS.map((t) => (
              <button key={t.id} onClick={() => set({ tom: t.id })} className={`flex min-h-[44px] w-full items-center justify-between rounded-xl border p-3 text-left ${b.tom === t.id ? "border-neutral-900 bg-neutral-900 text-white" : "border-neutral-300 bg-white"}`}>
                <span><span className="block font-medium">{t.nome}</span><span className="text-xs opacity-70">{t.ex}</span></span>
                {b.tom === t.id && <Check className="h-5 w-5 text-lime-300" />}
              </button>
            ))}
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium">Cor principal</p>
            <div className="grid grid-cols-2 gap-2 lg:grid-cols-3">
              {PALETAS.map((p) => (
                <button key={p.id} onClick={() => set({ cor: p.id })} className={`flex min-h-[44px] items-center gap-2 rounded-xl border p-2 text-sm ${b.cor === p.id ? "border-neutral-900 ring-2 ring-neutral-900" : "border-neutral-300"} bg-white`}>
                  <span className="h-6 w-6 rounded-full" style={{ background: p.cor }} />
                  {p.nome}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {erroGeral && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{erroGeral}</p>}

      <div className="flex gap-2">
        <button onClick={passo === 0 ? onCancelar : () => setPasso(passo - 1)} className="flex min-h-[44px] items-center gap-2 rounded-xl border border-neutral-300 bg-white px-4 font-medium">
          <ArrowLeft className="h-4 w-4" /> {passo === 0 ? "Cancelar" : "Voltar"}
        </button>
        <button onClick={avancar} disabled={salvando} className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-neutral-900 font-medium text-lime-300 disabled:opacity-60">
          {salvando ? "Montando seu site..." : passo === 2 ? "Montar meu site" : "Continuar"} {!salvando && <ArrowRight className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
}
