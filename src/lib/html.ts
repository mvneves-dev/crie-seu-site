import type { Site } from "./tipos";
import { paleta } from "./gerador";

const esc = (t: string) =>
  t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function linkWpp(numero: string, msg: string) {
  let d = numero.replace(/\D/g, "");
  if (d.length < 10) return "";
  if (!(d.startsWith("55") && d.length >= 12)) d = "55" + d;
  return `https://wa.me/${d}?text=${encodeURIComponent(msg)}`;
}

export const depoimentosReais = (s: Site) =>
  s.conteudo.depoimentos.filter((d) => d.texto.trim() && !d.texto.includes("[Exemplo]"));

export function montarHtml(s: Site): string {
  const c = s.conteudo;
  const p = paleta(s.cor);
  const link = linkWpp(s.whatsapp, `Olá! Vim pelo site da ${s.nome_negocio} e quero saber mais.`) || "#contato";
  const dep = depoimentosReais(s);
  const botao = (t: string) => `<a class="btn" href="${esc(link)}" target="_blank" rel="noopener">${esc(t)}</a>`;

  const css = `
*{box-sizing:border-box;margin:0}body{font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#1f2937;line-height:1.6}
.w{max-width:960px;margin:0 auto;padding:0 20px}section{padding:56px 0}
.hero{background:${p.escuro};color:#fff;padding:72px 0 80px}.hero .tag{color:${p.cor};font-weight:700;letter-spacing:.08em;text-transform:uppercase;font-size:13px}
h1{font-size:clamp(28px,6vw,46px);line-height:1.15;margin:12px 0 16px}h2{font-size:clamp(22px,4vw,30px);margin-bottom:24px}
.hero p{font-size:18px;opacity:.85;max-width:640px;margin-bottom:28px}
.btn{display:inline-block;background:${p.cor};color:#fff;text-decoration:none;font-weight:700;padding:15px 28px;border-radius:999px;min-height:48px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px}
.card{border:1px solid #e5e7eb;border-radius:16px;padding:22px;background:#fff}.card h3{margin-bottom:6px;font-size:18px}
.alt{background:#f9fafb}.num{display:inline-flex;width:34px;height:34px;border-radius:50%;background:${p.cor};color:#fff;align-items:center;justify-content:center;font-weight:700;margin-bottom:10px}
details{border:1px solid #e5e7eb;border-radius:12px;padding:14px 18px;margin-bottom:10px;background:#fff}summary{font-weight:600;cursor:pointer}details p{margin-top:8px}
.fim{background:${p.escuro};color:#fff;text-align:center}.fim h2{max-width:620px;margin:0 auto 24px}
footer{padding:24px 0;text-align:center;font-size:14px;color:#6b7280}
.fl{position:fixed;right:16px;bottom:16px;background:#25d366;color:#fff;text-decoration:none;font-weight:700;padding:14px 20px;border-radius:999px;box-shadow:0 4px 14px rgba(0,0,0,.25)}`;

  return `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(s.nome_negocio)}${s.cidade ? " | " + esc(s.cidade) : ""}</title>
<meta name="description" content="${esc(c.subtitulo)}"><style>${css}</style></head><body>
<header class="hero"><div class="w"><div class="tag">${esc(s.nome_negocio)}${s.cidade ? " · " + esc(s.cidade) : ""}</div>
<h1>${esc(c.titulo)}</h1><p>${esc(c.subtitulo)}</p>${botao(c.botao)}</div></header>
<section><div class="w"><h2>Por que escolher a ${esc(s.nome_negocio)}</h2><div class="grid">
${c.beneficios.map((b) => `<div class="card"><h3>${esc(b.titulo)}</h3><p>${esc(b.texto)}</p></div>`).join("")}</div></div></section>
<section class="alt"><div class="w"><h2>Quem somos</h2><p>${esc(c.sobre)}</p></div></section>
<section><div class="w"><h2>Como funciona</h2><div class="grid">
${c.passos.map((b, i) => `<div class="card"><div class="num">${i + 1}</div><h3>${esc(b.titulo)}</h3><p>${esc(b.texto)}</p></div>`).join("")}</div></div></section>
${dep.length ? `<section class="alt"><div class="w"><h2>O que dizem nossos clientes</h2><div class="grid">${dep.map((d) => `<div class="card"><p>“${esc(d.texto)}”</p><p><strong>${esc(d.nome)}</strong></p></div>`).join("")}</div></div></section>` : ""}
<section><div class="w"><h2>Perguntas frequentes</h2>
${c.faq.map((f) => `<details><summary>${esc(f.p)}</summary><p>${esc(f.r)}</p></details>`).join("")}</div></section>
<section class="fim" id="contato"><div class="w"><h2>${esc(c.chamadaFinal)}</h2>${botao(c.botao)}</div></section>
<footer>© ${new Date().getFullYear()} ${esc(s.nome_negocio)}${s.cidade ? " · " + esc(s.cidade) : ""}</footer>
${link !== "#contato" ? `<a class="fl" href="${esc(link)}" target="_blank" rel="noopener">WhatsApp</a>` : ""}
</body></html>`;
}
