import { useMemo, useState } from "react";
import { ArrowLeft, Monitor, Save, Smartphone } from "lucide-react";
import type { Site } from "../lib/tipos";
import { gerar } from "../lib/gerador";
import { montarHtml } from "../lib/html";
import { EditorTextos } from "./EditorTextos";
import { EditorVisual } from "./EditorVisual";
import { Publicar } from "./Publicar";

type Props = { site: Site; onSalvar: (d: Partial<Site>) => Promise<unknown>; onVoltar: () => void };
type Aba = "previa" | "textos" | "visual" | "publicar";

const ABAS: { id: Aba; nome: string }[] = [
  { id: "previa", nome: "Ver site" },
  { id: "textos", nome: "Textos" },
  { id: "visual", nome: "Visual" },
  { id: "publicar", nome: "Levar" },
];

export function Editor({ site, onSalvar, onVoltar }: Props) {
  const [d, setD] = useState<Site>(site);
  const [aba, setAba] = useState<Aba>("previa");
  const [celular, setCelular] = useState(true);
  const [salvo, setSalvo] = useState(JSON.stringify(site));
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");
  const sujo = JSON.stringify(d) !== salvo;
  const html = useMemo(() => montarHtml(d), [d]);

  const salvar = async () => {
    setSalvando(true);
    setErro("");
    try {
      const { id, criado_em, atualizado_em, ...resto } = d;
      await onSalvar({ ...resto, exemplo: false });
      setSalvo(JSON.stringify(d));
    } catch {
      setErro("Não foi possível salvar. Tente de novo.");
    } finally {
      setSalvando(false);
    }
  };

  const voltar = () => {
    if (sujo && !confirm("Você tem alterações que não foram salvas. Sair mesmo assim?")) return;
    onVoltar();
  };

  const refazer = () => {
    if (!confirm("Os textos atuais serão trocados por textos novos. Continuar?")) return;
    setD((x) => ({ ...x, conteudo: gerar(x) }));
    setAba("textos");
  };

  const botoesPrevia = (
    <div className="flex justify-end gap-2">
      <button onClick={() => setCelular(true)} className={`flex min-h-[44px] items-center gap-2 rounded-xl border px-3 text-sm ${celular ? "border-neutral-900 bg-neutral-900 text-white" : "border-neutral-300 bg-white"}`}>
        <Smartphone className="h-4 w-4" /> Celular
      </button>
      <button onClick={() => setCelular(false)} className={`flex min-h-[44px] items-center gap-2 rounded-xl border px-3 text-sm ${!celular ? "border-neutral-900 bg-neutral-900 text-white" : "border-neutral-300 bg-white"}`}>
        <Monitor className="h-4 w-4" /> Computador
      </button>
    </div>
  );

  const frame = (alturaCls: string) => (
    <div className="rounded-2xl bg-neutral-300 p-2">
      <iframe title="Prévia do site" srcDoc={html} className={`mx-auto block w-full rounded-xl bg-white ${alturaCls}`} style={{ maxWidth: celular ? 390 : "100%" }} />
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <button onClick={voltar} aria-label="Voltar" className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-neutral-300 bg-white">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-lg font-semibold">{d.nome_negocio || "Meu site"}</h1>
          <p className="text-xs text-neutral-500">{sujo ? "Alterações não salvas" : "Tudo salvo"}</p>
        </div>
        <button onClick={salvar} disabled={!sujo || salvando} className="flex min-h-[44px] items-center gap-2 rounded-xl bg-neutral-900 px-4 font-medium text-lime-300 disabled:opacity-40">
          <Save className="h-4 w-4" /> {salvando ? "Salvando" : "Salvar"}
        </button>
      </div>
      {erro && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{erro}</p>}

      <div className="grid grid-cols-4 gap-1 rounded-xl bg-neutral-200 p-1 lg:max-w-xl">
        {ABAS.map((a) => (
          <button key={a.id} onClick={() => setAba(a.id)} className={`min-h-[44px] rounded-lg text-sm font-medium ${aba === a.id ? "bg-white shadow-sm" : "text-neutral-600"}`}>
            {a.nome}
          </button>
        ))}
      </div>

      {aba === "previa" && (
        <div className="space-y-2">
          {botoesPrevia}
          {frame("h-[70vh] lg:h-[78vh]")}
        </div>
      )}

      {aba !== "previa" && (
        <div className="lg:grid lg:grid-cols-[minmax(0,640px)_minmax(0,1fr)] lg:items-start lg:gap-6">
          <div>
            {aba === "textos" && <EditorTextos c={d.conteudo} onC={(conteudo) => setD({ ...d, conteudo })} />}
            {aba === "visual" && <EditorVisual s={d} onS={(p) => setD({ ...d, ...p })} onRefazer={refazer} />}
            {aba === "publicar" && <Publicar site={d} />}
          </div>
          <div className="hidden space-y-2 lg:sticky lg:top-6 lg:block">
            {botoesPrevia}
            {frame("h-[78vh]")}
          </div>
        </div>
      )}
    </div>
  );
}
