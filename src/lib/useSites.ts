import { useCallback, useEffect, useState } from "react";
import { db } from "../nucleo";
import type { Base, NovoSite, Site } from "./tipos";
import { criarExemplo } from "./gerador";

const col = db.colecao<Site>("sites");
const config = db.colecao<Base & { chave: string }>("config");

export function useSites() {
  const [sites, setSites] = useState<Site[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErro("");
    try {
      let l = await col.listar();
      const marcas = await config.listar();
      const iniciou = marcas.some((c) => c.chave === "sites_semeados");
      if (l.length === 0 && !iniciou) l = [await col.criar(criarExemplo())];
      if (!iniciou) await config.criar({ chave: "sites_semeados" });
      setSites(l);
    } catch (falha) {
      setErro(falha instanceof Error ? falha.message : "Não foi possível carregar os sites deste navegador.");
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    void carregar();
    return db.observar(() => { void carregar(); });
  }, [carregar]);

  const criar = async (n: NovoSite) => {
    const s = await col.criar(n);
    setSites((l) => [s, ...l]);
    return s;
  };
  const atualizar = async (id: string, d: Partial<Site>) => {
    const s = await col.atualizar(id, { ...d, exemplo: false });
    setSites((l) => l.map((x) => (x.id === id ? s : x)));
    return s;
  };
  const remover = async (id: string) => {
    await col.remover(id);
    setSites((l) => l.filter((x) => x.id !== id));
  };
  const removerExemplos = async () => {
    const ex = sites.filter((s) => s.exemplo);
    for (const s of ex) await col.remover(s.id);
    setSites((l) => l.filter((s) => !s.exemplo));
  };

  return { sites, carregando, erro, carregar, criar, atualizar, remover, removerExemplos };
}
