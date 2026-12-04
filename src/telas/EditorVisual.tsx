import { Campo } from "../components/Campo";
import type { Site, Tom } from "../lib/tipos";
import { NICHOS, PALETAS } from "../lib/gerador";

type Props = { s: Site; onS: (p: Partial<Site>) => void; onRefazer: () => void };

export function EditorVisual({ s, onS, onRefazer }: Props) {
  return (
    <div className="space-y-4">
      <section className="space-y-3 rounded-2xl border border-neutral-200 bg-white p-4">
        <h2 className="font-semibold">Dados do negócio</h2>
        <Campo label="Nome do negócio" valor={s.nome_negocio} onChange={(v) => onS({ nome_negocio: v })} />
        <Campo label="Cidade" valor={s.cidade} onChange={(v) => onS({ cidade: v })} />
        <Campo label="WhatsApp" valor={s.whatsapp} tipo="tel" onChange={(v) => onS({ whatsapp: v })} />
      </section>

      <section className="space-y-2 rounded-2xl border border-neutral-200 bg-white p-4">
        <h2 className="font-semibold">Cor principal</h2>
        <div className="grid grid-cols-2 gap-2">
          {PALETAS.map((p) => (
            <button key={p.id} onClick={() => onS({ cor: p.id })} className={`flex min-h-[44px] items-center gap-2 rounded-xl border p-2 text-sm ${s.cor === p.id ? "border-neutral-900 ring-2 ring-neutral-900" : "border-neutral-300"}`}>
              <span className="h-6 w-6 rounded-full" style={{ background: p.cor }} />
              {p.nome}
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-3 rounded-2xl border border-neutral-200 bg-white p-4">
        <h2 className="font-semibold">Refazer os textos</h2>
        <p className="text-sm text-neutral-600">Escolha o tipo de negócio e o jeito de falar, e gere os textos de novo. Os textos atuais serão substituídos.</p>
        <select value={s.nicho} onChange={(e) => onS({ nicho: e.target.value })} className="min-h-[44px] w-full rounded-xl border border-neutral-300 bg-white px-3 text-base">
          {Object.entries(NICHOS).map(([k, n]) => (
            <option key={k} value={k}>{n.nome}</option>
          ))}
        </select>
        <select value={s.tom} onChange={(e) => onS({ tom: e.target.value as Tom })} className="min-h-[44px] w-full rounded-xl border border-neutral-300 bg-white px-3 text-base">
          <option value="amigavel">Tom amigável</option>
          <option value="profissional">Tom profissional</option>
          <option value="direto">Tom direto</option>
        </select>
        <Campo label="Diferencial" valor={s.diferencial} onChange={(v) => onS({ diferencial: v })} />
        <Campo label="Oferta" valor={s.oferta} onChange={(v) => onS({ oferta: v })} />
        <button onClick={onRefazer} className="min-h-[44px] w-full rounded-xl border border-neutral-900 font-medium">Gerar os textos de novo</button>
      </section>
    </div>
  );
}
