import { Campo } from "../components/Campo";
import { useState } from "react";
import type { Conteudo } from "../lib/tipos";

type Props = { c: Conteudo; onC: (c: Conteudo) => void };

function Bloco({ t, texto, children }: { t: string; texto: string; children: React.ReactNode }) {
  const [msg, setMsg] = useState("");
  const copiar = async () => {
    try { await navigator.clipboard.writeText(texto); setMsg("Bloco copiado."); }
    catch { setMsg("Não consegui copiar. Selecione o texto e copie manualmente."); }
  };
  return <section className="space-y-3 rounded-2xl border border-neutral-200 bg-white p-4">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h2 className="font-semibold text-neutral-900">{t}</h2>
      <button onClick={copiar} aria-label={`Copiar ${t}`} className="min-h-[44px] rounded-xl border border-neutral-300 px-3 text-sm">Copiar bloco</button>
    </div>
    {msg && <p role="status" className="text-sm text-neutral-600">{msg}</p>}
    {children}
  </section>;
}

export function EditorTextos({ c, onC }: Props) {
  const up = (p: Partial<Conteudo>) => onC({ ...c, ...p });
  const lista = <K extends "beneficios" | "passos">(k: K, i: number, campo: "titulo" | "texto", v: string) =>
    up({ [k]: c[k].map((x, j) => (j === i ? { ...x, [campo]: v } : x)) } as Partial<Conteudo>);

  return (
    <div className="space-y-4">
      <Bloco t="Topo da página" texto={[c.titulo, c.subtitulo, c.botao].join("\n\n")}>
        <Campo label="Título principal" valor={c.titulo} onChange={(v) => up({ titulo: v })} multi ajuda="É a primeira coisa que o visitante lê. Quanto mais curto, melhor." />
        <Campo label="Frase de apoio" valor={c.subtitulo} onChange={(v) => up({ subtitulo: v })} multi />
        <Campo label="Texto do botão" valor={c.botao} onChange={(v) => up({ botao: v })} />
      </Bloco>

      <Bloco t="Vantagens" texto={c.beneficios.map(b => `${b.titulo}: ${b.texto}`).join("\n\n")}>
        {c.beneficios.map((b, i) => (
          <div key={i} className="space-y-2 border-b border-neutral-100 pb-3 last:border-0">
            <Campo label={`Vantagem ${i + 1}`} valor={b.titulo} onChange={(v) => lista("beneficios", i, "titulo", v)} />
            <Campo label="Explicação" valor={b.texto} onChange={(v) => lista("beneficios", i, "texto", v)} />
          </div>
        ))}
      </Bloco>

      <Bloco t="Quem somos" texto={c.sobre}>
        <Campo label="Texto" valor={c.sobre} onChange={(v) => up({ sobre: v })} multi />
      </Bloco>

      <Bloco t="Como funciona" texto={c.passos.map(b => `${b.titulo}: ${b.texto}`).join("\n\n")}>
        {c.passos.map((b, i) => (
          <div key={i} className="space-y-2 border-b border-neutral-100 pb-3 last:border-0">
            <Campo label={`Passo ${i + 1}`} valor={b.titulo} onChange={(v) => lista("passos", i, "titulo", v)} />
            <Campo label="Explicação" valor={b.texto} onChange={(v) => lista("passos", i, "texto", v)} />
          </div>
        ))}
      </Bloco>

      <Bloco t="Depoimentos de clientes" texto={c.depoimentos.map(d => `${d.nome}: ${d.texto}`).join("\n\n")}>
        <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-900">
          Os depoimentos abaixo são só modelos. Eles não aparecem no site enquanto tiverem a marca [Exemplo]. Troque por frases reais de clientes seus.
        </p>
        {c.depoimentos.map((d, i) => (
          <div key={i} className="space-y-2 border-b border-neutral-100 pb-3 last:border-0">
            <Campo label="Nome do cliente" valor={d.nome} onChange={(v) => up({ depoimentos: c.depoimentos.map((x, j) => (j === i ? { ...x, nome: v } : x)) })} />
            <Campo label="O que ele disse" valor={d.texto} multi onChange={(v) => up({ depoimentos: c.depoimentos.map((x, j) => (j === i ? { ...x, texto: v } : x)) })} />
          </div>
        ))}
      </Bloco>

      <Bloco t="Perguntas frequentes" texto={c.faq.map(f => `${f.p}\n${f.r}`).join("\n\n")}>
        {c.faq.map((f, i) => (
          <div key={i} className="space-y-2 border-b border-neutral-100 pb-3 last:border-0">
            <Campo label="Pergunta" valor={f.p} onChange={(v) => up({ faq: c.faq.map((x, j) => (j === i ? { ...x, p: v } : x)) })} />
            <Campo label="Resposta" valor={f.r} multi onChange={(v) => up({ faq: c.faq.map((x, j) => (j === i ? { ...x, r: v } : x)) })} />
            <button onClick={() => up({ faq: c.faq.filter((_, j) => j !== i) })} className="min-h-[44px] text-sm text-red-600">Remover pergunta</button>
          </div>
        ))}
        <button onClick={() => up({ faq: [...c.faq, { p: "", r: "" }] })} className="min-h-[44px] rounded-xl border border-neutral-300 px-4 text-sm font-medium">
          Adicionar pergunta
        </button>
      </Bloco>

      <Bloco t="Chamada final" texto={c.chamadaFinal}>
        <Campo label="Frase antes do último botão" valor={c.chamadaFinal} onChange={(v) => up({ chamadaFinal: v })} multi />
      </Bloco>
    </div>
  );
}
