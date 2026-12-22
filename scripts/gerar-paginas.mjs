// Gera uma página própria para cada imóvel ativo da planilha:
//   /imovel/<nome-do-imovel>-<codigo>/index.html
// e também o sitemap.xml e o robots.txt.
// Roda no GitHub Actions (.github/workflows/paginas.yml). Não precisa de nada instalado.
//
// Teste local:  PLANILHA_CSV=arquivo.csv SAIDA=_site node scripts/gerar-paginas.mjs

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gerarArtigos } from './artigos-layout.mjs';
import { codigoDownload, ICO_DL } from './download.mjs';
import { carteiraDe } from './simuladores-extra.mjs';
const ICO_INV = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V14M9 20v-8M14 20v-6M19 20V9M4 10l5-4 4 3 7-6M16 3h4v4"/></svg>';
const ICO_PL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21V4M3 7h17M6 4l10 3M17 7v5M15 12h4v3h-4zM3 21h8"/></svg>';
const DOWN = codigoDownload(fs.readFileSync(process.env.SITE_INDEX || 'index.html', 'utf8').replace(/\r/g, ''));

const SITE = 'https://arturconstante.com';
const PLANILHA_ID = '1aDVzqU9Y0TnDg-3-fZcvMtgu8Oh4qKIlm237MpFMYDQ';
const ABA = 'Imoveis';
const WHATS = '5521983315202';
const SAIDA = process.env.SAIDA || '_site';

// ---------- utilidades ----------
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = t => { const d = String(t || '').replace(/[^\d]/g, ''); return d ? +d : 0; };
const brl = n => 'R$ ' + Math.round(n).toLocaleString('pt-BR');
const sim = v => /^(sim|s|yes|x|1|true)$/i.test(String(v || '').trim());
// selos de perfil: só aparecem com regras_verificadas = sim (convenção e regimento do condomínio conferidos)
const perfisDe = o => {
  if (!/^(sim|s|x|1|true|ok|verificad[oa]s?)$/i.test(String(o.regras_verificadas || o.regras_condominio || o.condominio_verificado || '').trim())) return [];
  const out = new Set();
  String(o.perfil || o.perfil_imovel || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[;,/\n|+]+|\s+e\s+/).forEach(p => {
    p = p.trim(); const k = /resid|morad|morar/.test(p) ? 'residencial' : /invest|renda|aluguel/.test(p) ? 'investimento' : /tempor|short|airbnb|curta/.test(p) ? 'temporada' : '';
    if (k) out.add(k); });
  return ['residencial', 'investimento', 'temporada'].filter(k => out.has(k));
};
const ROT_SELO = { residencial: 'Residencial', investimento: 'Investimento', temporada: 'Locação por temporada' };
const ICO_SELO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>';
const slug = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const urlDoImovel = o => `/imovel/${slug(o.nome)}-${String(o.codigo).toLowerCase()}/`;

function csv(t) {
  const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(f); f = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && t[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; }
    else f += c;
  }
  if (f !== '' || row.length) { row.push(f); rows.push(row); }
  return rows;
}

function paraObjetos(rows) {
  const h = rows[0].map(x => x.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '_'));
  if (!h.includes('codigo') || !h.includes('nome')) throw new Error('A planilha não tem as colunas codigo e nome (veio a página de login?)');
  return rows.slice(1).map(r => { const o = {}; h.forEach((k, i) => { o[k] = (r[i] || '').trim(); }); return o; })
    .filter(o => o.nome && o.codigo);
}

// mesmo conversor de links do site (Drive, Dropbox ou link direto)
function linkFoto(u, w = 1600) {
  u = String(u || '').trim(); if (!u) return '';
  const m = u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=|thumbnail\?id=)([\w-]{20,})/) || u.match(/docs\.google\.com\/uc\?(?:export=\w+&)?id=([\w-]{20,})/);
  if (m) return `https://lh3.googleusercontent.com/d/${m[1]}=w${w}`;
  if (/dropbox\.com\//.test(u)) return u.replace(/[?&]dl=0/, '').replace(/\?$/, '') + (u.includes('?') && !/dl=0/.test(u) ? '&' : '?') + 'raw=1';
  return /^https:\/\//.test(u) ? u : '';
}

function faixa(a, b, un) {
  if (!a) return '';
  return b > a ? `${a} a ${b}${un}` : `${a}${un}`;
}

function etiquetas(o) {
  const semSS = /^\s*n(ao|ão|o)?\s*$/i.test(o.short_stay || '');
  const tags = [], descs = [];
  String(o.diferenciais || '').split(/[;\n•|]+/).forEach(p => {
    p = p.replace(/^[\s\-–—*·]+/, '').trim(); if (!p) return;
    if (p.length > 40 && /[.!?…]\s|[.!?…]$/.test(p)) { descs.push(p); return; }
    p.split(/\s*,\s*/).forEach(x => {
      x = x.replace(/[.\s]+$/, '').trim(); if (!x) return;
      if (x.length > 40) { descs.push(x); return; }
      x = x.charAt(0).toUpperCase() + x.slice(1);
      if (semSS && /short\s*stay|temporada|airbnb/i.test(x)) return;
      if (!tags.some(t => t.toLowerCase() === x.toLowerCase())) tags.push(x);
    });
  });
  if (sim(o.administracao)) tags.unshift('Obra por administração');
  return { tags, descs };
}

// ---------- partes iguais às do site (topo e rodapé) ----------
const WM = '<div class="wm" aria-hidden="true"><span class="wm-ac"><i>A</i><i>C</i></span><span class="wm-sep"></span><span class="wm-tx">Artur Constante<small>Corretor de Imóveis</small><em>CRECI/RJ 58.783</em></span></div>';

const TOPO = `<nav id="nav" class="solid">
  <button type="button" class="nv-tg" id="nvTg" aria-label="Abrir menu" aria-expanded="false" aria-controls="nvMenu"><span></span><span></span><span></span></button>
  <div class="nv-menu" id="nvMenu">
    <a href="/quemsoueu/">Quem sou eu</a>
    <a href="/#oportunidades">Imóveis</a>
    <a href="/artigos/">Artigos</a>
    <a href="/duvidas/">Dúvidas</a>
    <a class="nv-cta" href="/#analise">Fazer minha análise</a>
    <div class="nv-mais"><button type="button" class="nv-mb" id="nvMais" aria-label="Simuladores" aria-haspopup="true" aria-expanded="false" aria-controls="nvMaisL"><span></span><span></span><span></span></button><div class="nv-ml" id="nvMaisL"><a href="/financiamento/"><b>Central de financiamento</b><small>Parcela, entrada, ITBI e compra na planta</small></a><a href="/investidor/"><b>Investimento imobiliário</b><small>Rentabilidade, retorno e temporada</small></a></div></div>
  </div>
  <a class="brand-lock" href="/" aria-label="Artur Constante, Corretor de Imóveis, CRECI/RJ 58.783"><span class="brand-ac" aria-hidden="true"><i>A</i><i>C</i></span><span class="brand-sep" aria-hidden="true"></span><div class="brand">Artur Constante<small>Corretor de Imóveis</small><em class="brand-creci">CRECI/RJ 58.783</em></div></a>
</nav>`;

// O rodapé vem do próprio index.html do site, para ficar sempre igual ao dele.
function rodapeDoSite() {
  let html = '';
  try { html = fs.readFileSync(process.env.SITE_INDEX || 'index.html', 'utf8'); } catch (e) {}
  const m = html.match(/<footer class="ft">[\s\S]*?<\/footer>/);
  if (!m) return `<footer class="ft"><div class="ft-info"><div><b>Artur Constante</b><br>Corretor de Imóveis · CRECI/RJ: 58.783</div></div></footer>`;
  return m[0]
    .replace(/href="#([^"]*)"/g, (x, h) => `href="/#${h || 'privacidade'}"`)
    .replace(/<span id="y"><\/span>/, String(new Date().getFullYear()))
    .replace(/ · \*Tempos estimados, variam conforme trânsito\./, ' ·');
}
const RODAPE = rodapeDoSite();

// Pixels + consentimento LGPD: o bloco inteiro vem do index.html do site (IDs em
// window.AC_PIXELS, banner de cookies, política de privacidade e eventos automáticos),
// para as páginas geradas medirem igual à home e qualquer ajuste valer para todas.
function pixelsDoSite() {
  let html = '';
  try { html = fs.readFileSync(process.env.SITE_INDEX || 'index.html', 'utf8').replace(/\r/g, ''); } catch (e) {}
  const a = html.indexOf('<!-- ===================== PIXELS');
  const b = a < 0 ? -1 : html.indexOf('<footer class="ft">', a);
  if (a < 0 || b < 0) { console.warn('Aviso: não achei o bloco de pixels no index.html; as páginas saem sem medição.'); return ''; }
  return html.slice(a, b).trim();
}
const PIXELS = pixelsDoSite();

const CSS = `
.selos-pg{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;margin:14px 0 4px}.selos-pg small{font-size:12px;color:#b9c2cf}
.selo{display:inline-flex;align-items:center;gap:5px;padding:5px 11px 5px 8px;border-radius:99px;font:700 11px/1.2 var(--sans);letter-spacing:.06em;text-transform:uppercase;border:1px solid}
.selo svg{width:13px;height:13px;flex:none;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.selo-residencial{color:#24507f;background:#eef3f9;border-color:#c9d7e8}.selo-investimento{color:#7a5a1f;background:#fbf4e6;border-color:#e6d2a6}.selo-temporada{color:#0e5a63;background:#e8f4f3;border-color:#b9dcd8}
.ss-pendente{margin:0 0 12px;padding:12px 14px;border-radius:10px;background:#fff8e8;border:1px solid #ecd9a8;color:#5c4a1c;font-size:13px;line-height:1.5}
:root{--gold:#c9a66b;--gold-2:#e6c887;--ink:#0b0d10;--navy:#0e1a2b;--paper:#f4efe6;--cream:#f6f1ea;--line:#e6dfd3;--txt:#1b2432;--mut:#6c6f76;
  --serif:'Cormorant Garamond',Georgia,serif;--sans:'Inter',system-ui,-apple-system,'Segoe UI',sans-serif}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--cream);color:var(--txt);font-family:var(--sans);font-weight:400;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:hidden}
a{color:inherit}
.wrap{width:min(1200px,100% - 11vw);margin:0 auto}
/* topo (igual ao site) */
#nav{position:fixed;inset:0 0 auto 0;z-index:50;display:flex;justify-content:space-between;align-items:center;padding:18px max(5.5vw,calc((100% - 1320px) / 2));background:rgba(11,13,16,.92);backdrop-filter:blur(10px);color:var(--paper)}
.brand-lock{display:flex;align-items:center;gap:16px;text-decoration:none;color:inherit}
.brand-ac{display:flex;align-items:baseline;font-family:var(--serif);font-weight:400;font-size:50px;line-height:1;color:var(--gold)}
.brand-ac i{font-style:normal}.brand-ac i+i{margin-left:-.16em}
.brand-sep{width:1px;align-self:stretch;margin:4px 0;background:linear-gradient(180deg,transparent,var(--gold) 20%,var(--gold) 80%,transparent)}
.brand{font-family:var(--serif);font-size:22px;font-weight:600;letter-spacing:.04em;line-height:1.1}
.brand small{display:block;font-family:var(--sans);font-size:9px;letter-spacing:.32em;color:var(--gold);text-transform:uppercase;font-weight:500;margin-top:4px}
.brand-creci{display:inline-block;font-style:normal;font-family:var(--sans);font-size:10px;letter-spacing:.16em;color:var(--navy);background:var(--gold);font-weight:700;margin-top:7px;padding:3px 9px;border-radius:3px}
.nv-menu{display:flex;align-items:center;gap:6px;margin-left:auto}
.nv-menu a{color:#e9e4da;text-decoration:none;font-size:13.5px;font-weight:500;padding:10px 12px;border-radius:6px;transition:color .2s}
.nv-menu a:hover{color:var(--gold-2)}
.nv-menu a.nv-cta{margin-left:14px;background:var(--gold);color:var(--navy);padding:11px 18px;font-weight:600;font-size:13px}
.nv-menu a.nv-cta:hover{background:var(--gold-2);color:var(--navy)}
/* botão de simuladores ao lado de "Fazer minha análise" */
.nv-mais{position:relative;margin-left:10px}
.nv-mb{width:44px;height:44px;border:1px solid rgba(201,166,107,.55);border-radius:8px;background:rgba(11,13,16,.35);cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;transition:border-color .2s,background .2s}
.nv-mb span{display:block;width:18px;height:2px;background:#e6c887;border-radius:2px;transition:transform .25s,opacity .25s}
.nv-mb:hover,.nv-mais.on .nv-mb{border-color:#e6c887;background:rgba(201,166,107,.12)}.nv-mb:focus-visible{outline:2px solid #e6c887;outline-offset:2px}
.nv-mais.on .nv-mb span:nth-child(1){transform:translateY(7px) rotate(45deg)}.nv-mais.on .nv-mb span:nth-child(2){opacity:0}.nv-mais.on .nv-mb span:nth-child(3){transform:translateY(-7px) rotate(-45deg)}
.nv-ml{display:none;position:absolute;right:0;top:calc(100% + 12px);min-width:290px;padding:8px;background:#0b0d10;border:1px solid rgba(201,166,107,.35);border-radius:12px;box-shadow:0 22px 44px -14px rgba(0,0,0,.65);z-index:80}
.nv-mais.on .nv-ml{display:block}
.nv-menu .nv-ml a{display:block;padding:12px 14px;border-radius:8px;color:#e9e4da;text-decoration:none;border:0}
.nv-menu .nv-ml a:hover{background:rgba(201,166,107,.1)}.nv-ml b{display:block;font-size:14px;font-weight:600;color:#fff}.nv-ml small{display:block;font-size:12px;font-weight:400;color:#9aa3ae;margin-top:3px}
@media(max-width:980px){.nv-menu .nv-cta{order:2}.nv-mais{order:1;margin:0}.nv-mb{display:none}.nv-ml{display:block;position:static;min-width:0;padding:0;background:none;border:0;box-shadow:none}.nv-menu .nv-ml a{padding:14px 4px;border-bottom:1px solid rgba(255,255,255,.07);border-radius:0}.nv-ml b{font-size:16px;font-weight:500;color:#e9e4da}.nv-ml small{display:none}}
.nv-tg{display:none;width:44px;height:44px;border:1px solid rgba(201,166,107,.45);border-radius:8px;background:rgba(11,13,16,.35);cursor:pointer;flex-direction:column;align-items:center;justify-content:center;gap:5px}
.nv-tg span{display:block;width:20px;height:2px;background:var(--gold-2);border-radius:2px;transition:transform .25s,opacity .25s}
nav.nv-open .nv-tg span:nth-child(1){transform:translateY(7px) rotate(45deg)}nav.nv-open .nv-tg span:nth-child(2){opacity:0}nav.nv-open .nv-tg span:nth-child(3){transform:translateY(-7px) rotate(-45deg)}
@media(min-width:981px){nav .brand-lock{order:-1}}
@media(max-width:980px){
  .nv-tg{display:flex}
  .nv-menu{display:none;position:absolute;left:0;right:0;top:100%;margin:0;padding:10px max(5.5vw,16px) 18px;border-bottom:1px solid rgba(201,166,107,.3);background:var(--ink);flex-direction:column;align-items:stretch;gap:2px}
  nav.nv-open .nv-menu{display:flex}
  .nv-menu a{font-size:16px;padding:14px 4px;border-bottom:1px solid rgba(255,255,255,.07);border-radius:0}
  .nv-menu a.nv-cta{margin:14px 0 0;padding:15px;font-size:15px;text-align:center;border:0;border-radius:6px}
}
@media(max-width:600px){#nav{padding:12px 16px}.brand-lock{gap:9px}.brand-ac{font-size:32px}.brand{font-size:16px;white-space:nowrap}.brand small{font-size:7.5px;letter-spacing:.2em}.brand-creci{font-size:8.5px;padding:2px 7px;margin-top:5px}}
/* cabeçalho do imóvel */
.hero{background:radial-gradient(ellipse at 85% 0%,rgba(201,166,107,.14),transparent 55%),linear-gradient(180deg,var(--ink) 0%,var(--navy) 100%);color:var(--paper);padding:132px 0 34px}
@media(max-width:600px){.hero{padding-top:96px}}
.mig{font-size:12px;letter-spacing:.06em;color:#9aa3ae;margin-bottom:16px}.mig a{text-decoration:none;border-bottom:1px solid rgba(201,166,107,.3)}.mig a:hover{color:var(--gold-2)}
.eyebrow{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}
.bd{display:inline-block;font-size:10.5px;letter-spacing:.18em;text-transform:uppercase;font-weight:600;padding:5px 11px;border-radius:99px;border:1px solid rgba(201,166,107,.5);color:var(--gold-2)}
.bd.ouro{background:var(--gold);border-color:var(--gold);color:var(--navy)}
h1{font-family:var(--serif);font-weight:500;font-size:clamp(34px,4.6vw,58px);line-height:1.05;letter-spacing:-.005em;color:#fff}
.sub{margin-top:10px;color:#c3c9d2;font-size:15px}
.preco-topo{margin-top:16px;font-family:var(--serif);font-size:28px;color:var(--gold-2)}
.preco-topo small{font-family:var(--sans);font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#9aa3ae;margin-right:8px}
/* galeria com setas */
.gal{position:relative;margin-top:26px}
.gal-vp{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;border-radius:16px;scrollbar-width:none;background:#14202f;box-shadow:0 24px 60px -24px rgba(0,0,0,.6)}
.gal-vp::-webkit-scrollbar{display:none}
.gal-sl{position:relative;flex:0 0 100%;scroll-snap-align:start;aspect-ratio:16/9;overflow:hidden}
.gal-sl img{width:100%;height:100%;object-fit:cover;display:block}
@media(max-width:700px){.gal-sl{aspect-ratio:4/3}}
@media(min-width:701px){.gal-sl{aspect-ratio:auto;height:min(64vh,640px)}}
.gal-seta{position:absolute;top:50%;transform:translateY(-50%);z-index:3;width:54px;height:54px;border-radius:50%;border:0;background:rgba(255,255,255,.94);color:var(--navy);display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.35);transition:transform .2s,background .2s}
.gal-seta:hover{background:var(--gold-2);transform:translateY(-50%) scale(1.06)}
.gal-seta:focus-visible{outline:3px solid var(--gold-2);outline-offset:3px}
.gal-seta svg{width:24px;height:24px}
.gal-seta.ant{left:16px}.gal-seta.prox{right:16px}
@media(max-width:600px){.gal-seta{width:44px;height:44px}.gal-seta.ant{left:10px}.gal-seta.prox{right:10px}}
.gal-cont{position:absolute;right:16px;bottom:16px;z-index:3;background:rgba(11,13,16,.72);color:#fff;font-size:12.5px;font-weight:600;letter-spacing:.06em;padding:6px 12px;border-radius:99px}
.gal-dica{position:absolute;left:50%;top:16px;transform:translateX(-50%);z-index:3;background:rgba(11,13,16,.72);color:#fff;font-size:12px;padding:6px 14px;border-radius:99px;white-space:nowrap;transition:opacity .5s}
.gal-dica.some{opacity:0;pointer-events:none}
.gal-mini{display:flex;gap:10px;margin-top:12px;overflow-x:auto;padding-bottom:4px;scrollbar-width:none}
.gal-mini::-webkit-scrollbar{display:none}
.gal-mini button{flex:0 0 auto;width:92px;height:62px;border-radius:8px;overflow:hidden;border:2px solid transparent;padding:0;cursor:pointer;opacity:.55;background:#14202f;transition:opacity .2s,border-color .2s}
.gal-mini button img{width:100%;height:100%;object-fit:cover;display:block}
.gal-mini button.on{opacity:1;border-color:var(--gold)}
.gal-mini button:hover{opacity:.9}
@media(max-width:600px){.gal-mini button{width:64px;height:46px}}
.vazia{margin-top:26px;aspect-ratio:16/7;border-radius:16px;background:linear-gradient(135deg,#16253b,#2a3f5f);display:flex;align-items:center;justify-content:center;color:#cfd8e3;font-size:15px}
/* marca d'água (igual ao site) */
.wm{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;align-items:center;gap:12px;color:#fff;opacity:.62;pointer-events:none;z-index:1;text-shadow:0 1px 8px rgba(0,0,0,.35);white-space:nowrap}
.wm-ac{display:flex;align-items:baseline;font-family:var(--serif);font-size:54px;line-height:1}.wm-ac i{font-style:normal}.wm-ac i+i{margin-left:-.16em}
.wm-sep{width:1.5px;height:56px;background:#fff}
.wm-tx{display:flex;flex-direction:column;font-family:var(--serif);font-size:26px;line-height:1.1}
.wm-tx small{font-family:var(--sans);font-size:9.5px;letter-spacing:.32em;text-transform:uppercase;margin-top:5px}
.wm-tx em{font-style:normal;font-family:var(--sans);font-size:9.5px;letter-spacing:.2em;margin-top:6px;padding:3px 8px;border:1px solid #fff;border-radius:3px;align-self:flex-start}
@media(max-width:600px){.gal-sl .wm{transform:translate(-50%,-50%) scale(.62)}}
/* conteúdo */
.corpo{padding:44px 0 70px}
.cols{display:grid;gap:24px;grid-template-columns:minmax(0,1fr)}@media(min-width:960px){.cols{grid-template-columns:1.55fr 1fr;align-items:start}}
.box{background:#fff;border:1px solid var(--line);border-radius:14px;padding:24px 26px}
.box+.box{margin-top:20px}
.box h2{font-family:var(--serif);font-weight:600;font-size:26px;line-height:1.15;color:var(--navy);margin-bottom:12px}
.box p{color:#3a4350;font-size:15px}
.olho{font-size:10px;letter-spacing:.3em;text-transform:uppercase;color:#8a8273;font-weight:600;margin-bottom:10px}
.tags{display:flex;flex-wrap:wrap;gap:8px}.tags span{background:var(--cream);border:1px solid var(--line);border-radius:99px;padding:6px 13px;font-size:13px;color:var(--txt)}
.cta-box{background:linear-gradient(135deg,var(--navy),#16253b);border:0;color:var(--paper)}
.cta-box h2{color:#fff}.cta-box p{color:#c3c9d2}
.bt{display:flex;align-items:center;justify-content:center;gap:10px;text-align:center;text-decoration:none;font-weight:600;font-size:14px;border-radius:8px;padding:14px 16px;margin-top:12px;transition:filter .2s,background .2s}
.bt:hover{filter:brightness(1.06)}
.bt.ouro{background:var(--gold);color:var(--navy)}.bt.ouro:hover{background:var(--gold-2)}
.bt.wa{background:#1f8a5b;color:#fff}.bt.wa svg{width:18px;height:18px}
.bt.borda{border:1px solid var(--line);color:var(--navy);background:#fff}.bt.borda:hover{border-color:var(--gold)}
.cta-box .bt.ouro{display:inline-flex;padding:13px 22px;margin-top:16px}
.ficha .preco{font-family:var(--serif);font-weight:600;font-size:40px;line-height:1.05;color:var(--navy)}
.ficha .preco small{display:block;font-family:var(--sans);font-size:13px;font-weight:400;color:var(--mut);margin-top:4px}
dl{display:grid;grid-template-columns:auto 1fr;gap:9px 18px;margin:18px 0 6px;padding-top:16px;border-top:1px solid var(--line)}dt{color:var(--mut);font-size:13.5px}dd{font-weight:600;font-size:13.5px;color:var(--txt)}
.aviso{font-size:11.5px;color:var(--mut);margin-top:14px;line-height:1.5}
@media(min-width:960px){.ficha{position:sticky;top:120px}}
/* simulações */
.simul{margin-top:20px;scroll-margin-top:110px}
.simul-hd{background:linear-gradient(135deg,var(--navy),#16253b);color:var(--paper);border-radius:14px 14px 0 0;padding:24px 26px}
.simul-hd .olho{color:var(--gold)}.simul-hd h2{font-family:var(--serif);font-weight:600;font-size:28px;color:#fff;line-height:1.15;margin-bottom:8px}.simul-hd p{color:#c3c9d2;font-size:14.5px}
.simul>div:not(.simul-hd){background:#fff;border:1px solid var(--line);border-top:0;padding:4px 22px}
.simul>div:empty{display:none}
.simul>div:last-child{border-radius:0 0 14px 14px;padding-bottom:20px}
.simul .im-box{margin:18px 0}
.simul+.cta-box{margin-top:20px}
.simul .pl-hd{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
@media(max-width:600px){.simul>div:not(.simul-hd){padding:2px 10px}.simul-hd{padding:20px 18px}.simul-hd h2{font-size:24px}}
/* outros imóveis */
.mais{margin-top:54px}
.mais-top{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap;margin-bottom:18px}
.mais h2{font-family:var(--serif);font-weight:600;font-size:30px;color:var(--navy);line-height:1.1}
.mais-todos{font-size:13.5px;font-weight:600;color:var(--navy);text-decoration:none;border-bottom:1px solid var(--gold);padding-bottom:2px}
.cards{display:grid;gap:18px;grid-template-columns:repeat(3,minmax(0,1fr))}@media(max-width:860px){.cards{grid-template-columns:1fr}}
.card{display:block;text-decoration:none;background:#fff;border:1px solid var(--line);border-radius:14px;overflow:hidden;transition:transform .25s,box-shadow .25s}
.card:hover{transform:translateY(-3px);box-shadow:0 16px 34px -18px rgba(14,26,43,.35)}
.card .ph{position:relative;aspect-ratio:16/10;background:linear-gradient(135deg,#16253b,#2a3f5f);overflow:hidden}
.card .ph img{width:100%;height:100%;object-fit:cover;display:block}
.card .ph .wm{transform:translate(-50%,-50%) scale(.42)}
.card .tx{padding:14px 16px 16px}
.card b{display:block;font-family:var(--serif);font-size:21px;font-weight:600;color:var(--navy);line-height:1.15}
.card span{display:block;font-size:12.5px;color:var(--mut);margin-top:3px}
.card em{display:block;font-style:normal;font-weight:600;color:var(--txt);margin-top:8px;font-size:14px}
/* barra fixa no celular */
.barra{display:none}
@media(max-width:959px){.barra{display:flex;gap:10px;position:fixed;left:0;right:0;bottom:0;z-index:40;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:rgba(11,13,16,.94);backdrop-filter:blur(8px)}.barra .bt{flex:1;margin:0;padding:13px 10px;font-size:13.5px}body{padding-bottom:72px}}
/* rodapé (igual ao site) */
footer.ft{display:grid;gap:20px;padding:54px max(5.5vw,calc((100% - 1320px) / 2)) 28px;background:radial-gradient(ellipse at 15% 0%,#14110b,#06070a 65%);color:#8d897e;font-size:12px;line-height:1.8}
.ft-info{display:flex;align-items:flex-start;gap:70px;flex-wrap:wrap}
.ft-ct{color:#b9b4a8;text-decoration:none;border-bottom:1px solid rgba(201,164,92,.3);transition:.2s}
.ft-ct:hover{color:var(--gold-2);border-color:var(--gold-2)}
.ft-info b{color:var(--paper);font-family:var(--serif);font-size:18px;font-weight:600}
.ft-fine{border-top:1px solid rgba(201,164,92,.18);padding-top:20px;font-size:10.5px;color:#6f6c63}
@media(max-width:820px){footer.ft{text-align:center;justify-items:center;line-height:2.3}.ft-info{justify-content:center;gap:24px}}
`;


// ---------- simulações: o mesmo código da ficha do site, tirado do index.html ----------
// Assim a página do imóvel calcula exatamente igual ao site, e qualquer ajuste no site vale aqui também.
function trecho(html, ini, fim) {
  const a = html.indexOf(ini); if (a < 0) return '';
  const b = html.indexOf(fim, a + ini.length); if (b < 0) return '';
  return html.slice(a, b);
}
function cssDasFichas(css) {
  // fica só com as regras da ficha (simulador, custos, planta, short stay, aviso)
  const quer = /\.im-|#im[A-Z]|\.pl-|\.fluxo|aviso-sim|\.ss-|jur-min|\.cbx-/;
  let out = '', i = 0;
  while (i < css.length) {
    const ab = css.indexOf('{', i); if (ab < 0) break;
    const sel = css.slice(i, ab).trim();
    let prof = 1, j = ab + 1;
    while (j < css.length && prof) { if (css[j] === '{') prof++; else if (css[j] === '}') prof--; j++; }
    const corpo = css.slice(ab + 1, j - 1);
    if (/^@media/.test(sel)) { const dentro = cssDasFichas(corpo); if (dentro) out += sel + '{' + dentro + '}\n'; }
    else if (!sel.startsWith('@') && quer.test(sel)) out += sel + '{' + corpo + '}\n';
    i = j;
  }
  return out;
}
function kitDoSite() {
  let html = '';
  try { html = fs.readFileSync(process.env.SITE_INDEX || 'index.html', 'utf8').replace(/\r/g, ''); } catch (e) { return null; }
  const partes = [
    trecho(html, 'window.PLANTA_SINAL=', '</script>'),
    trecho(html, '/* juros: piso de 9% ao ano', '/* ---------- lê os dados do card'),
    trecho(html, 'function plantaFicha(', '/* ---------- seções da ficha minimizadas'),
    trecho(html, '/* ---------- obra por administração', '/* ---------- PDF do imóvel'),
  ];
  if (partes.some(p => !p)) { console.warn('Aviso: não achei o código das simulações no index.html; as páginas saem sem simulação.'); return null; }
  const js = '/* Gerado a partir do index.html do site. Não edite aqui. */\n(function(){\n' +
    'function fechar(){}\nwindow.abrirAnalise=function(){ location.href="/#analise"; };\nwindow.__abrirArtigo=function(){ window.open("/artigos/compra-na-planta/","_blank","noopener"); };\n' +
    partes.map(t => t.replace(/<\/script>[\s\S]*?<script[^>]*>/g, '\n').replace(/\(function\(\)\{\s*'use strict';\s*\n/g, '')).join('\n') +
    '\nwindow.__ficha={simulador:simulador,calculadora:calculadora,plantaFicha:plantaFicha,shortStay:shortStay};\n})();\n';
  const css = cssDasFichas([...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(m => m[1].replace(/\/\*[\s\S]*?\*\//g, '')).join('\n'));
  return { js, css };
}
const KIT = kitDoSite();

const SETA_E = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>';
const SETA_D = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
const ICO_WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.2-.2-.4-.3z"/></svg>';

// script da página: galeria com setas, miniaturas, teclado e deslize; menu do celular
const JS = `
(function(){
  var nv=document.getElementById('nav'),tg=document.getElementById('nvTg');
  if(tg) tg.onclick=function(){ var a=nv.classList.toggle('nv-open'); tg.setAttribute('aria-expanded',a); };
  (function(){ var w=document.querySelector('.nv-mais'), b=document.getElementById('nvMais'); if(!w||!b) return; function set(o){ w.classList.toggle('on',o); b.setAttribute('aria-expanded',o); } b.addEventListener('click',function(e){ e.stopPropagation(); set(!w.classList.contains('on')); }); document.addEventListener('click',function(e){ if(!w.contains(e.target)) set(false); }); document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&w.classList.contains('on')){ set(false); b.focus(); } }); })();
  var g=document.querySelector('.gal'); if(!g) return;
  var vp=g.querySelector('.gal-vp'), sl=vp.children, n=sl.length, cont=g.querySelector('.gal-cont'), mini=document.querySelectorAll('.gal-mini button'), dica=g.querySelector('.gal-dica'), i=0;
  function ir(k){ i=(k+n)%n; vp.scrollTo({left:i*vp.clientWidth,behavior:'smooth'}); marcar(); }
  function marcar(){ if(cont) cont.textContent=(i+1)+' / '+n; for(var j=0;j<mini.length;j++){ mini[j].classList.toggle('on',j===i); } var mb=mini[i]; if(mb){ var mc=mb.parentNode, l=mb.offsetLeft-mc.offsetLeft; if(l<mc.scrollLeft) mc.scrollLeft=l-8; else if(l+mb.offsetWidth>mc.scrollLeft+mc.clientWidth) mc.scrollLeft=l+mb.offsetWidth-mc.clientWidth+8; } }
  function esconderDica(){ if(dica) dica.classList.add('some'); }
  var a=g.querySelector('.gal-seta.ant'), p=g.querySelector('.gal-seta.prox');
  if(a) a.onclick=function(){ esconderDica(); ir(i-1); };
  if(p) p.onclick=function(){ esconderDica(); ir(i+1); };
  for(var j=0;j<mini.length;j++){ (function(k){ mini[k].onclick=function(){ esconderDica(); ir(k); }; })(j); }
  var t; vp.addEventListener('scroll',function(){ clearTimeout(t); t=setTimeout(function(){ var k=Math.round(vp.scrollLeft/vp.clientWidth); if(k!==i){ i=k; marcar(); esconderDica(); } },80); },{passive:true});
  document.addEventListener('keydown',function(e){ if(e.target.closest&&e.target.closest('input,textarea')) return; var r=g.getBoundingClientRect(); if(r.bottom<0||r.top>innerHeight) return; if(e.key==='ArrowRight'){ esconderDica(); ir(i+1); } else if(e.key==='ArrowLeft'){ esconderDica(); ir(i-1); } });
  window.addEventListener('resize',function(){ vp.scrollLeft=i*vp.clientWidth; });
  if(dica) setTimeout(esconderDica,5000);
  marcar();
})();`;

function precoDe(o) {
  const preco = num(o.valor), precoMax = num(o.valor_max);
  return preco ? (precoMax > preco ? `A partir de ${brl(preco)}` : brl(preco)) : 'Preço sob consulta';
}

function cartao(o) {
  const capa = linkFoto(o.foto_capa, 800);
  const comWm = !/^\s*n/i.test(o.marca_dagua || '');
  return `<a class="card" href="${esc(urlDoImovel(o))}"><div class="ph">${capa ? `<img src="${esc(capa)}" alt="${esc(o.nome)}" loading="lazy">${comWm ? WM : ''}` : ''}</div>` +
    `<div class="tx"><b>${esc(o.nome)}</b><span>${esc([o.tipo, o.bairro].filter(Boolean).join(' · '))}</span><em>${esc(precoDe(o))}</em></div></a>`;
}

function parecidos(o, todos) {
  const outros = todos.filter(x => x.codigo !== o.codigo && x.foto_capa);
  const nota = x => (x.bairro && x.bairro === o.bairro ? 4 : 0) + (x.tipo === o.tipo ? 1 : 0) + (x.situacao === o.situacao ? 1 : 0) + (x.construtora && x.construtora === o.construtora ? 1 : 0);
  return outros.map(x => [nota(x), x]).sort((a, b) => b[0] - a[0] || String(a[1].codigo).localeCompare(String(b[1].codigo))).slice(0, 3).map(([, x]) => x);
}

// ---------- página de um imóvel ----------
function pagina(o, todos = []) {
  const url = SITE + urlDoImovel(o);
  const preco = num(o.valor), precoMax = num(o.valor_max);
  const area = num(o.area_m2), areaMax = num(o.area_max_m2);
  const qn = String(o.quartos || '').match(/\d+/g) || [];
  const q = qn.length ? +qn[0] : null, qMax = qn.length > 1 ? +qn[1] : 0;
  const quartos = q === null ? '' : (qMax > q ? `${q === 0 ? 'Studio' : q} a ${qMax} quartos` : (q === 0 ? 'Studio' : `${q} ${q === 1 ? 'quarto' : 'quartos'}`));
  const fotos = [o.foto_capa, ...String(o.fotos_extras || '').split(/[;\n,]+/)].map(u => linkFoto(u)).filter((u, i, a) => u && a.indexOf(u) === i);
  // capa de compartilhamento: primeira foto do imóvel; sem foto, imagem neutra do site (nunca a foto do Artur)
  const capaOG = fotos.length ? fotos[0].replace(/=w\d+$/, '=w1200') : SITE + '/assets/artigos/analise.jpg';
  const comWm = !/^\s*n/i.test(o.marca_dagua || '');
  const { tags, descs } = etiquetas(o);
  const perfis = perfisDe(o);
  const local = [o.bairro, 'Rio de Janeiro'].filter(Boolean).join(', ');
  const precoTxt = precoDe(o);
  const resumo = o.resumo || descs.join(' ');
  const titulo = `${o.nome}${o.bairro ? ' · ' + o.bairro : ''} | Artur Constante`;
  const descricao = [
    `${o.tipo || 'Imóvel'} ${o.situacao ? o.situacao.toLowerCase() + ' ' : ''}em ${local}`,
    quartos, area ? faixa(area, areaMax, ' m²') : '', precoTxt.toLowerCase()
  ].filter(Boolean).join(' · ') + '. Simule a parcela e a renda necessária.';
  const msgWhats = `Olá, Artur! Tenho interesse no ${o.nome}${o.bairro ? ' (' + o.bairro + ')' : ''}. Vi aqui: ${url}`;
  const linkWhats = `https://wa.me/${WHATS}?text=${encodeURIComponent(msgWhats)}`;
  const linkSimular = '#simulacao';
  const ehAdm = sim(o.administracao);
  const imJs = {
    codigo: o.codigo, nome: o.nome, preco, precoMax, ent: num(o.entrada), area, areaMax, quartos: o.quartos || '', tipo: o.tipo || '', bairro: o.bairro || '',
    status: o.situacao || '', entrega: o.entrega || '', arrec: o.arrecadacao || '', admin: ehAdm, shortStay: !/^\s*n/i.test(o.short_stay || ''), card: null, tags: []
  };
  const temSim = !!(KIT && preco);

  const dados = [
    ['Situação', o.situacao],
    ['Entrega', o.entrega],
    ['Área', area ? faixa(area, areaMax, ' m²') : ''],
    ['Quartos', quartos],
    ['Suítes', o.suites && o.suites !== '0' ? o.suites : ''],
    ['Banheiros', o.banheiros],
    ['Vagas', o.vagas && o.vagas !== '0' ? o.vagas : (o.vagas === '0' ? 'Sem vaga' : '')],
    ['Condomínio', num(o.condominio) ? brl(num(o.condominio)) : ''],
    ['IPTU', num(o.iptu) ? brl(num(o.iptu)) : ''],
    ['Construtora', o.construtora],
    ['Endereço', o.endereco],
  ].filter(([, v]) => v);

  const ld = {
    '@context': 'https://schema.org', '@type': 'RealEstateListing',
    name: o.nome, url, description: resumo || descricao, image: fotos.slice(0, 5),
    about: { '@type': 'Residence', name: o.nome, address: { '@type': 'PostalAddress', addressLocality: 'Rio de Janeiro', addressRegion: 'RJ', addressCountry: 'BR', ...(o.bairro ? { streetAddress: o.endereco || o.bairro } : {}) } },
    ...(preco ? { offers: { '@type': 'Offer', price: preco, priceCurrency: 'BRL', availability: 'https://schema.org/InStock' } } : {}),
    provider: { '@type': 'RealEstateAgent', name: 'Artur Constante', telephone: '+55 21 98331-5202', url: SITE }
  };

  const galeria = fotos.length ? `<div class="gal" aria-roledescription="carrossel" aria-label="Fotos do ${esc(o.nome)}">
      <div class="gal-vp">${fotos.map((f, i) => `<div class="gal-sl"><img src="${esc(f)}" alt="${esc(o.nome)} · foto ${i + 1} de ${fotos.length}"${i ? ' loading="lazy"' : ' fetchpriority="high"'}>${comWm ? WM : ''}</div>`).join('')}</div>
      ${fotos.length > 1 ? `<button type="button" class="gal-seta ant" aria-label="Foto anterior">${SETA_E}</button><button type="button" class="gal-seta prox" aria-label="Próxima foto">${SETA_D}</button><span class="gal-cont">1 / ${fotos.length}</span><span class="gal-dica">‹ Use as setas para ver as ${fotos.length} fotos ›</span>` : ''}
    </div>
    ${fotos.length > 1 ? `<div class="gal-mini" aria-label="Miniaturas">${fotos.map((f, i) => `<button type="button" aria-label="Ver foto ${i + 1}"${i ? '' : ' class="on"'}><img src="${esc(f.replace(/=w\d+$/, '=w240'))}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}`
    : `<div class="vazia">Fotos em breve</div>`;

  const outros = parecidos(o, todos);
  const tituloOutros = outros.length && outros.every(x => x.bairro === o.bairro) && o.bairro ? `Mais imóveis em ${esc(o.bairro)}` : 'Outros imóveis que podem te interessar';

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(descricao)}">
<link rel="canonical" href="${esc(url)}">
<meta name="robots" content="index,follow">
<meta name="theme-color" content="#0b0d10">
<link rel="icon" type="image/svg+xml" href="/assets/artigos/favicon.svg">
<link rel="apple-touch-icon" href="/assets/artigos/artur.jpg">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="Artur Constante · Corretor de Imóveis">
<meta property="og:url" content="${esc(url)}">
<meta property="og:title" content="${esc(o.nome + (o.bairro ? ' · ' + o.bairro : ''))}">
<meta property="og:description" content="${esc(descricao)}">
${capaOG ? `<meta property="og:image" content="${esc(capaOG)}">\n<meta property="og:image:alt" content="${esc(o.nome)}">\n` : ''}<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(o.nome)}">
<meta name="twitter:description" content="${esc(descricao)}">
${capaOG ? `<meta name="twitter:image" content="${esc(capaOG)}">\n` : ''}<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
<style>${CSS}${DOWN.css}.simul-hd .dl-bt{margin:14px 8px 0 0}</style>
</head>
<body>
${TOPO}
<header class="hero"><div class="wrap">
  <div class="mig" role="navigation" aria-label="Você está em"><a href="/">Início</a> › <a href="/#oportunidades">Imóveis</a>${o.bairro ? ' › ' + esc(o.bairro) : ''}</div>
  <div class="eyebrow">${o.situacao ? `<span class="bd ouro">${esc(o.situacao)}</span>` : ''}${sim(o.administracao) ? '<span class="bd">Obra por administração</span>' : ''}</div>
  <h1>${esc(o.nome)}</h1>
  <p class="sub">${esc([o.tipo, local].filter(Boolean).join(' em '))}${o.construtora ? ' · ' + esc(o.construtora) : ''}</p>
  ${perfis.length ? `<div class="selos-pg">${perfis.map(k => `<span class="selo selo-${k}">${ICO_SELO}${ROT_SELO[k]}</span>`).join('')}<small>Regras do condomínio verificadas por Artur Constante</small></div>` : ''}
  <p class="preco-topo"><small>${preco && precoMax > preco ? 'Valores' : 'Valor'}</small>${esc(precoTxt)}</p>
  ${galeria}
</div></header>
<main class="corpo"><div class="wrap">
  <div class="cols">
    <div>
      ${resumo ? `<section class="box"><p class="olho">O empreendimento</p><h2>Sobre o ${esc(o.nome)}</h2><p>${esc(resumo)}</p></section>` : ''}
      ${tags.length ? `<section class="box"><p class="olho">Destaques</p><h2>Diferenciais</h2><div class="tags">${tags.map(t => `<span>${esc(t)}</span>`).join('')}</div></section>` : ''}
      ${temSim ? `<section class="simul" id="simulacao"><div class="simul-hd"><p class="olho">Simulações deste imóvel</p><h2>${ehAdm ? 'Como fica o pagamento' : 'Combina com seu perfil?'}</h2><p>Mude entrada, FGTS, prazo e renda e veja na hora a parcela e a renda necessária${ehAdm ? '' : ', além dos custos de ITBI e cartório'}.</p><button type="button" class="dl-bt cl" data-pdf="#simulacao" data-pdf-titulo="Simulação · ${esc(o.nome)}" data-pdf-tipo="Simulação de imóvel">${ICO_DL}Baixar simulação em PDF</button>${`<a class="dl-bt cl" href="/investidor/?im=${encodeURIComponent(String(o.codigo).toUpperCase())}">${ICO_INV}Simular como investidor</a>`}${!ehAdm && o.entrega && !/pront/i.test(o.situacao || '') ? `<a class="dl-bt cl" href="/financiamento/?im=${encodeURIComponent(String(o.codigo).toUpperCase())}#planta">${ICO_PL}Montar meu fluxo na planta</a>` : ''}</div>
        <div id="imSim"></div><div id="imCustos"></div><div id="imPlanta"></div><div id="imShort"></div><div id="imAviso"></div>
      </section>` : ''}
      <section class="box cta-box"><p class="olho" style="color:var(--gold)">Análise gratuita</p><h2>Quer saber tudo o que você pode comprar?</h2>
        <p>Na análise completa você informa renda, entrada e FGTS uma vez só e vê quais imóveis combinam com seu perfil de compra, com parcela, entrada e renda de cada um. Sem compromisso.</p>
        <a class="bt ouro" href="/#analise">Fazer minha análise gratuita →</a>
      </section>
    </div>
    <aside class="box ficha">
      <p class="olho">${preco && precoMax > preco ? 'Valores' : 'Valor'}</p>
      <p class="preco">${esc(precoTxt)}${precoMax > preco && preco ? `<small>até ${esc(brl(precoMax))}</small>` : ''}</p>
      <dl>${dados.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
      <a class="bt wa" href="${esc(linkWhats)}" target="_blank" rel="noopener">${ICO_WA}Falar com o Artur no WhatsApp</a>
      ${temSim ? `<a class="bt borda" href="#simulacao">Simular parcela e renda ↓</a>` : ''}
      <p class="aviso">Código ${esc(o.codigo)}. Preço, condições e disponibilidade sujeitos a alteração sem aviso prévio. Imagens ilustrativas.</p>
    </aside>
  </div>
  ${outros.length ? `<section class="mais"><div class="mais-top"><h2>${tituloOutros}</h2><a class="mais-todos" href="/#oportunidades">Ver todos os imóveis →</a></div><div class="cards">${outros.map(cartao).join('')}</div></section>` : ''}
</div></main>
<div class="barra"><a class="bt wa" href="${esc(linkWhats)}" target="_blank" rel="noopener">${ICO_WA}WhatsApp</a><a class="bt ouro" href="${temSim ? '#simulacao' : '/#analise'}">Simular</a></div>
${PIXELS}
<script>if(window.acTrack) window.acTrack('ver_imovel',${JSON.stringify({ imovel: o.nome, codigo: String(o.codigo), valor: preco }).replace(/</g, '\\u003c')});</script>
${RODAPE}
<script>${JS}</script>
<script>${DOWN.js}</script>
${temSim ? `<link rel="stylesheet" href="/assets/ficha.css">
<script src="/assets/ficha.js"></script>
<script>(function(){ var F=window.__ficha; if(!F) return; var im=${JSON.stringify(imJs).replace(/</g, '\\u003c')}, g=function(i){ return document.getElementById(i); };
  try{ F.simulador(g('imSim'),im); }catch(e){}
  try{ if(!im.admin) F.calculadora(g('imCustos'),im.preco); }catch(e){}
  try{ F.plantaFicha(g('imPlanta'),im); }catch(e){}
  try{ if(im.shortStay&&!im.admin){ F.shortStay(g('imShort'),im); ${perfis.includes('temporada') ? '' : `var sxp=g('imShort'); if(sxp&&sxp.firstChild) sxp.insertAdjacentHTML('afterbegin','<p class="ss-pendente"><b>Antes de comprar para temporada:</b> a locação de curta duração depende da convenção e do regimento do condomínio, que podem proibir esse uso. Eu confiro as regras deste prédio para você antes da compra.</p>');`} } }catch(e){}
  try{ if(window.__avisoSimHTML) g('imAviso').innerHTML=window.__avisoSimHTML(); }catch(e){}
})();</script>` : ''}
</body>
</html>
`;
}

// ---------- principal ----------
async function lerPlanilha() {
  if (process.env.PLANILHA_CSV) return fs.readFileSync(process.env.PLANILHA_CSV, 'utf8');
  const url = `https://docs.google.com/spreadsheets/d/${PLANILHA_ID}/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent(ABA)}`;
  const r = await fetch(url);
  if (!r.ok) throw new Error('Não consegui ler a planilha: HTTP ' + r.status);
  return r.text();
}

const lista = paraObjetos(csv(await lerPlanilha()));
const ativos = lista.filter(o => o.ativo === '' || sim(o.ativo));
if (ativos.length < 10) throw new Error(`Só ${ativos.length} imóveis ativos: algo errado na leitura da planilha. Nada foi publicado.`);

fs.rmSync(path.join(SAIDA, 'imovel'), { recursive: true, force: true });
if (KIT) {
  fs.mkdirSync(path.join(SAIDA, 'assets'), { recursive: true });
  fs.writeFileSync(path.join(SAIDA, 'assets', 'ficha.js'), KIT.js);
  fs.writeFileSync(path.join(SAIDA, 'assets', 'ficha.css'), KIT.css);
}
const usados = new Set();
for (const o of ativos) {
  const rel = urlDoImovel(o);
  if (usados.has(rel)) continue; usados.add(rel);
  const dir = path.join(SAIDA, rel);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), pagina(o, ativos));
}

// índice código → página (o site usa para o link de compartilhar)
const mapa = Object.fromEntries(ativos.map(o => [String(o.codigo).toUpperCase(), urlDoImovel(o)]));
fs.mkdirSync(path.join(SAIDA, 'imovel'), { recursive: true });
fs.writeFileSync(path.join(SAIDA, 'imovel', 'paginas.json'), JSON.stringify(mapa));

// canal Educação Imobiliária: /artigos/ e uma página por artigo
// tabelas de cartório + base MV Host da temporada (as mesmas das páginas de imóvel)
const tabelas = (() => { try { const h = fs.readFileSync(process.env.SITE_INDEX || 'index.html', 'utf8').replace(/\r/g, ''); return trecho(h, '/* ---------- TABELAS', 'function faixa') + '\n' + trecho(h, 'var MV=[', 'function shortStay('); } catch (e) { return ''; } })();
const artigos = gerarArtigos({ SITE, WHATS, SAIDA, CSS, TOPO, RODAPE, PIXELS, JS, ICO_WA, esc, fs, path, tabelas, DOWN, carteira: carteiraDe(ativos, { num, sim, urlDoImovel }), pastaCapas: path.join(path.dirname(fileURLToPath(import.meta.url)), 'capas') });

const hoje = new Date().toISOString().slice(0, 10);
const urls = [`${SITE}/`, ...artigos.map(u => SITE + u), ...[...usados].map(u => SITE + u)];
fs.writeFileSync(path.join(SAIDA, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map(u => `  <url><loc>${esc(u)}</loc><lastmod>${hoje}</lastmod></url>`).join('\n') + `\n</urlset>\n`);
fs.writeFileSync(path.join(SAIDA, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`${usados.size} páginas de imóveis geradas em ${SAIDA}/imovel/`);
console.log(`Páginas Investidor, Financiamento, Quem sou eu e Dúvidas e ${artigos.length - 5} artigos gerados em ${SAIDA}/artigos/`);
