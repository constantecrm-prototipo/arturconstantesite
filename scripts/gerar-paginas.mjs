// Gera uma página própria para cada imóvel ativo da planilha:
//   /imovel/<nome-do-imovel>-<codigo>/index.html
// e também o sitemap.xml e o robots.txt.
// Roda no GitHub Actions (.github/workflows/paginas.yml). Não precisa de nada instalado.
//
// Teste local:  PLANILHA_CSV=arquivo.csv SAIDA=_site node scripts/gerar-paginas.mjs

import fs from 'node:fs';
import path from 'node:path';

const SITE = 'https://arturconstante.com';
const PLANILHA_ID = '1aDVzqU9Y0TnDg-3-fZcvMtgu8Oh4qKIlm237MpFMYDQ';
const ABA = 'Imoveis';
const WHATS = '5521972558848';
const SAIDA = process.env.SAIDA || '_site';

// ---------- utilidades ----------
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = t => { const d = String(t || '').replace(/[^\d]/g, ''); return d ? +d : 0; };
const brl = n => 'R$ ' + Math.round(n).toLocaleString('pt-BR');
const sim = v => /^(sim|s|yes|x|1|true)$/i.test(String(v || '').trim());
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

// ---------- página de um imóvel ----------
function pagina(o) {
  const url = SITE + urlDoImovel(o);
  const preco = num(o.valor), precoMax = num(o.valor_max);
  const area = num(o.area_m2), areaMax = num(o.area_max_m2);
  const qn = String(o.quartos || '').match(/\d+/g) || [];
  const q = qn.length ? +qn[0] : null, qMax = qn.length > 1 ? +qn[1] : 0;
  const quartos = q === null ? '' : (qMax > q ? `${q === 0 ? 'Studio' : q} a ${qMax} quartos` : (q === 0 ? 'Studio' : `${q} ${q === 1 ? 'quarto' : 'quartos'}`));
  const fotos = [o.foto_capa, ...String(o.fotos_extras || '').split(/[;\n,]+/)].map(u => linkFoto(u)).filter(Boolean);
  const capaOG = linkFoto(o.foto_capa, 1200);
  const { tags, descs } = etiquetas(o);
  const local = [o.bairro, 'Rio de Janeiro'].filter(Boolean).join(', ');
  const precoTxt = preco ? (precoMax > preco ? `A partir de ${brl(preco)}` : brl(preco)) : 'Preço sob consulta';
  const resumo = o.resumo || descs.join(' ');
  const titulo = `${o.nome}${o.bairro ? ' · ' + o.bairro : ''} | Artur Constante`;
  const descricao = [
    `${o.tipo || 'Imóvel'} ${o.situacao ? o.situacao.toLowerCase() + ' ' : ''}em ${local}`,
    quartos, area ? faixa(area, areaMax, ' m²') : '', precoTxt.toLowerCase()
  ].filter(Boolean).join(' · ') + '. Simule a parcela e a renda necessária.';
  const msgWhats = `Olá, Artur! Tenho interesse no ${o.nome}${o.bairro ? ' (' + o.bairro + ')' : ''}. Vi aqui: ${url}`;
  const linkWhats = `https://wa.me/${WHATS}?text=${encodeURIComponent(msgWhats)}`;
  const linkSimular = `${SITE}/#imovel-${String(o.codigo).toLowerCase()}`;

  const dados = [
    ['Preço', precoTxt + (precoMax > preco ? ` até ${brl(precoMax)}` : '')],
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
    provider: { '@type': 'RealEstateAgent', name: 'Artur Constante', telephone: '+55 21 97255-8848', url: SITE }
  };

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(descricao)}">
<link rel="canonical" href="${esc(url)}">
<meta name="robots" content="index,follow">
<meta name="theme-color" content="#0e1a2b">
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
<style>
:root{--azul:#0e1a2b;--azul2:#16253b;--ouro:#c9a45c;--txt:#1d2733;--cinza:#5d6b7a;--linha:#e5e9ee;--fundo:#f6f7f9}
*{box-sizing:border-box}body{margin:0;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:var(--txt);background:var(--fundo);line-height:1.55}
a{color:inherit}
.topo{background:var(--azul);color:#fff}.topo .in{max-width:1100px;margin:0 auto;padding:14px 20px;display:flex;align-items:center;justify-content:space-between;gap:12px}
.marca{font-weight:700;text-decoration:none;letter-spacing:.3px}.marca small{display:block;font-weight:400;font-size:12px;color:#b8c3d1}
.topo a.vt{font-size:14px;color:#dfe6ef;text-decoration:none;white-space:nowrap}
main{max-width:1100px;margin:0 auto;padding:22px 20px 60px}
.mig{font-size:13px;color:var(--cinza);margin-bottom:10px}.mig a{text-decoration:none}
h1{font-size:clamp(26px,4vw,38px);line-height:1.15;margin:4px 0 6px;color:var(--azul)}
.sub{color:var(--cinza);margin:0 0 18px}
.bd{display:inline-block;background:var(--ouro);color:var(--azul);font-weight:700;font-size:12px;padding:3px 10px;border-radius:99px;margin-right:6px}
.gal{display:grid;grid-auto-flow:column;grid-auto-columns:88%;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;border-radius:14px;margin-bottom:22px;scrollbar-width:thin}
.gal img{width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:12px;scroll-snap-align:start;background:var(--azul2);display:block}
@media(min-width:800px){.gal{grid-auto-columns:62%}}
.vazia{aspect-ratio:16/7;border-radius:14px;background:linear-gradient(135deg,var(--azul2),#2a3f5f);display:flex;align-items:center;justify-content:center;color:#cfd8e3;margin-bottom:22px;font-size:15px}
.cols{display:grid;gap:22px}@media(min-width:900px){.cols{grid-template-columns:1.6fr 1fr;align-items:start}}
.box{background:#fff;border:1px solid var(--linha);border-radius:14px;padding:20px 22px}
.box h2{font-size:18px;margin:0 0 10px;color:var(--azul)}
.preco{font-size:28px;font-weight:800;color:var(--azul);margin:0}.preco small{display:block;font-size:13px;font-weight:400;color:var(--cinza)}
dl{display:grid;grid-template-columns:auto 1fr;gap:8px 16px;margin:14px 0 0}dt{color:var(--cinza);font-size:14px}dd{margin:0;font-weight:600;font-size:14px}
.tags{display:flex;flex-wrap:wrap;gap:8px}.tags span{background:var(--fundo);border:1px solid var(--linha);border-radius:99px;padding:5px 12px;font-size:13px}
.bt{display:block;text-align:center;text-decoration:none;font-weight:700;border-radius:10px;padding:14px 16px;margin-top:12px}
.bt.pri{background:var(--ouro);color:var(--azul)}.bt.wa{background:#1fa855;color:#fff}.bt.sec{border:1px solid var(--linha);color:var(--azul)}
.aviso{font-size:12px;color:var(--cinza);margin-top:14px}
.cols>aside{order:-1}@media(min-width:900px){.cols>aside{order:0}.sticky{position:sticky;top:16px}}
footer{background:var(--azul);color:#b8c3d1;font-size:13px;text-align:center;padding:22px 20px}
footer a{color:#fff}
</style>
</head>
<body>
<header class="topo"><div class="in">
  <a class="marca" href="/">Artur Constante<small>Corretor de Imóveis · CRECI/RJ 58.783</small></a>
  <a class="vt" href="/#oportunidades">Todos os imóveis →</a>
</div></header>
<main>
  <nav class="mig"><a href="/">Início</a> › <a href="/#oportunidades">Imóveis</a>${o.bairro ? ' › ' + esc(o.bairro) : ''}</nav>
  ${o.situacao ? `<span class="bd">${esc(o.situacao)}</span>` : ''}
  <h1>${esc(o.nome)}</h1>
  <p class="sub">${esc([o.tipo, local].filter(Boolean).join(' em '))}${o.construtora ? ' · ' + esc(o.construtora) : ''}</p>
  ${fotos.length ? `<div class="gal">${fotos.map((f, i) => `<img src="${esc(f)}" alt="${esc(o.nome)} · foto ${i + 1}"${i ? ' loading="lazy"' : ''}>`).join('')}</div>` : `<div class="vazia">Fotos em breve</div>`}
  <div class="cols">
    <div>
      ${resumo ? `<section class="box"><h2>Sobre o empreendimento</h2><p>${esc(resumo)}</p></section>` : ''}
      ${tags.length ? `<section class="box" style="margin-top:22px"><h2>Diferenciais</h2><div class="tags">${tags.map(t => `<span>${esc(t)}</span>`).join('')}</div></section>` : ''}
      <section class="box" style="margin-top:22px"><h2>Cabe no seu bolso?</h2>
        <p>No site você vê, em poucos minutos, a parcela estimada, a entrada e a renda necessária para este imóvel, com base no seu perfil. Sem compromisso.</p>
        <a class="bt pri" href="${esc(linkSimular)}">Simular este imóvel</a>
      </section>
    </div>
    <aside class="box sticky">
      <p class="preco">${esc(precoTxt)}${precoMax > preco && preco ? `<small>até ${esc(brl(precoMax))}</small>` : ''}</p>
      <dl>${dados.filter(([k]) => k !== 'Preço').map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
      <a class="bt wa" href="${esc(linkWhats)}" target="_blank" rel="noopener">Falar com o Artur no WhatsApp</a>
      <a class="bt sec" href="${esc(linkSimular)}">Simular parcela e renda</a>
      <p class="aviso">Código ${esc(o.codigo)}. Preço, condições e disponibilidade sujeitos a alteração sem aviso prévio. Imagens ilustrativas.</p>
    </aside>
  </div>
</main>
<footer>Artur Constante · Corretor de Imóveis · CRECI/RJ 58.783 · <a href="https://wa.me/${WHATS}" target="_blank" rel="noopener">(21) 97255-8848</a> · <a href="/">arturconstante.com</a></footer>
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
const usados = new Set();
for (const o of ativos) {
  const rel = urlDoImovel(o);
  if (usados.has(rel)) continue; usados.add(rel);
  const dir = path.join(SAIDA, rel);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), pagina(o));
}

// índice código → página (o site usa para o link de compartilhar)
const mapa = Object.fromEntries(ativos.map(o => [String(o.codigo).toUpperCase(), urlDoImovel(o)]));
fs.mkdirSync(path.join(SAIDA, 'imovel'), { recursive: true });
fs.writeFileSync(path.join(SAIDA, 'imovel', 'paginas.json'), JSON.stringify(mapa));

const hoje = new Date().toISOString().slice(0, 10);
const urls = [`${SITE}/`, ...[...usados].map(u => SITE + u)];
fs.writeFileSync(path.join(SAIDA, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map(u => `  <url><loc>${esc(u)}</loc><lastmod>${hoje}</lastmod></url>`).join('\n') + `\n</urlset>\n`);
fs.writeFileSync(path.join(SAIDA, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`${usados.size} páginas de imóveis geradas em ${SAIDA}/imovel/`);
