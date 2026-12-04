import { useState } from "react";
import { format } from "date-fns";
import { Globe, Pencil, Plus, Search, Trash2 } from "lucide-react";
import type { Site } from "../lib/tipos";
import { NICHOS, paleta } from "../lib/gerador";

type Props = {
  sites: Site[];
  onNovo: () => void;
  onAbrir: (id: string) => void;
  onApagar: (id: string) => Promise<void>;
  onApagarExemplos: () => Promise<void>;
};

export function Lista({ sites, onNovo, onAbrir, onApagar, onApagarExemplos }: Props) {
  const [busca, setBusca] = useState("");
  const [msg, setMsg] = useState("");
  const [limpando, setLimpando] = useState(false);
  const filtrados = sites.filter((s) => s.nome_negocio.toLowerCase().includes(busca.toLowerCase()));
  const temExemplo = sites.some((s) => s.exemplo);

  const apagar = async (s: Site) => {
    if (!confirm(`Apagar o site "${s.nome_negocio}"? Isso não pode ser desfeito.`)) return;
    try {
      await onApagar(s.id);
    } catch {
      setMsg("Não foi possível apagar. Tente de novo.");
    }
  };
  const limpar = async () => {
    if (!confirm("Apagar os sites de exemplo?")) return;
    setLimpando(true); setMsg("");
    try { await onApagarExemplos(); }
    catch { setMsg("Não consegui apagar todos os exemplos. Tente de novo."); }
    finally { setLimpando(false); }
  };

  return (
    <div className="space-y-5">
      <div className="lg:flex lg:items-end lg:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-neutral-900">Meus sites</h1>
          <p className="text-sm text-neutral-600">Responda algumas perguntas e receba um site pronto para ajustar, ver no celular e baixar.</p>
        </div>
        {sites.length > 0 && (
          <button onClick={onNovo} className="hidden min-h-[44px] items-center gap-2 rounded-xl bg-neutral-900 px-5 font-medium text-lime-300 lg:flex">
            <Plus className="h-5 w-5" /> Criar outro site
          </button>
        )}
      </div>

      {temExemplo && (
        <div className="flex flex-col gap-2 rounded-2xl border border-lime-300 bg-lime-50 p-4 text-sm text-neutral-800 sm:flex-row sm:items-center sm:justify-between">
          <span>Este é um site de exemplo para você ver como funciona. Abra e mexa à vontade.</span>
          <button
            onClick={limpar}
            disabled={limpando}
            className="min-h-[44px] rounded-xl border border-neutral-300 bg-white px-4 font-medium"
          >
            {limpando ? "Apagando..." : "Apagar exemplos"}
          </button>
        </div>
      )}

      {msg && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{msg}</p>}

      {sites.length > 3 && (
        <div className="relative lg:max-w-md">
          <Search className="absolute left-3 top-3.5 h-5 w-5 text-neutral-400" />
          <input
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar pelo nome"
            className="min-h-[44px] w-full rounded-xl border border-neutral-300 bg-white pl-10 pr-3 text-base"
          />
        </div>
      )}

      {sites.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-neutral-300 p-8 text-center">
          <Globe className="mx-auto mb-2 h-8 w-8 text-neutral-400" />
          <p className="font-medium">Você ainda não criou nenhum site</p>
          <p className="mb-4 text-sm text-neutral-600">Leva uns 2 minutos.</p>
          <button onClick={onNovo} className="min-h-[44px] rounded-xl bg-neutral-900 px-5 font-medium text-lime-300">
            Criar meu primeiro site
          </button>
        </div>
      ) : (
        <>
          <ul className="grid gap-3 sm:grid-cols-2 lg:hidden">
            {filtrados.map((s) => (
              <li key={s.id} className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
                <div className="h-2" style={{ background: paleta(s.cor).cor }} />
                <div className="space-y-3 p-4">
                  <div>
                    <p className="font-semibold text-neutral-900">{s.nome_negocio}</p>
                    <p className="text-sm text-neutral-600">
                      {(NICHOS[s.nicho] ?? NICHOS.outro).nome}
                      {s.cidade && ` · ${s.cidade}`}
                    </p>
                    <p className="text-xs text-neutral-500">Criado em {format(new Date(s.criado_em), "dd/MM/yyyy")}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => onAbrir(s.id)} className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-neutral-900 font-medium text-lime-300">
                      <Pencil className="h-4 w-4" /> Abrir
                    </button>
                    <button onClick={() => apagar(s)} aria-label="Apagar site" className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-neutral-300 text-red-600">
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="hidden overflow-hidden rounded-2xl border border-neutral-200 bg-white lg:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-neutral-100 text-xs uppercase tracking-wide text-neutral-500">
                <tr>
                  <th className="px-4 py-3">Negócio</th>
                  <th className="px-4 py-3">Tipo</th>
                  <th className="px-4 py-3">Cidade</th>
                  <th className="px-4 py-3">Criado em</th>
                  <th className="px-4 py-3 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {filtrados.map((s) => (
                  <tr key={s.id} className="hover:bg-neutral-50">
                    <td className="px-4 py-3">
                      <span className="flex items-center gap-2 font-semibold text-neutral-900">
                        <span className="h-3 w-3 rounded-full" style={{ background: paleta(s.cor).cor }} />
                        {s.nome_negocio}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-neutral-600">{(NICHOS[s.nicho] ?? NICHOS.outro).nome}</td>
                    <td className="px-4 py-3 text-neutral-600">{s.cidade || "-"}</td>
                    <td className="px-4 py-3 text-neutral-600">{format(new Date(s.criado_em), "dd/MM/yyyy")}</td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => onAbrir(s.id)} className="flex min-h-[44px] items-center gap-2 rounded-xl bg-neutral-900 px-4 font-medium text-lime-300">
                          <Pencil className="h-4 w-4" /> Abrir
                        </button>
                        <button onClick={() => apagar(s)} aria-label="Apagar site" className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-neutral-300 text-red-600">
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {sites.length > 0 && (
        <button onClick={onNovo} className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-neutral-300 bg-white font-medium sm:w-auto sm:px-5 lg:hidden">
          <Plus className="h-5 w-5" /> Criar outro site
        </button>
      )}
    </div>
  );
}
