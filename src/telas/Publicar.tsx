import { useState } from "react";
import { AlertTriangle, CheckCircle2, Copy, Download, MessageCircle } from "lucide-react";
import type { Site } from "../lib/tipos";
import { linkWpp, montarHtml } from "../lib/html";

export function Publicar({ site }: { site: Site }) {
  const [aviso, setAviso] = useState("");
  const c = site.conteudo;
  const wpp = linkWpp(site.whatsapp, `Olá! Vim pelo site da ${site.nome_negocio} e quero saber mais.`);

  const itens = [
    { ok: !!wpp, t: "WhatsApp preenchido com DDD" },
    { ok: !!site.cidade.trim(), t: "Cidade preenchida" },
    { ok: c.titulo.trim().length > 0 && c.titulo.length <= 90, t: "Título curto (até 90 letras)" },
    { ok: !c.depoimentos.some((d) => d.texto.includes("[Exemplo]")), t: "Depoimentos reais (ou removidos os de exemplo)" },
    { ok: c.faq.every((f) => f.p.trim() && f.r.trim()), t: "Perguntas frequentes completas" },
  ];

  const baixar = () => {
    const blob = new Blob([montarHtml(site)], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = (site.nome_negocio.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "meu-site") + ".html";
    a.click();
    URL.revokeObjectURL(url);
    setAviso("Arquivo baixado. Veja abaixo o que fazer com ele.");
  };

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(montarHtml(site));
      setAviso("Código do site copiado.");
    } catch {
      setAviso("Não deu para copiar aqui. Use o botão de baixar.");
    }
  };

  return (
    <div className="space-y-4">
      <section className="space-y-2 rounded-2xl border border-neutral-200 bg-white p-4">
        <h2 className="font-semibold">Antes de usar, confira</h2>
        <ul className="space-y-1.5">
          {itens.map((i) => (
            <li key={i.t} className="flex items-start gap-2 text-sm">
              {i.ok ? <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" /> : <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />}
              <span className={i.ok ? "text-neutral-700" : "text-neutral-900"}>{i.t}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3 rounded-2xl border border-neutral-200 bg-white p-4">
        <h2 className="font-semibold">Levar o site com você</h2>
        <button onClick={baixar} className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-neutral-900 font-medium text-lime-300">
          <Download className="h-5 w-5" /> Baixar o site (arquivo .html)
        </button>
        <button onClick={copiar} className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-neutral-300 font-medium">
          <Copy className="h-5 w-5" /> Copiar o código do site
        </button>
        {wpp && (
          <a href={wpp} target="_blank" rel="noreferrer" className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-neutral-300 font-medium">
            <MessageCircle className="h-5 w-5" /> Testar o botão de WhatsApp
          </a>
        )}
        {aviso && <p className="text-sm text-green-700">{aviso}</p>}
      </section>

      <section className="space-y-1 rounded-2xl bg-amber-50 p-4 text-sm text-amber-900">
        <p className="font-semibold">Importante: este sistema não coloca o site no ar</p>
        <p>Aqui você cria, ajusta e baixa o site. Para ele ter um endereço na internet (como www.seunegocio.com.br), é preciso enviar o arquivo baixado para um serviço de hospedagem, e isso é feito fora daqui. Quem cuida do seu domínio ou um profissional de confiança consegue fazer em poucos minutos.</p>
        <p>Os textos são montados a partir de modelos por tipo de negócio e das suas respostas. Não é uma I.A. escrevendo: leia tudo e ajuste com a sua cara.</p>
      </section>
    </div>
  );
}
