import { useState } from "react";
import { LayoutGrid, Loader2, PlusCircle } from "lucide-react";
import { useSites } from "./lib/useSites";
import { Lista } from "./telas/Lista";
import { Entrevista } from "./telas/Entrevista";
import { Editor } from "./telas/Editor";

type Tela = { nome: "lista" } | { nome: "novo" } | { nome: "editar"; id: string };

export default function App() {
  const { sites, carregando, erro, carregar, criar, atualizar, remover, removerExemplos } = useSites();
  const [tela, setTela] = useState<Tela>({ nome: "lista" });
  const editando = tela.nome === "editar" ? sites.find((s) => s.id === tela.id) : undefined;

  const aba = (ativa: boolean) =>
    `flex min-h-[56px] flex-1 flex-col items-center justify-center gap-0.5 text-xs font-medium ${ativa ? "text-neutral-900" : "text-neutral-500"}`;

  const lateral = (ativa: boolean) =>
    `flex min-h-[44px] w-full items-center gap-3 rounded-xl px-3 text-sm font-medium ${ativa ? "bg-lime-300 text-neutral-900" : "text-neutral-300 hover:bg-neutral-800"}`;

  return (
    <div className="min-h-screen bg-neutral-50 pb-20 text-neutral-900 lg:pb-0 lg:pl-64">
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col bg-neutral-950 p-4 lg:flex">
        <div className="mb-6 px-2 pt-2">
          <p className="text-xs font-medium uppercase tracking-widest text-lime-300">Gerador de Sites</p>
          <p className="text-sm text-neutral-400">Crie, edite e exporte páginas HTML</p>
        </div>
        <nav className="space-y-1">
          <button className={lateral(tela.nome !== "novo")} onClick={() => setTela({ nome: "lista" })}>
            <LayoutGrid className="h-5 w-5" /> Meus sites
          </button>
          <button className={lateral(tela.nome === "novo")} onClick={() => setTela({ nome: "novo" })}>
            <PlusCircle className="h-5 w-5" /> Novo site
          </button>
        </nav>
      </aside>

      <header className="bg-neutral-950 px-4 py-3 lg:hidden">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-widest text-lime-300">Gerador de Sites</p>
          <p className="text-sm text-neutral-400">Crie, edite e exporte páginas HTML</p>
        </div>
      </header>

      <main className="mx-auto max-w-3xl p-4 lg:max-w-none lg:p-8">
        {carregando ? (
          <div className="flex items-center justify-center gap-2 py-20 text-neutral-500">
            <Loader2 className="h-5 w-5 animate-spin" /> Carregando seus sites...
          </div>
        ) : erro ? (
          <div className="mx-auto max-w-xl space-y-3 rounded-2xl bg-red-50 p-5 text-center">
            <p className="text-sm text-red-700">{erro}</p>
            <button onClick={carregar} className="min-h-[44px] rounded-xl bg-neutral-900 px-5 font-medium text-lime-300">Tentar de novo</button>
          </div>
        ) : tela.nome === "novo" ? (
          <Entrevista onCriar={criar} onCancelar={() => setTela({ nome: "lista" })} onCriado={(id) => setTela({ nome: "editar", id })} />
        ) : tela.nome === "editar" && editando ? (
          <Editor key={editando.id} site={editando} onSalvar={(d) => atualizar(editando.id, d)} onVoltar={() => setTela({ nome: "lista" })} />
        ) : (
          <Lista sites={sites} onNovo={() => setTela({ nome: "novo" })} onAbrir={(id) => setTela({ nome: "editar", id })} onApagar={remover} onApagarExemplos={removerExemplos} />
        )}
      </main>

      <nav className="fixed inset-x-0 bottom-0 border-t border-neutral-200 bg-white lg:hidden">
        <div className="mx-auto flex max-w-3xl">
          <button className={aba(tela.nome !== "novo")} onClick={() => setTela({ nome: "lista" })}>
            <LayoutGrid className="h-5 w-5" /> Meus sites
          </button>
          <button className={aba(tela.nome === "novo")} onClick={() => setTela({ nome: "novo" })}>
            <PlusCircle className="h-5 w-5" /> Novo site
          </button>
        </div>
      </nav>
    </div>
  );
}
