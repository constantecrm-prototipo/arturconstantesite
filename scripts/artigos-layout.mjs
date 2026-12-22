import { CAMINHO_HTML, CAMINHO_CSS } from './caminho-visita.mjs';
// Desenho das páginas do canal Educação Imobiliária. Os textos ficam em artigos.mjs.
// Topo, rodapé e estilos gerais vêm de gerar-paginas.mjs, iguais aos do site.
import { DUVIDAS } from './duvidas.mjs';
import { paginaFinanciamento } from './financiamento.mjs';
import { paginaInvestidor } from './investidor.mjs';
import { TEMAS, ARTIGOS as OUTROS } from './artigos.mjs';
import { GUIAS } from './guias.mjs';

const ARTIGOS = { ...GUIAS, ...OUTROS };

const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const I = {
  contrato: '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 12h6M9 16h4"/>',
  obra: '<path d="M6 21V4M3 7h17M6 4l10 3M6 4L3 7M17 7v5M15 12h4v3h-4zM3 21h8"/>',
  chave: '<circle cx="8" cy="8" r="4"/><path d="M11 11l9 9M16 16l2-2M18.500 18.500l2-2"/>',
  calendario: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M8 3v4M16 3v4M8 14h2M14 14h2M8 17h2"/>',
  banco: '<path d="M3 10l9-6 9 6zM5 10v8M10 10v8M14 10v8M19 10v8M3 21h18"/>',
  moedas: '<ellipse cx="9" cy="7" rx="5.500" ry="2.500"/><path d="M3.500 7v8c0 1.400 2.500 2.500 5.500 2.500M14.500 7v3M3.500 11c0 1.400 2.500 2.500 5.500 2.500"/><ellipse cx="15.500" cy="13" rx="5" ry="2.300"/><path d="M10.500 13v5c0 1.300 2.200 2.300 5 2.300s5-1 5-2.300v-5"/>',
  grafico: '<path d="M4 20V14M9 20v-8M14 20v-6M19 20V9M4 10l5-4 4 3 7-6M16 3h4v4"/>',
  barras: '<rect x="4" y="13" width="4" height="7"/><rect x="10" y="9" width="4" height="11"/><rect x="16" y="4" width="4" height="16"/>',
  calculadora: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8.500 12h.01M12 12h.01M15.500 12h.01M8.500 16h.01M12 16h.01M15.500 16h.01"/>',
  casa: '<path d="M4 11l8-7 8 7v9H4zM10 20v-6h4v6"/>',
  predio: '<path d="M5 21V4h9v17M14 9h5v12M3 21h18M8 8h3M8 12h3M8 16h3"/>',
  mala: '<rect x="4" y="8" width="16" height="12" rx="2"/><path d="M9 8V4h6v4M9 12v4M15 12v4"/>',
  pasta: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V5h6v3M3 13h18M12 12v2"/>',
  livro: '<path d="M12 6c-2-1.500-5-2-8-2v14c3 0 6 .5 8 2 2-1.500 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14"/>',
  ingresso: '<path d="M3 7h18v4a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM14 8v2M14 12v2M14 16v1"/>',
  mascara: '<path d="M4 5c5 2 11 2 16 0v6c0 5-4 9-8 9s-8-4-8-9zM8 10h2M14 10h2M9 14c2 1.600 4 1.600 6 0"/>',
  musica: '<circle cx="7" cy="18" r="3"/><circle cx="17" cy="16" r="3"/><path d="M10 18V6l10-2v12"/>',
  museu: '<path d="M3 9l9-5 9 5zM5 9v9M9.500 9v9M14.500 9v9M19 9v9M3 20h18"/>',
  trem: '<rect x="6" y="3" width="12" height="14" rx="3"/><path d="M6 11h12M9 14h.01M15 14h.01M8 17l-2 4M16 17l2 4M10 6h4"/>',
  barco: '<path d="M4 14h16l-2 5H6zM7 14V9h10v5M12 9V5M3 21c2 0 2-1 4-1s2 1 4 1 2-1 4-1 2 1 4 1"/>',
  aviao: '<path d="M10 20l2-1.500 2 1.500v-1.500l-1-1V14l7 2v-2l-7-4V5c0-2-2-2-2 0v5l-7 4v2l7-2v3.500l-1 1z"/>',
  pe: '<circle cx="13" cy="4.500" r="1.800"/><path d="M8 12l2-4 3-.5 2 3 3 1M12.500 8l-1 6 3 3 1 4M11.500 14L9 21"/>',
  familia: '<circle cx="8" cy="7" r="3"/><circle cx="17" cy="9" r="2.300"/><path d="M2.500 20c0-4 2-7 5.500-7s5.500 3 5.500 7M15 14c4-1 6.500 2 6.500 6"/>',
  sol: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600L7 7M17 17l1.400 1.400M18.400 5.600L17 7M7 17l-1.400 1.400"/>',
  globo: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  troca: '<path d="M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4"/>',
  caminhos: '<path d="M12 21V12M12 12L5 5M12 12l7-7M5 10V5h5M14 5h5v5"/>',
  cama: '<path d="M3 19V6M3 15h18v4M21 15v-2a3 3 0 0 0-3-3h-8v5"/><circle cx="6.500" cy="11.500" r="1.600"/>',
  estrela: '<path d="M12 3l2.700 5.800 6.300.8-4.600 4.300 1.200 6.200L12 17l-5.600 3.100 1.200-6.200L3 9.600l6.300-.8z"/>',
  coracao: '<path d="M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/>',
  check: '<path d="M6 12.500l4 4 8-9"/>',
  alerta: '<path d="M12 4v10M12 19v.01"/>',
  carta: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M4 7l8 6 8-6"/>'
};
const ico = k => svg(I[k] || I.check);

// ---------- gráficos dos quadros (usam a cor do tema) ----------
const rosca = () => {
  const r = 70, c = 2 * Math.PI * r, arco = (ini, tam, cor) => `<circle cx="100" cy="100" r="${r}" fill="none" stroke="${cor}" stroke-width="42" stroke-dasharray="${(c * tam - 2).toFixed(1)} ${(c - c * tam + 2).toFixed(1)}" stroke-dashoffset="${(-c * ini).toFixed(1)}" transform="rotate(-90 100 100)"/>`;
  return `<div class="ea-rosca"><svg viewBox="0 0 200 200" role="img" aria-label="10% de sinal, 20% durante a obra e 70% nas chaves">${arco(0, .1, '#b08d57')}${arco(.1, .2, '#0e1a2b')}${arco(.3, .7, '#dcc9a8')}<text x="100" y="110" text-anchor="middle">30%</text></svg>
  <ul><li><i style="background:#b08d57"></i>10% sinal</li><li><i style="background:#0e1a2b"></i>20% obra</li><li><i style="background:#dcc9a8"></i>70% chaves</li></ul></div>`;
};
const VISUAL = {
  rosca,
  conta: () => `<ol class="ea-conta"><li><b>Faturamento bruto</b><span>Diária média × noites ocupadas</span></li><li class="menos"><b>Despesas</b><span>Condomínio, IPTU, contas, limpeza, taxas, administração e impostos</span></li><li class="igual"><b>Lucro operacional</b><span>Quanto o imóvel efetivamente gera antes dos custos de financiamento</span></li></ol>`,
  cenarios: () => `<div class="ea-cen" role="img" aria-label="Três cenários: pessimista, realista e otimista"><div><i style="height:38%"></i><span>Pessimista</span></div><div><i style="height:64%"></i><span>Realista</span></div><div><i style="height:94%"></i><span>Otimista</span></div></div>`,
  calendario: () => { const p = { 0: 'Verão e férias', 1: 'Carnaval*', 6: 'Férias', 11: 'Réveillon' };
    return `<div class="ea-cal">${['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'].map((m, i) => `<div${p[i] ? ' class="on"' : ''}><b>${m}</b>${p[i] ? `<span>${p[i]}</span>` : ''}</div>`).join('')}</div><p class="ea-mini">*O Carnaval cai em fevereiro ou março. Shows, congressos e feriados prolongados movimentam os outros meses.</p>`; },
  capacidade: () => { const g = n => Array.from({ length: n }, () => svg('<circle cx="12" cy="7" r="4"/><path d="M4 21c0-5 3-8 8-8s8 3 8 8"/>')).join('');
    return `<div class="ea-cap">${[['Compacto', 2], ['2 quartos', 4], ['3 quartos', 6]].map(([t, n]) => `<div><b>${t}</b><span>${g(n)}</span></div>`).join('')}</div><p class="ea-mini">Exemplo ilustrativo. A capacidade real depende da planta e das regras do condomínio.</p>`; },
  linhas: () => `<svg class="ea-des" viewBox="60 60 480 220" role="img" aria-label="Linhas de transporte que se cruzam no Centro"><g fill="none" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"><path d="M80 110H200L300 170L400 230H520" stroke="var(--ac)"/><path d="M80 230H200L300 170L400 110H520" stroke="#b08d57"/><path d="M300 75V265" stroke="#0e1a2b"/></g>${[[110, 110], [170, 110], [430, 230], [490, 230], [110, 230], [170, 230], [430, 110], [490, 110], [300, 95], [300, 245]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#fff" stroke="#0e1a2b" stroke-width="4"/>`).join('')}<circle cx="300" cy="170" r="25" fill="#fff" stroke="#0e1a2b" stroke-width="6"/><circle cx="300" cy="170" r="10" fill="#b08d57"/></svg>`,
  arcos: () => `<svg class="ea-des" viewBox="0 0 520 190" role="img" aria-label="Desenho de uma arcada em dois níveis"><circle cx="400" cy="52" r="34" fill="#b08d57"/><path fill="var(--ac)" fill-rule="evenodd" d="M10 62H510V186H10Z ${Array.from({ length: 9 }, (_, i) => `M${24 + i * 54} 116V90a18 18 0 0 1 36 0V116Z M${21 + i * 54} 186V152a21 21 0 0 1 42 0V186Z`).join(' ')}"/><path d="M4 60H516M10 124H510" stroke="#b08d57" stroke-width="5"/></svg>`,
  retrofit: () => `<div class="ea-retro"><div>${svg('<path d="M4 21V9h16v12M3 9l9-6 9 6zM7 21v-7h2v7M11 21v-7h2v7M15 21v-7h2v7M2 21h20" />')}<b>Antes</b><span>Prédio comercial, vazio depois do expediente</span></div><em aria-hidden="true">→</em><div class="dp">${svg('<path d="M5 21V3h14v18M3 21h18M8 7h3M13 7h3M8 11h3M13 11h3M8 15h3M13 15h3M10.500 21v-3h3v3"/>')}<b>Depois</b><span>Studios e compactos, com moradia e movimento na rua</span></div></div>`
};

const pessoa = (n, cor) => `<span class="ea-p" style="--c:${cor}"><svg viewBox="0 0 40 44" aria-hidden="true"><circle cx="20" cy="11" r="9"/><path d="M3 44c0-13 6-21 17-21s17 8 17 21z"/></svg>${n ? `<b>${n}</b>` : ''}</span>`;
const coluna = (nome, itens, total) => `<div><p>${nome}</p><div class="col">${itens.map(([h, cor, t, v, esc]) => `<div style="flex:${h};background:${cor}${esc ? ';color:#0e1a2b' : ''}"><span>${t}</span><b>${v}</b></div>`).join('')}</div><strong>${total}</strong></div>`;
const PROPRIO = {
  caminho: () => CAMINHO_HTML,
  pilha: () => `<aside class="ea-card"><p class="olho">A conta completa</p><div class="ea-pilha">${coluna('Precisa ter', [[68, '#0e1a2b', 'Entrada', 'R$ 68 mil'], [17, '#b08d57', 'Custos', 'R$ 17 mil', 1], [13, '#e6c887', 'Mudança', 'R$ 7 mil', 1], [30, '#24507f', 'Reserva', 'R$ 30 mil']], 'R$ 122 mil')}${coluna('Já tem', [[60, '#0e1a2b', 'Guardado', 'R$ 60 mil'], [38, '#24507f', 'FGTS', 'R$ 38 mil'], [30, 'rgba(255,255,255,.7)', 'Falta', 'R$ 24 mil', 1]], 'R$ 98 mil')}</div><p class="ea-mini">Exemplo hipotético para um imóvel de R$ 340.000, com 20% de entrada. Altura aproximada das faixas.</p></aside>`,
  parcelas: () => `<aside class="ea-card"><p class="olho">Juros e dívida, em cada parcela</p><div class="ea-parc">${[['1ª', 2479, 756, 'R$ 3.234'], ['180ª', 1246, 756, 'R$ 2.002'], ['360ª', 7, 756, 'R$ 762']].map(([n, j, d, t]) => `<div><strong>${t}</strong><i style="height:${(j / 3234 * 180).toFixed(0)}px;background:#b08d57"></i><i style="height:${(d / 3234 * 180).toFixed(0)}px;background:#0e1a2b"></i><span>${n} parcela</span></div>`).join('')}</div><ul class="ea-leg"><li><i style="background:#b08d57"></i>Juros</li><li><i style="background:#0e1a2b"></i>O que reduz a dívida</li></ul><p class="ea-mini">Simulação hipotética: R$ 272.000 no SAC, em 360 meses, a 11,5% ao ano efetivos. Não inclui seguros, tarifa nem TR.</p></aside>`,
  regua: () => `<aside class="ea-card"><p class="olho">Uma negociação, em quatro números</p><ol class="ea-regua">${[['Preço pedido', 'R$ 340.000', ''], ['Limite definido antes', 'R$ 335.000', 'lim'], ['Preço combinado', 'R$ 330.000', 'ok'], ['Proposta inicial', 'R$ 320.000', '']].map(([n, v, c]) => `<li class="${c}"><span>${n}</span><b>${v}</b></li>`).join('')}</ol><p class="ea-mini">Exemplo hipotético.</p></aside>`,
  momentos: () => `<section><h2>Onde você está hoje?</h2><div class="ea-mom">${[['Estou só olhando', 'Ainda não sei se quero comprar.', 'Explore os imóveis, os preços e os artigos, no seu ritmo e sem compromisso.', '/#oportunidades', 'Ver imóveis', '#aab3c0', '#0e1a2b'], ['Quero me preparar', 'Quero comprar, mas não sei quanto posso.', 'Faça a análise. É gratuita e não pede cadastro.', '/#analise', 'Fazer minha análise', '#24507f', '#fff'], ['Estou pronto', 'Tenho a intenção, a entrada e o prazo.', 'Escolha o dia e o horário na ficha do imóvel.', '/#oportunidades', 'Escolher o imóvel', '#c9a66b', '#0e1a2b']].map(([t, d, x, h, b, c, f]) => `<div><div style="background:${c};color:${f}"><b>${t}</b>${d}</div><p>${x}</p><a href="${h}">${b}</a></div>`).join('')}</div></section>`,
  vez: () => `<aside class="ea-card"><p class="olho">A vez de atendimento</p><div class="ea-vez"><div><b>10h</b><span>Chega quem está só olhando</span><p>${pessoa(1, '#b08d57')}<i></i>${pessoa(2, '#0e1a2b')}${pessoa(3, '#0e1a2b')}${pessoa(4, '#0e1a2b')}</p><small>O corretor 1 atende</small></div><div><b>11h</b><span>Chega quem quer comprar</span><p>${pessoa(2, '#b08d57')}<i></i>${pessoa(3, '#0e1a2b')}${pessoa(4, '#0e1a2b')}${pessoa(1, '#8d97a5')}</p><small>O corretor 1 já está no fim da fila</small></div></div></aside>`
};

const CSS_ART = CAMINHO_CSS + `
body{background:#fbfaf8}
#nav{background:#0b0d10}
.ea{--ac:#7a5a1f;--pn:#f5ebdc;--pn2:#ead9bf;padding-top:104px;color:var(--navy);overflow:hidden}
.ea.temporada{--ac:#0e5a63;--pn:#e6f1ef;--pn2:#cfe4e0}.ea.centro{--ac:#24507f;--pn:#e8eef5;--pn2:#d2deeb}
.ea .w{width:min(1200px,100% - 11vw);margin-left:auto;margin-right:auto}
.ea h1,.ea h2,.ea h3{font-family:var(--serif);font-weight:700;color:var(--navy);letter-spacing:-.01em;text-wrap:balance}
.ea svg{fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.ea-hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.02fr);gap:48px;align-items:stretch;padding-left:max(5.5vw,calc((100% - 1200px) / 2))}
.ea-tx{padding:44px 0 40px;align-self:center}
.ea .mig{color:#6c6f76;margin-bottom:26px}.ea .mig a{border-color:#d9cfbe}.ea .mig a:hover{color:var(--ac)}
.ea .olho{font-size:12px;letter-spacing:.24em;color:var(--ac);font-weight:700;margin-bottom:14px}
.ea h1{font-size:clamp(36px,4vw,56px);line-height:1.02}
.ea-lead{margin-top:18px;font-size:17px;line-height:1.6;color:#2d3644;max-width:520px;text-wrap:pretty}
.ea-ic{display:flex;margin:30px 0 0;padding:0;list-style:none}
.ea-ic li{flex:0 1 auto;padding:0 30px;text-align:center;font-size:14px;border-left:1px solid #d9d4ca}.ea-ic li:first-child{padding-left:0;border:0}
.ea-ic svg{display:block;width:34px;height:34px;margin:0 auto 8px}
.ea-ft{position:relative;min-height:500px;border-radius:150px 0 0 0;overflow:hidden;background:linear-gradient(135deg,#16253b,#2a3f5f);margin:0}
.ea-ft img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.ea-ft figcaption{position:absolute;right:14px;bottom:12px;background:rgba(11,13,16,.66);color:#fff;font-size:11px;padding:5px 10px;border-radius:6px}
.ea-faixa{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.45fr);gap:36px;align-items:center;margin:20px auto 0;padding:34px 40px;background:#f1efeb;border-radius:20px}
.ea-faixa h2{font-size:29px;line-height:1.1;margin-bottom:10px}.ea-faixa p{font-size:15.5px;line-height:1.6;color:#2d3644}
.ea-faixa ul{display:grid;grid-template-columns:repeat(3,1fr);list-style:none}
.ea-faixa li{padding:2px 18px;text-align:center;border-left:1px solid #d5cfc4}
.ea-faixa li svg{width:38px;height:38px;color:var(--ac)}.ea-faixa li b{display:block;font-size:15px;font-weight:600;line-height:1.3;margin:6px 0 4px}.ea-faixa li span{display:block;font-size:13px;line-height:1.45;color:#565b65}
.ea-linha{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:56px;margin-top:52px;align-items:start}
.ea-linha>*{min-width:0}
.ea-linha+.ea-linha>*+*{border-left:1px solid #ddd7cc;padding-left:56px;height:100%}
.ea-linha+.ea-linha{gap:48px}
.ea-linha h2{font-size:clamp(26px,2.5vw,34px);line-height:1.08;margin-bottom:14px}
.ea-linha+.ea-linha h2{font-size:clamp(24px,2.1vw,29px)}
.ea-linha p{font-size:16px;line-height:1.7;color:#2d3644;margin-bottom:12px;text-wrap:pretty}.ea-linha p a{color:var(--ac);font-weight:600}
.ea-check{list-style:none;display:grid;gap:12px}
.ea-check li{display:grid;grid-template-columns:28px minmax(0,1fr);gap:14px;font-size:15.5px;line-height:1.55;color:#2d3644}
.ea-check svg{width:28px;height:28px;padding:4px;border-radius:7px;background:var(--pn2);color:var(--navy);stroke-width:2.4}
.ea-passos{list-style:none;counter-reset:p;display:grid;gap:16px}
.ea-passos li{counter-increment:p;position:relative;padding-left:52px;font-size:15.5px;line-height:1.6;color:#2d3644}
.ea-passos li::before{content:counter(p);position:absolute;left:0;top:2px;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:var(--navy);color:var(--gold-2);font-weight:700;font-size:15px}
.ea-passos b{display:block;font-size:16.5px;color:var(--navy)}
.ea-card{padding:32px 34px;border-radius:20px;background:linear-gradient(120deg,var(--pn),var(--pn2))}
.ea-card .gr{font-family:var(--serif);font-weight:700;font-size:74px;line-height:.95;color:var(--navy);margin:0 0 10px;white-space:nowrap;font-variant-numeric:lining-nums}.ea-card .gr small{font-size:30px;font-weight:600}
.ea-card p{margin:0}.ea-card.com-rosca{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:24px;align-items:center}
.ea-rosca svg{display:block;width:100%;max-width:210px;margin:0 auto;stroke:none}.ea-rosca text{font:700 34px var(--serif);fill:#0e1a2b;font-variant-numeric:lining-nums}
.ea-rosca circle{stroke-linecap:butt}
.ea-rosca ul{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 12px;margin-top:10px;list-style:none;font-size:12px}.ea-rosca i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px}
.ea-itens{list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:20px 22px}.ea-itens.so li{display:flex;align-items:center;gap:14px;font-size:15.5px;font-weight:600}
.ea-itens svg{flex:none;width:34px;height:34px;color:var(--ac)}.ea-itens b{display:block;font-size:15.5px;margin:6px 0 2px}.ea-itens span{font-size:13.5px;line-height:1.5;color:#3b4350}
.ea-itens+p{margin-top:20px;font-size:14.5px}
.ea-conta{list-style:none;display:grid;gap:10px}.ea-conta li{position:relative;padding:14px 18px 14px 56px;border-radius:12px;background:rgba(255,255,255,.72)}
.ea-conta li::before{content:"+";position:absolute;left:18px;top:50%;transform:translateY(-50%);font:700 30px/1 var(--serif);color:var(--ac)}.ea-conta .menos::before{content:"−"}.ea-conta .igual::before{content:"=";color:var(--gold-2)}
.ea-conta .igual{background:var(--navy);color:#fff}.ea-conta b{display:block;font-size:16px}.ea-conta span{font-size:13.5px;line-height:1.45;display:block;opacity:.85}
.ea-cen{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;height:200px;margin-top:20px;max-width:420px}.ea-cen div{display:flex;flex-direction:column;justify-content:flex-end;height:100%;text-align:center;font-size:13.5px;font-weight:600}
.ea-cen i{display:block;border-radius:8px 8px 0 0;background:var(--pn2);margin-bottom:8px}.ea-cen div:nth-child(2) i{background:#b08d57}.ea-cen div:nth-child(3) i{background:var(--navy)}
.ea-cal{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.ea-cal div{min-height:66px;padding:10px;border-radius:10px;background:rgba(255,255,255,.65);color:#565b65}.ea-cal b{display:block;font-size:13.5px}.ea-cal span{font-size:11.5px;line-height:1.25;display:block}.ea-cal .on{background:var(--ac);color:#fff}
.ea-card .ea-mini,.ea-linha p.ea-mini{font-size:12px;line-height:1.5;color:#565b65;margin-top:14px}
.ea-cap{display:grid;gap:10px}.ea-cap div{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:13px 18px;border-radius:12px;background:rgba(255,255,255,.7)}.ea-cap b{font-size:15px}.ea-cap svg{width:25px;height:25px;color:var(--ac);margin-left:4px}
.ea .ea-des{display:block;width:100%;stroke:none;margin-top:18px}.ea-des+p{margin-top:18px!important}
.ea-retro{display:grid;grid-template-columns:1fr auto 1fr;gap:16px;align-items:center;text-align:center}.ea-retro div{padding:22px 14px;border-radius:14px;background:rgba(255,255,255,.65);height:100%}.ea-retro .dp{background:var(--navy);color:#fff}.ea-retro svg{width:64px;height:64px;stroke-width:1.1}.ea-retro .dp svg{color:var(--gold-2)}.ea-retro b{display:block;margin-top:8px;font-size:16px}.ea-retro span{font-size:13.5px;line-height:1.45;display:block}.ea-retro em{font-style:normal;font-size:26px;color:var(--ac)}
.ea-tab{width:100%;border-collapse:separate;border-spacing:0;font-size:15px;line-height:1.5;font-variant-numeric:tabular-nums}
.ea-tab th{background:var(--pn2);text-align:left;font-weight:600;font-size:13.5px;padding:11px 14px;line-height:1.3}.ea-tab th:first-child{border-radius:9px 0 0 0}.ea-tab th:last-child{border-radius:0 9px 0 0}
.ea-tab td{padding:11px 14px;border-bottom:1px solid #ddd7cc;vertical-align:top;color:#2d3644}.ea-tab td:first-child{font-weight:600;color:var(--navy)}.ea-tab td+td,.ea-tab th+th{border-left:1px solid #ddd7cc}
.ea-tab.num td,.ea-tab.num th{white-space:nowrap}.ea-tab.num td:last-child{font-weight:700;color:var(--ac)}
.ea-frase{font-family:var(--serif);font-style:italic;font-size:22px!important;line-height:1.35!important;color:var(--navy)!important;margin-top:20px!important}
.ea-prox{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.35fr) minmax(0,.75fr);align-items:center;margin-top:64px;border-radius:20px;overflow:hidden;background:#f1efeb}
.ea-prox .im{align-self:stretch;min-height:230px;background:#16253b;position:relative}.ea-prox .im img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.ea-prox .tx{padding:32px 34px}.ea-prox h2{font-size:32px;line-height:1.08;margin-bottom:8px}.ea-prox p{font-size:15px;line-height:1.55;color:#2d3644}
.ea-bts{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}
.ea-bt{display:inline-flex;align-items:center;gap:12px;background:var(--navy);color:#fff;text-decoration:none;font-weight:600;font-size:14.5px;padding:13px 22px;border-radius:8px;border:1px solid var(--navy);transition:.2s}.ea-bt:hover{background:#1d3150}.ea-bt svg{width:20px;height:20px;color:var(--gold-2)}
.ea-bt.b{background:transparent;color:var(--navy)}.ea-bt.b:hover{background:#fff}
.ea-zap{display:block;margin:28px 30px 28px 0;padding-left:30px;border-left:1px solid #d5cfc4;text-decoration:none;font-size:14px;line-height:1.5;color:#2d3644}.ea-zap svg{width:34px;height:34px;fill:#1f8a5b;stroke:none;margin-bottom:8px}.ea-zap b{display:block;font-size:15.5px;color:var(--navy)}.ea-zap u{display:inline-block;margin-top:8px;font-weight:600;color:#17714a;text-underline-offset:3px}
.ea-autor{display:flex;align-items:center;gap:30px;padding:34px 0 6px}.ea-autor img{width:104px;height:104px;border-radius:50%;object-fit:cover}.ea-autor b{display:block;font-size:16px;letter-spacing:.12em;text-transform:uppercase}.ea-autor span{font-size:14.5px;line-height:1.55;color:#2d3644}.ea-autor em{font-family:var(--serif);font-size:21px;line-height:1.4;border-left:1px solid #8b8d93;padding-left:34px;margin-left:10px;font-weight:600}
.ea-nota{font-size:12px;line-height:1.6;color:#6c6f76;margin-top:22px}
.ea-mais{margin:56px auto 0;padding-bottom:76px}
.ea-mais-t{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap;margin-bottom:20px}.ea-mais h2{font-size:32px;line-height:1.1}.ea-mais-t a{font-weight:600;font-size:14px;color:var(--navy);text-underline-offset:5px;text-decoration-color:var(--gold)}
.ea-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}
.ea-c{display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:18px;overflow:hidden;text-decoration:none;color:inherit;transition:.25s}.ea-c:hover{transform:translateY(-3px);box-shadow:0 18px 36px -20px rgba(14,26,43,.4)}
.ea-c .ph{aspect-ratio:2/1;background:#16253b;overflow:hidden;position:relative;border-radius:60px 0 0 0}.ea-c .ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.ea-c .tx{display:flex;flex-direction:column;flex:1;padding:20px 22px 22px}.ea-c small{font-size:11px;letter-spacing:.16em;text-transform:uppercase;font-weight:700;color:var(--ac)}.ea-c b{font-family:var(--serif);font-size:23px;font-weight:700;line-height:1.12;margin:8px 0 14px;text-wrap:balance}.ea-c i{margin-top:auto;font-style:normal;font-size:13.5px;font-weight:600;color:var(--ac)}
.ea-c.t-guias{--ac:#7a5a1f}.ea-c.t-temporada{--ac:#0e5a63}.ea-c.t-centro{--ac:#24507f}
.ea-hub .ea-tx{padding:40px 0 8px;max-width:820px}
.ea-nav{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:26px}.ea-nav a{display:inline-flex;align-items:center;gap:9px;padding:10px 16px 10px 13px;border:1px solid #cfc6b6;border-radius:99px;background:#fff;font-size:13.5px;font-weight:600;line-height:1.2;text-decoration:none;color:var(--navy);transition:.2s}.ea-nav a:hover{border-color:var(--navy)}.ea-nav svg{width:17px;height:17px;color:var(--ac);stroke-width:2}.ea-mais .ea-nav{margin:0}
.ea-sub{font-family:var(--serif);font-style:italic;font-weight:600;font-size:clamp(24px,2.4vw,32px);line-height:1.12;color:var(--ac);margin-top:10px;text-wrap:balance}
.ea sup{font-size:.68em;line-height:0;margin-left:2px}.ea sup a{color:var(--ac)!important;text-decoration:none;font-weight:700;padding:2px}
.ea-linha.uma,.ea-linha+.ea-linha.uma{grid-template-columns:minmax(0,1fr)}
.ea-linha>.ea-card,.ea-linha+.ea-linha>*+.ea-card{border-left:0;padding:32px 34px;height:auto}
.ea-aviso{margin-top:44px;padding:22px 28px;border-radius:16px;background:var(--navy);color:#e9e4da;font-size:16px;line-height:1.6}.ea-aviso b{color:var(--gold-2)}.ea-aviso sup a{color:var(--gold-2)!important}
.ea-aviso+.ea-linha{margin-top:52px}
.ea-check.al svg{background:#0e1a2b;color:#e6c887}
.ea-comp{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:32px 48px;align-items:center;margin-top:60px;padding:32px 38px;border:2px solid #c9a66b;border-radius:20px;background:#fff;scroll-margin-top:120px}.ea-comp+.ea-prox{margin-top:24px}.ea-comp h2{font-size:32px;line-height:1.08;margin-bottom:8px}.ea-comp p{font-size:15.5px;line-height:1.6;color:#2d3644;max-width:560px}
.ea-comp .ct{display:grid;gap:12px;min-width:310px}.ea-comp .ct a{display:flex;align-items:center;gap:15px;padding:13px 20px;border-radius:12px;border:1px solid #cfc6b6;color:var(--navy);text-decoration:none;font-size:13.5px;line-height:1.35;transition:.2s}.ea-comp .ct a:hover{border-color:var(--navy)}.ea-comp .ct b{display:block;font-size:16.5px;font-weight:600}.ea-comp .ct svg{flex:none;width:27px;height:27px}.ea-comp .ct .zap{background:#17714a;border-color:#17714a;color:#fff}.ea-comp .ct .zap:hover{background:#125c3c}.ea-comp .ct .zap svg{fill:currentColor;stroke:none}
.ea-barras{list-style:none;display:grid;gap:16px}.ea-barras li{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:end;gap:6px 16px;font-size:14px;color:#565b65;line-height:1.4}.ea-barras b{display:block;font-size:15.5px;color:var(--navy)}.ea-barras strong{font-size:17px;color:var(--navy);font-variant-numeric:tabular-nums}.ea-barras i{grid-column:1/-1;height:12px;border-radius:6px;background:#ece7de;overflow:hidden}.ea-barras u{display:block;height:100%;border-radius:6px;background:var(--navy)}.ea-barras u.o{background:#b08d57}
.ea-trio{list-style:none;counter-reset:t;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:30px 36px}.ea-trio li{border-top:2px solid var(--pn2);padding-top:16px;font-size:15.5px;line-height:1.6;color:#2d3644}.ea-trio b{display:block;font-size:17px;color:var(--navy);margin-bottom:4px}
.ea-trio.num li{counter-increment:t;position:relative;padding-left:54px}.ea-trio.num li::before{content:counter(t);position:absolute;left:0;top:10px;font:700 46px/1 var(--serif);color:#b08d57;font-variant-numeric:lining-nums}
.ea-tempo{list-style:none;counter-reset:e;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:0;position:relative}.ea-tempo li{counter-increment:e;position:relative;padding:52px 18px 0 0;font-size:14.5px;line-height:1.5;color:#2d3644}.ea-tempo li::before{content:counter(e);position:absolute;left:0;top:0;z-index:1;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:var(--navy);color:var(--gold-2);font-weight:700;font-size:15px}.ea-tempo li:not(:last-child)::after{content:"";position:absolute;left:36px;right:0;top:17px;height:2px;background:#b08d57}.ea-tempo b{display:block;font-size:16.5px;color:var(--navy);margin-bottom:3px}
.ea-img{margin:0;padding:26px;border-radius:20px;background:#fff;border:1px solid var(--line)}.ea-img img{display:block;width:100%;height:auto}
.ea-linha+.ea-linha>.ea-img{height:auto}
.ea-passos.curto{gap:12px}.ea-passos.curto li{padding-left:42px;min-height:28px}.ea-passos.curto li::before{width:28px;height:28px;font-size:13.5px;top:-1px}.ea-passos.curto b{display:inline;font-size:inherit}
.ea-pilha{display:grid;grid-template-columns:1fr 1fr;gap:22px;text-align:center}.ea-pilha>div>p{font-weight:600;font-size:14.5px;margin-bottom:8px;color:var(--navy)}.ea-pilha .col{display:flex;flex-direction:column-reverse;gap:3px;height:300px;border-radius:10px;overflow:hidden}.ea-pilha .col div{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:0 14px;color:#fff;font-size:13.5px;min-height:0}.ea-pilha strong{display:block;margin-top:10px;font:700 27px/1 var(--serif);color:var(--navy);font-variant-numeric:lining-nums}
.ea-parc{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;align-items:end;height:248px}.ea-parc div{display:flex;flex-direction:column;justify-content:flex-end;text-align:center}.ea-parc i{display:block;margin-bottom:2px;min-height:2px}.ea-parc i:nth-child(2){border-radius:8px 8px 0 0}.ea-parc strong{font-size:16px;margin-bottom:6px;font-variant-numeric:tabular-nums}.ea-parc span{font-size:13.5px;margin-top:8px}
.ea-leg{list-style:none;display:flex;flex-wrap:wrap;gap:6px 18px;margin-top:16px;font-size:13.5px}.ea-leg i{display:inline-block;width:11px;height:11px;border-radius:3px;margin-right:7px}
.ea-regua{list-style:none;position:relative;padding-left:30px;display:grid;gap:12px}.ea-regua::before{content:"";position:absolute;left:8px;top:22px;bottom:22px;width:3px;background:#b08d57}.ea-regua li{position:relative;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:13px 18px;border-radius:12px;background:rgba(255,255,255,.7);font-size:15px}.ea-regua li::before{content:"";position:absolute;left:-29px;width:17px;height:17px;border-radius:50%;background:#fff;border:4px solid #b08d57}.ea-regua b{font-size:17px;white-space:nowrap}.ea-regua .ok{background:var(--navy);color:#fff}.ea-regua .ok::before{background:var(--navy)}
.ea-mom{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}.ea-mom>div{display:flex;flex-direction:column;border:1px solid var(--line);border-radius:18px;overflow:hidden;background:#fff}.ea-mom>div>div{padding:20px 22px;font-size:14.5px;line-height:1.5}.ea-mom b{display:block;font:700 24px/1.1 var(--serif);margin-bottom:5px}.ea-mom p{padding:18px 22px 0;flex:1;font-size:15px}.ea-mom a{margin:4px 22px 20px;font-weight:600;font-size:14.5px;color:var(--navy);text-decoration-color:var(--gold);text-underline-offset:5px;padding:8px 0}
.ea-vez{display:grid;gap:14px}.ea-vez>div{padding:18px 20px;border-radius:14px;background:rgba(255,255,255,.72)}.ea-vez>div>b{font:700 24px/1 var(--serif);margin-right:10px;font-variant-numeric:lining-nums}.ea-vez>div>span{font-size:14.5px}.ea-vez p{display:flex;align-items:center;gap:12px;margin:14px 0 8px!important}.ea-vez p>i{flex:0 0 2px;height:38px;background:#cbbf9f}.ea-p{position:relative;display:block;width:40px;height:44px}.ea-p svg{width:40px;height:44px;fill:var(--c);stroke:none}.ea-p b{position:absolute;left:0;right:0;bottom:3px;text-align:center;color:#fff;font-size:14px;line-height:1}.ea-vez small{font-size:13px;color:#565b65}
.ea-fontes{margin-top:30px;padding-top:22px;border-top:1px solid #ddd7cc}.ea-fontes h2{font-size:21px;margin-bottom:8px}.ea-fontes ol{display:grid;grid-template-columns:1fr 1fr;gap:6px 40px;padding-left:18px;font-size:13px;line-height:1.5;color:#565b65}.ea-fontes li{scroll-margin-top:130px}.ea-fontes a{color:inherit;text-underline-offset:3px;text-decoration-color:#cfc6b6}.ea-fontes li:target{color:var(--ac);font-weight:600}
/* Dúvidas: a mesma seção que ficava na página inicial, seguida dos artigos em cartões pequenos */
.fq{padding:138px 0 72px;background:#f9f6f0}
.fq-in{width:min(1320px,100% - 11vw);margin:0 auto;display:grid;grid-template-columns:minmax(0,.75fr) minmax(0,1.5fr);gap:56px;align-items:start}
.fq-olho{font-size:10px;letter-spacing:.3em;text-transform:uppercase;color:#7d7f86;font-weight:500;line-height:1.2;margin-bottom:18px}
.fq h1{font-family:var(--serif);font-weight:500;color:var(--navy);line-height:1.1;letter-spacing:-.005em;font-size:clamp(28px,2.6vw,38px);margin:0 0 14px}
.fq-lado>p{font-size:14.5px;line-height:1.7;color:#5a5e66;margin:0 0 20px}
.fq-bt{display:inline-flex;align-items:center;min-height:44px;border:1px solid #c9c4ba;border-radius:5px;padding:11px 18px;font-size:13px;font-weight:500;color:var(--navy);text-decoration:none;transition:.25s}.fq-bt:hover{background:var(--cream);transform:translateY(-1px)}
.fq-lista{border-top:1px solid #e6dfd3}.fq-lista details{border-bottom:1px solid #e6dfd3}
.fq-lista summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:18px;padding:20px 4px;font-size:16px;font-weight:500;color:var(--navy);min-height:44px;line-height:normal}
.fq-lista summary::-webkit-details-marker{display:none}
.fq-lista summary::after{content:"";flex:none;width:11px;height:11px;border-right:2px solid #b08d57;border-bottom:2px solid #b08d57;transform:rotate(45deg) translateY(-3px);transition:transform .25s}
.fq-lista details[open] summary::after{transform:rotate(-135deg) translateY(-3px)}
.fq-lista summary:focus-visible{outline:2px solid #b08d57;outline-offset:2px}
.fq-lista details p{margin:0;padding:0 40px 22px 4px;font-size:15px;line-height:1.75;color:#4a4e57;max-width:760px}
.fq-art{background:#fcfaf7;border-top:1px solid #e6dfd3;padding:52px 0 68px}.fq-art>div{width:min(1320px,100% - 11vw);margin:0 auto}
.fq-t{display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap;margin-bottom:24px}.fq-t h2{font-family:var(--serif);font-weight:600;font-size:clamp(28px,2.6vw,36px);line-height:1.1;color:var(--navy)}
.fq-car{position:relative}
.fq-cs{display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - 32px) / 3);gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding:4px 0 22px;margin-bottom:-22px}.fq-cs::-webkit-scrollbar{display:none}.fq-c{scroll-snap-align:start}
.fq-st{position:absolute;z-index:2;top:60px;width:46px;height:46px;margin-top:-23px;display:flex;align-items:center;justify-content:center;border:1px solid var(--line);border-radius:50%;background:#fff;color:var(--navy);box-shadow:0 8px 20px -8px rgba(14,26,43,.45);cursor:pointer;transition:background .2s,color .2s,opacity .2s}.fq-st.ant{left:-23px}.fq-st.prox{right:-23px}.fq-st:hover{background:var(--navy);color:#fff}.fq-st:disabled{opacity:0;pointer-events:none}.fq-st:focus-visible{outline:2px solid #b08d57;outline-offset:2px}.fq-st svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.fq-c{--ac:#7a5a1f;display:flex;align-items:stretch;min-width:0;min-height:112px;background:#fff;border:1px solid var(--line);border-radius:16px;overflow:hidden;text-decoration:none;color:var(--navy);transition:.25s}.fq-c:hover{transform:translateY(-2px);box-shadow:0 14px 28px -18px rgba(14,26,43,.4)}.fq-c.t-temporada{--ac:#0e5a63}.fq-c.t-centro{--ac:#24507f}
.fq-c .ph{flex:0 0 104px;position:relative;overflow:hidden;background:#16253b;border-radius:36px 0 0 0}.fq-c img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.fq-c .tx{display:flex;flex-direction:column;flex:1;min-width:0;padding:13px 16px 12px}.fq-c small{font-size:10px;line-height:1.3;letter-spacing:.14em;text-transform:uppercase;font-weight:700;color:var(--ac)}.fq-c b{font:700 18.5px/1.15 var(--serif);margin:5px 0 8px;text-wrap:balance}.fq-c i{margin-top:auto;font-style:normal;font-size:12.5px;line-height:1.3;font-weight:600;color:var(--ac)}
@media(max-width:1100px){.fq-c .ph{flex-basis:88px}.fq-c .tx{padding:12px 24px 12px 14px}.fq-c b{font-size:17px}}
@media(max-width:900px){.fq{padding:112px 0 44px}.fq-in{grid-template-columns:1fr;gap:20px}.fq-art{padding:40px 0 52px}}
@media(max-width:900px){.fq-cs{grid-template-rows:repeat(3,auto);grid-auto-columns:100%;gap:12px 16px}.fq-c .ph{flex-basis:104px}.fq-c b{font-size:18.5px}.fq-car{padding-bottom:58px}.fq-st{top:auto;bottom:0;margin:0}.fq-st.ant{left:calc(50% - 54px)}.fq-st.prox{right:calc(50% - 54px)}.fq-st:disabled{opacity:.35}}
/* Quem sou eu: a mesma seção que ficava na página inicial */
.ab{position:relative;overflow-x:clip;padding:126px 0 72px;background:linear-gradient(180deg,#0e1a2b 0,rgba(14,26,43,.55) 70px,rgba(14,26,43,0) 190px),linear-gradient(100deg,#7a7a7a 0%,#6f6f6f 22%,#4a4a4c 42%,#2a2a2c 60%,#1d1d1f 100%);color:#d9dde3}
.ab::before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 88% 8%,rgba(201,166,107,.12),transparent 50%);-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 220px);mask-image:linear-gradient(180deg,transparent 0,#000 220px)}
.ab-in{position:relative;width:min(1320px,100% - 11vw);margin:0 auto;display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.4fr);gap:56px;align-items:start}
.ab-foto{margin:0;position:relative;line-height:normal}
.ab-foto img{display:block;width:100%;max-width:440px;height:auto;margin:0 auto;-webkit-mask-image:linear-gradient(to bottom,#000 78%,transparent 100%);mask-image:linear-gradient(to bottom,#000 78%,transparent 100%)}
.ab-foto figcaption{position:relative;z-index:1;padding:6px 0 10px;margin-top:-34px;text-align:center}
.ab-foto figcaption::before{content:"";display:block;width:56px;height:1px;margin:0 auto 14px;background:linear-gradient(90deg,transparent,#c9a66b,transparent)}
.ab-foto figcaption b{display:block;font-family:var(--serif);font-size:26px;font-weight:600;color:#fff;line-height:1.1}
.ab-foto figcaption span{display:block;margin:4px 0 10px;font-size:10px;letter-spacing:.3em;text-transform:uppercase;color:#c9a66b}
.ab-foto .brand-creci{margin:0}
.ab-olho{font:500 10px/1.2 var(--sans);letter-spacing:.3em;text-transform:uppercase;color:#c9a66b;margin:0 0 18px}
.ab p{font-size:15.5px;line-height:1.75;color:#c3c9d2;margin:0 0 14px;max-width:620px}.ab p b{color:#fff;font-weight:500}
.ab-frase{margin:24px 0 30px;padding:4px 0 4px 20px;border-left:2px solid #c9a66b;font-family:var(--serif);font-weight:400;font-size:clamp(20px,1.9vw,25px);line-height:1.35;color:#fff;max-width:620px}
.ab-bts{display:flex;gap:12px;flex-wrap:wrap}
.ab-bt{display:inline-flex;align-items:center;gap:12px;background:#c9a66b;color:#0e1a2b;border-radius:5px;padding:14px 22px;font-size:13px;font-weight:500;line-height:normal;text-decoration:none;transition:.25s}.ab-bt:hover{background:#e6c887;transform:translateY(-1px)}
.ab-bt.b{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.35)}.ab-bt.b:hover{background:rgba(255,255,255,.08)}.ab-bt svg{width:15px;height:15px;flex:none}
.ab-num{list-style:none;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin:36px 0 0;padding:24px 0 0;border-top:1px solid rgba(255,255,255,.14);max-width:620px}
.ab-num li{border-left:1px solid rgba(255,255,255,.14);padding:2px 20px}.ab-num li:first-child{border-left:0;padding-left:0}
.ab-num b{display:block;font-size:clamp(32px,3vw,42px);font-weight:300;letter-spacing:-.02em;line-height:1;color:#e6c887;white-space:nowrap}.ab-num b small{font-size:14px;font-weight:400;letter-spacing:0;color:#c9ccd2;margin-left:5px}
.ab-num span{display:block;margin-top:12px;font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;line-height:1.5;color:#b9bcc2}
@media(max-width:900px){.ab{padding:108px 0 52px;background:linear-gradient(180deg,#0e1a2b 0,rgba(14,26,43,.5) 50px,rgba(14,26,43,0) 140px),linear-gradient(180deg,rgba(29,29,31,0) 38%,#2a2a2c 55%,#1d1d1f 72%),linear-gradient(95deg,#808080 0%,#707070 45%,#5a5a5a 100%)}.ab-in{grid-template-columns:1fr;gap:32px}.ab-foto{max-width:420px;width:100%}.ab-foto img{max-width:300px}}
@media(max-width:560px){.ab-num li{padding:2px 10px}.ab-num b{font-size:28px}.ab-num b small{display:block;margin:6px 0 0;font-size:12px}.ab-num span{margin-top:6px;font-size:9.5px;letter-spacing:.08em}}
.ea-jor{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px}
.ea-j{display:flex;flex-direction:column;min-width:0;border-radius:20px;overflow:hidden;background:#fff;border:1px solid var(--line);text-decoration:none;color:var(--navy);transition:.25s}.ea-j:hover{transform:translateY(-3px);box-shadow:0 18px 36px -20px rgba(14,26,43,.4)}
.ea-j .ph{display:block;position:relative;height:150px;overflow:hidden;border-radius:56px 0 0 0;background:#16253b}.ea-j .ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.ea-j .tx{position:relative;display:flex;flex-direction:column;flex:1;padding:18px 20px 20px}.ea-j em{position:absolute;right:18px;top:12px;font:700 46px/1 var(--serif);font-style:normal;color:#c9a66b;font-variant-numeric:lining-nums}.ea-j b{font:700 26px/1.05 var(--serif);padding-right:34px}.ea-j .tx>span{font-size:14.5px;line-height:1.45;color:#3b4350;margin:8px 0 14px}.ea-j i{margin-top:auto;font-style:normal;font-size:13.5px;font-weight:600;color:#7a5a1f}
.ea-j.gr{grid-column:span 2;grid-row:span 2}.ea-j.gr .ph{flex:1;height:auto;min-height:320px;border-radius:130px 0 0 0}.ea-j.gr .tx{flex:none;padding:26px 30px 28px}.ea-j.gr b{font-size:44px}.ea-j.gr em{font-size:88px;top:16px;right:26px}.ea-j.gr .tx>span{font-size:17px}
.ea-j.fx{grid-column:1/-1;flex-direction:row;background:var(--navy);border-color:var(--navy);color:#fff}.ea-j.fx .ph{flex:0 0 42%;height:auto;min-height:210px;border-radius:90px 0 0 0}.ea-j.fx .tx{justify-content:center;padding:30px 40px}.ea-j.fx b{font-size:36px}.ea-j.fx .tx>span{color:#c3cad4;font-size:17px}.ea-j.fx i{margin:0;color:var(--gold-2);font-size:14.5px}
.ea-chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:28px}.ea-chips a{padding:12px 18px;border-radius:99px;border:1px solid #cfc6b6;text-decoration:none;font-size:14px;font-weight:600;background:#fff}.ea-chips a:hover{border-color:var(--navy)}
.ea-tema{margin-top:52px;scroll-margin-top:120px}.ea-tema h2{font-size:34px;line-height:1.1}.ea-tema>p{color:#565b65;margin:6px 0 20px}
.ea-cards.n2,.ea-cards.n4{grid-template-columns:repeat(2,minmax(0,1fr))}.ea-cards.n4 .ea-c,.ea-cards.n2 .ea-c{flex-direction:row}.ea-cards.n4 .ph,.ea-cards.n2 .ph{aspect-ratio:auto;flex:0 0 42%;min-height:190px}
.ea-hub .ea-prox{grid-template-columns:minmax(0,1fr) minmax(0,.5fr)}
@media(max-width:1240px){.ea-j:not(.gr):not(.fx) b{font-size:22px}.ea-j:not(.gr) em{font-size:36px;right:13px;top:14px}.ea-j.gr .tx>span{padding-right:66px}.ea-tab.num th{white-space:normal;vertical-align:bottom}.ea-tab.num{font-size:13.5px}.ea-tab.num td,.ea-tab.num th{padding-left:8px;padding-right:8px}.ea-card{padding:28px 24px}.ea-linha,.ea-linha+.ea-linha{gap:36px}.ea-linha+.ea-linha>*+*{padding-left:36px}.ea-card .gr{font-size:60px}.ea-card .gr small{font-size:24px}}
@media(max-width:1000px){
  .ea-hero{grid-template-columns:1fr;gap:0;padding-left:0}.ea-tx{padding:30px 5.5vw 30px}.ea-lead{max-width:none}.ea-ft{min-height:0;aspect-ratio:16/10;margin-left:5.5vw;border-radius:90px 0 0 0}
  .ea-faixa{grid-template-columns:1fr;gap:26px;padding:30px 26px}.ea-faixa li:first-child{border:0}
  .ea-linha,.ea-linha+.ea-linha{grid-template-columns:1fr;gap:38px;margin-top:40px}.ea-linha+.ea-linha>*+*{border-left:0;padding-left:0;border-top:1px solid #ddd7cc;padding-top:36px}.ea-linha+.ea-linha>.ea-card+*{border:0}
  .ea-prox{grid-template-columns:minmax(0,.7fr) minmax(0,1.3fr)}.ea-prox .ea-zap{grid-column:1/-1;margin:0 30px;padding:22px 0 28px;border-left:0;border-top:1px solid #d5cfc4}
  .ea-comp{grid-template-columns:1fr;padding:28px 26px}.ea-comp .ct{grid-template-columns:1fr 1fr;min-width:0}
  .ea-linha>.ea-card,.ea-linha+.ea-linha>*+.ea-card{padding:30px 28px;border:0}.ea-linha+.ea-linha>*+.ea-img{border:1px solid var(--line);padding:22px}.ea-trio{grid-template-columns:1fr 1fr}.ea-mom{grid-template-columns:1fr}.ea-jor{grid-template-columns:1fr 1fr}.ea-tempo{grid-auto-flow:row;gap:20px}.ea-tempo li{padding:4px 0 0 54px;min-height:40px}.ea-tempo li:not(:last-child)::after{left:17px;right:auto;top:36px;bottom:-20px;width:2px;height:auto}
  .ea-cards,.ea-cards.n2,.ea-cards.n4{grid-template-columns:1fr 1fr}.ea-cards .ea-c,.ea-cards.n4 .ea-c,.ea-cards.n2 .ea-c{flex-direction:column}.ea-cards.n4 .ph,.ea-cards.n2 .ph{aspect-ratio:2/1;flex:none;min-height:0}
}
@media(max-width:640px){
  .ea{padding-top:78px}.ea h1{font-size:37px}.ea-lead{font-size:16px}.ea-ic{justify-content:space-between}.ea-ic li{flex:1;padding:0 8px;font-size:13px}.ea-ic li:first-child{padding-left:0}
  .ea-ft{aspect-ratio:4/3;border-radius:70px 0 0 0}.ea-ft figcaption{font-size:10px;right:8px;bottom:8px}
  .ea-faixa ul{grid-template-columns:1fr;gap:18px}.ea-faixa li{display:grid;grid-template-columns:38px minmax(0,1fr);column-gap:16px;text-align:left;padding:0;border:0}.ea-faixa li svg{grid-row:1/3}.ea-faixa li b{margin:0}
  .ea-card{padding:26px 20px}.ea-card.com-rosca{grid-template-columns:1fr}.ea-itens:not(.so){grid-template-columns:1fr}.ea-itens.so li{gap:10px;font-size:14px}.ea-itens.so svg{width:28px;height:28px}
  .ea-itens:not(.so) li{display:grid;grid-template-columns:34px minmax(0,1fr);column-gap:14px}.ea-itens:not(.so) svg{grid-row:1/3}.ea-itens:not(.so) b{margin:0}
  .ea-retro{grid-template-columns:1fr}.ea-retro em{transform:rotate(90deg);line-height:1}
  .ea-tab{font-size:13.5px}.ea-tab th{font-size:12px;padding:9px 8px}.ea-tab td{padding:10px 8px}.ea-tab.num{font-size:12px}.ea-tab.num th{white-space:normal;vertical-align:bottom}.ea-tab.num td{letter-spacing:-.02em}
  .ea-prox,.ea-hub .ea-prox{grid-template-columns:1fr}.ea-prox .im{min-height:180px}.ea-prox .tx{padding:26px 22px}.ea-prox .ea-zap{margin:0 22px}.ea-bt{width:100%;justify-content:center}
  .ea-autor{flex-wrap:wrap;gap:18px}.ea-autor img{width:84px;height:84px}.ea-autor>div{flex:1}.ea-autor em{flex-basis:100%;border-left:0;border-top:1px solid #d5cfc4;padding:18px 0 0;margin:0;font-size:19px}
  .ea-cards,.ea-cards.n2,.ea-cards.n4,.ea-trio,.ea-fontes ol{grid-template-columns:1fr}.ea-trio{gap:20px}.ea-linha>.ea-card,.ea-linha+.ea-linha>*+.ea-card{padding:26px 20px}.ea-comp{padding:24px 20px;margin-top:44px}.ea-comp h2{font-size:28px}.ea-comp .ct{grid-template-columns:1fr}.ea-comp .ct a{padding:13px 16px}.ea-comp .ct b{font-size:15.5px}.ea-aviso{padding:20px 22px}.ea-nav{gap:8px;margin-bottom:22px}.ea-nav a{padding:11px 13px 11px 11px;font-size:12.5px;gap:7px}.ea-pilha{gap:12px}.ea-pilha .col div{padding:0 9px;font-size:12px;gap:4px}.ea-img,.ea-linha+.ea-linha>*+.ea-img{padding:12px}
  .ea-jor{grid-template-columns:1fr}.ea-j.gr,.ea-j.fx{grid-column:auto;grid-row:auto}.ea-j.gr .ph{min-height:230px;border-radius:80px 0 0 0}.ea-j.gr .tx{padding:20px 22px 22px}.ea-j.gr b{font-size:36px}.ea-j.gr em{font-size:64px;right:20px}.ea-j.fx{flex-direction:column}.ea-j.fx .ph{flex:none;height:170px;min-height:0;border-radius:56px 0 0 0}.ea-j.fx .tx{padding:22px}.ea-j.fx b{font-size:30px}
  .ea-tab.q4{font-size:12px}.ea-tab.q4 th{font-size:11px;padding:8px 6px}.ea-tab.q4 td{padding:9px 6px}
}
@media(prefers-reduced-motion:reduce){.ea *{transition:none!important;animation:none!important}}
`;

const CTA = {
  analise: ['Analise seu perfil de compra', 'Informe renda e entrada e veja na hora o valor do imóvel que você pode comprar.', [['/#analise', 'Fazer minha análise', 'calculadora'], ['/#oportunidades', 'Ver imóveis']]],
  imoveis: ['Veja os imóveis com os números na mão', 'Cada ficha traz fotos, preço, custos e simulação. Com a análise pronta, o site mostra os imóveis dentro do seu perfil de compra.', [['/#oportunidades', 'Ver imóveis', 'casa'], ['/#analise', 'Fazer minha análise']]],
  visita: ['Chegue à visita com os números prontos', 'Faça a análise gratuita e depois escolha o imóvel, o dia e o horário.', [['/#analise', 'Fazer minha análise', 'calculadora'], ['/#oportunidades', 'Escolher o imóvel']]],
  planta: ['Qual é o seu perfil de compra?', 'Faça a análise gratuita ou veja os imóveis na planta.', [['/#analise', 'Fazer minha análise', 'calculadora'], ['/#ver-planta', 'Ver imóveis na planta']]],
  temporada: ['Quer investir para temporada?', 'Veja os imóveis com perfil para short stay ou faça a sua análise gratuita.', [['/#ver-temporada', 'Ver imóveis', 'casa'], ['/#analise', 'Fazer minha análise']]],
  centro: ['Quer investir no Centro do Rio?', 'Veja os imóveis selecionados na região ou faça a sua análise gratuita.', [['/#ver-centro', 'Ver imóveis no Centro', 'predio'], ['/#analise', 'Fazer minha análise']]]
};

export function gerarArtigos({ SITE, WHATS, SAIDA, CSS, TOPO, RODAPE, PIXELS = '', JS, ICO_WA, esc, fs, path, pastaCapas, juros = 12.3, tabelas = '', DOWN = { js: '', css: '' }, carteira = [] }) {
  const url = a => `/artigos/${a.slug}/`;
  const abs = u => (u.startsWith('/') ? SITE + u : u);
  const mini = u => u.replace(/=w\d+$/, '=w800');
  const img = (u, alt, foco, extra = '') => `<img src="${esc(u)}" alt="${esc(alt)}"${foco ? ` style="object-position:${foco}"` : ''}${extra}>`;
  const lista = Object.entries(ARTIGOS).map(([id, a]) => ({ id, ...a }));
  const tema = id => TEMAS.find(t => t.id === id);

  // mesma conta do simulador do site: SAC, 35 anos, 1ª parcela de até 30% da renda
  const R = n => 'R$ ' + Math.round(n).toLocaleString('pt-BR');
  const tabelaPlanta = vs => ({
    cab: ['Imóvel', 'Até as chaves (30%)', '1ª parcela', 'Renda*'],
    linhas: vs.map(v => { const f = v * .7, p = f / 420 + f * (Math.pow(1 + juros / 100, 1 / 12) - 1); return [R(v), R(v * .3), R(p), R(p / .3)]; }),
    nota: `*Renda familiar de referência. Valores de hoje, sem INCC, com os 70% financiados em 35 anos, juros de ${String(juros).replace('.', ',')}% ao ano pela Tabela SAC e 1ª parcela de até 30% da renda.`, num: true
  });

  const quadro = b => {
    if (b.html) return PROPRIO[b.html]();
    if (b.img) return `<figure class="ea-img"><img src="${b.img}" alt="${esc(b.alt)}" loading="lazy"></figure>`;
    if (b.trio !== undefined) return `<section><h2>${b.trio}</h2><ol class="ea-trio${b.num ? ' num' : ''}">${b.itens.map(([t, d]) => `<li><b>${t}</b>${d}</li>`).join('')}</ol></section>`;
    if (b.tempo) return `<section><h2>${b.tempo}</h2><ol class="ea-tempo">${b.itens.map(([t, d]) => `<li><b>${t}</b>${d}</li>`).join('')}</ol></section>`;
    if (b.barras) return `<section><h2>${b.barras}</h2><ul class="ea-barras">${b.itens.map(([t, d, v, w, c]) => `<li><span><b>${t}</b>${d}</span><strong>${v}</strong><i><u style="width:${w}%"${c ? ' class="o"' : ''}></u></i></li>`).join('')}</ul>${b.nota ? `<p class="ea-mini">${b.nota}</p>` : ''}</section>`;
    if (b.card) {
      const tx = `<p class="olho">${b.card}</p>` + (b.grande ? `<p class="gr">${b.antes ? `<small>${b.antes} </small>` : ''}${b.grande}${b.depois ? ` <small>${b.depois}</small>` : ''}</p>` : '');
      const itens = b.itens ? `<ul class="ea-itens${b.itens[0].length < 3 ? ' so' : ''}">${b.itens.map(([i, t, d]) => `<li>${ico(i)}${d ? `<b>${t}</b><span>${d}</span>` : t}</li>`).join('')}</ul>` : '';
      const p = (b.lista ? `<ul class="ea-check${b.alerta ? ' al' : ''}">${b.lista.map(x => `<li>${ico(b.alerta ? 'alerta' : 'check')}<span>${x}</span></li>`).join('')}</ul>` : '') + (b.texto ? `<p>${b.texto}</p>` : ''), v = b.visual ? VISUAL[b.visual]() : '';
      return `<aside class="ea-card${b.visual === 'rosca' ? ' com-rosca' : ''}">${b.visual === 'rosca' ? `<div>${tx}${p}</div>${v}` : b.grande ? tx + p + v : tx + itens + v + p}</aside>`;
    }
    if (b.tabela) {
      const t = b.tabelaPlanta ? { ...b, ...tabelaPlanta(b.tabelaPlanta) } : b;
      return `<section><h2>${t.tabela}</h2><table class="ea-tab${t.num ? ' num' : ''}${t.cab.length > 3 ? ' q4' : ''}"><thead><tr>${t.cab.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${t.linhas.map(l => `<tr>${l.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>${t.nota ? `<p class="ea-mini">${t.nota}</p>` : ''}</section>`;
    }
    return `<section><h2>${b.sec}</h2>${(b.p || []).map(x => `<p>${x}</p>`).join('')}` +
      (b.passos ? `<ol class="ea-passos">${b.passos.map(([t, d]) => `<li><b>${t}</b>${d}</li>`).join('')}</ol>` : '') +
      (b.lista ? `<ul class="ea-check">${b.lista.map(x => `<li>${ico('check')}<span>${x}</span></li>`).join('')}</ul>` : '') +
      (b.lista2 ? `<ol class="ea-passos curto">${b.lista2.map(x => `<li>${x}</li>`).join('')}</ol>` : '') +
      (b.visual ? VISUAL[b.visual]() : '') + (b.frase ? `<p class="ea-frase">${b.frase}</p>` : '') + '</section>';
  };

  // [1] vira link para a fonte 1
  const refs = (h, a) => (a.fontes ? h.replace(/ ?\[(\d+)\]/g, (x, n) => { if (!a.fontes[n - 1]) throw new Error(`Fonte [${n}] não existe em ${a.slug}`); return `<sup><a href="#fonte-${n}" aria-label="Fonte ${n}">${n}</a></sup>`; }) : h);
  const voltar = `<nav class="ea-nav" aria-label="Navegação dos artigos"><a href="/">${svg('<path d="M19 12H5M11 6l-6 6 6 6"/>')}Voltar para o site</a><a class="t" href="/artigos/">${svg('<path d="M4 5h7v6H4zM13 5h7v6h-7zM4 13h7v6H4zM13 13h7v6h-7z"/>')}Ler todos os artigos</a></nav>`;

  const cartao = a => `<a class="ea-c t-${a.tema}" href="${url(a)}"><div class="ph">${img(mini(a.foto), '', a.foco, ' loading="lazy"')}</div><div class="tx"><small>${esc(a.nome)}</small><b>${esc(a.sub || a.titulo)}</b><i>Ler artigo →</i></div></a>`;
  const zap = msg => `https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`;
  const blocoZap = msg => `<a class="ea-zap" href="${esc(zap(msg))}" target="_blank" rel="noopener">${ICO_WA}<b>Prefere conversar?</b>Fale comigo e vamos planejar juntos a sua compra.<br><u>Falar com o Artur</u></a>`;
  // os seis guias têm versão completa, enviada pelo Artur a quem pede
  const completo = a => `<section class="w ea-comp" id="artigo-completo"><div><h2>Solicite o artigo completo</h2><p>Você leu o resumo de <b>${esc(a.titulo)}</b>. Na versão completa, o tema aparece com mais detalhes e exemplos. Peça pelo contato que preferir e eu envio para você.</p></div>
  <div class="ct"><a class="zap" href="${esc(zap(`Olá, Artur! Li o resumo "${a.titulo}" no seu site e gostaria de receber o artigo completo.`))}" target="_blank" rel="noopener">${ICO_WA}<span>Pedir pelo WhatsApp<b>(21) 98331-5202</b></span></a><a href="mailto:arturconstante@gmail.com?subject=${encodeURIComponent('Artigo completo: ' + a.titulo)}&amp;body=${encodeURIComponent(`Olá, Artur! Li o resumo "${a.titulo}" no seu site e gostaria de receber o artigo completo.`)}">${ico('carta')}<span>Pedir por e-mail<b>arturconstante@gmail.com</b></span></a></div></section>
`;
  const AUTOR = `<div class="w ea-autor"><img src="/assets/artigos/artur.jpg" alt="Artur Constante" width="104" height="104" loading="lazy"><div><b>Artur Constante</b><span>Corretor de Imóveis<br>CRECI/RJ 58.783</span></div><em>Conhecimento para comprar.<br>Estratégia para investir. Segurança para construir patrimônio.</em></div>`;

  const casca = ({ titulo, descricao, caminho, imagem, tipo, ld, corpo, barra }) => `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${/Artur Constante/.test(titulo) ? esc(titulo) : esc(titulo) + ' | Artur Constante'}</title>
<meta name="description" content="${esc(descricao)}">
<link rel="canonical" href="${SITE}${caminho}">
<meta name="robots" content="index,follow">
<meta name="theme-color" content="#0b0d10">
<link rel="icon" type="image/svg+xml" href="/assets/artigos/favicon.svg">
<link rel="apple-touch-icon" href="/assets/artigos/artur.jpg">
<meta property="og:type" content="${tipo}">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="Artur Constante · Corretor de Imóveis">
<meta property="og:url" content="${SITE}${caminho}">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descricao)}">
<meta property="og:image" content="${esc(abs(imagem))}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,600&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<style>${CSS}${CSS_ART}</style>
</head>
<body>
${TOPO}
${corpo}
<div class="barra">${barra || `<a class="bt ouro" href="/#analise">Fazer minha análise</a><a class="bt borda" href="${caminho === '/artigos/' ? '/' : '/artigos/'}">${caminho === '/artigos/' ? 'Voltar para o site' : 'Todos os artigos'}</a>`}</div>
${PIXELS}
${RODAPE}
<script>${JS}</script>
</body>
</html>
`;
  const resumo = t => (t.length <= 158 ? t : t.slice(0, 155).replace(/\s+\S*$/, '') + '…');

  const pagina = a => {
    const t = tema(a.tema), c = CTA[a.cta];
    const mesmos = lista.filter(x => x.id !== a.id && x.tema === a.tema), outros = lista.filter(x => x.tema !== a.tema);
    const pos = lista.filter(x => x.tema === a.tema).findIndex(x => x.id === a.id);
    const rel = [...mesmos.slice(pos), ...mesmos.slice(0, pos), ...outros].slice(0, 3);
    const foto2 = a.tema === 'comprador' ? (a.id === 'custos' ? ARTIGOS.planejamento : ARTIGOS.custos) : a.tema === 'centro' ? ARTIGOS.planta : a.id === 'planta' ? ARTIGOS.empreendimentos : a.id === 'analise' ? ARTIGOS.zonasul : ARTIGOS.analise;
    return casca({
      titulo: a.sub ? `${a.titulo}: ${a.sub.charAt(0).toLowerCase() + a.sub.slice(1)}` : a.titulo, descricao: resumo(a.lead), caminho: url(a), imagem: a.foto, tipo: 'article',
      ld: { '@context': 'https://schema.org', '@type': 'Article', headline: a.titulo, description: resumo(a.lead), image: abs(a.foto), articleSection: t.nome, inLanguage: 'pt-BR', mainEntityOfPage: SITE + url(a), author: { '@type': 'Person', name: 'Artur Constante', jobTitle: 'Corretor de Imóveis', url: SITE }, publisher: { '@type': 'RealEstateAgent', name: 'Artur Constante', url: SITE } },
      corpo: `<main class="ea ${a.tema}">
<header class="ea-hero">
  <div class="ea-tx">
    ${voltar}
    <p class="olho">${a.sub ? esc(t.nome) : 'Educação imobiliária'}</p>
    <h1>${esc(a.titulo)}</h1>${a.sub ? `\n    <p class="ea-sub">${esc(a.sub)}</p>` : ''}
    <p class="ea-lead">${a.lead}</p>
    <ul class="ea-ic">${a.icones.map(([i, n]) => `<li>${ico(i)}${n}</li>`).join('')}</ul>
  </div>
  <figure class="ea-ft">${img(a.foto, a.credito || '', a.foco, ' fetchpriority="high"')}${a.credito ? `<figcaption>${esc(a.credito)}</figcaption>` : ''}</figure>
</header>
<section class="w ea-faixa"><div><h2>Por que isso é importante?</h2><p>${a.faixa}</p></div><ul>${a.dest.map(([i, n, d]) => `<li>${ico(i)}<b>${n}</b><span>${d}</span></li>`).join('')}</ul></section>
${refs(a.linhas.map(l => l.aviso ? `<p class="w ea-aviso"><b>${l.aviso[0]}</b> ${l.aviso[1]}</p>` : `<div class="w ea-linha${l.length < 2 ? ' uma' : ''}">${l.map(quadro).join('\n')}</div>`).join('\n'), a)}
${a.sub ? completo(a) : ''}<section class="w ea-prox"><div class="im">${img(mini(foto2.foto), '', foto2.foco, ' loading="lazy"')}</div>
  <div class="tx"><p class="olho">Próximo passo</p><h2>${c[0]}</h2><p>${c[1]}</p><div class="ea-bts">${c[2].map(([h, n, i], k) => `<a class="ea-bt${k ? ' b' : ''}" href="${h}">${i ? ico(i) : ''}${n}</a>`).join('')}</div></div>
  ${blocoZap(`Olá, Artur! Li o artigo "${a.titulo}" no site e gostaria de conversar. ${SITE}${url(a)}`)}
</section>
${AUTOR}
${a.fontes ? `<section class="w ea-fontes"><h2>Fontes</h2><ol>${a.fontes.map(([n, u], i) => `<li id="fonte-${i + 1}"><a href="${esc(u)}" target="_blank" rel="noopener">${n}</a></li>`).join('')}</ol></section>` : ''}
<p class="w ea-nota">${a.nota || 'Conteúdo informativo. Rentabilidade e valorização não são garantidas e dependem de ocupação, sazonalidade, gestão e condições de mercado.'}</p>
<section class="w ea-mais"><div class="ea-mais-t"><h2>Continue lendo</h2>${voltar}</div><div class="ea-cards">${rel.map(cartao).join('')}</div></section>
</main>` });
  };

  const central = () => casca({
    titulo: 'Educação imobiliária: artigos para comprar e investir', descricao: 'Artigos em linguagem simples sobre compra na planta, análise de investimento, locação por temporada e as regiões do Rio de Janeiro.', caminho: '/artigos/', imagem: ARTIGOS.planta.foto, tipo: 'website',
    ld: { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Educação imobiliária', url: SITE + '/artigos/', inLanguage: 'pt-BR', hasPart: lista.map(a => ({ '@type': 'Article', headline: a.titulo, url: SITE + url(a) })) },
    corpo: `<main class="ea ea-hub"><div class="w"><header class="ea-tx">
    <nav class="ea-nav" aria-label="Navegação"><a href="/">${svg('<path d="M19 12H5M11 6l-6 6 6 6"/>')}Voltar para o site</a></nav>
    <h1>Entenda antes de comprar.</h1>
    <p class="ea-lead">Artigos curtos, em linguagem simples, para você decidir com informação.</p>
    <nav class="ea-chips" aria-label="Temas">${TEMAS.map(t => `<a href="#${t.id}">${esc(t.nome)}</a>`).join('')}</nav></header>
    ${TEMAS.map(t => { const x = lista.filter(a => a.tema === t.id); if (!x.length) return '';
      const topo = `<section class="ea-tema" id="${t.id}"><h2>${esc(t.nome)}</h2><p>${esc(t.texto)}</p>`;
      if (t.id !== 'comprador') return `${topo}<div class="ea-cards n${x.length % 2 ? 3 : 2}">${x.map(cartao).join('')}</div></section>`;
      return `${topo}<div class="ea-jor">${x.map((a, i) => `<a class="ea-j${i === 0 ? ' gr' : ''}${a.passo ? '' : ' fx'}" href="${url(a)}"><span class="ph">${img(i ? mini(a.foto) : a.foto, '', a.foco, i > 4 ? ' loading="lazy"' : '')}</span><span class="tx">${a.passo ? `<em>${a.passo}</em>` : ''}<b>${esc(a.titulo)}</b><span>${esc(a.sub)}</span><i>Ler artigo →</i></span></a>`).join('')}</div></section>`; }).join('\n')}
    <section class="ea-prox"><div class="tx"><p class="olho">Próximo passo</p><h2>Analise seu perfil de compra</h2><p>Informe renda e entrada e veja na hora o valor do imóvel que você pode comprar.</p><div class="ea-bts"><a class="ea-bt" href="/#analise">${ico('calculadora')}Fazer minha análise</a></div></div>${blocoZap('Olá, Artur! Estou lendo os artigos do seu site e gostaria de conversar.')}</section>
    </div>${AUTOR}<div style="height:60px"></div></main>` });

  // ---------- Quem sou eu (arturconstante.com/quemsoueu) ----------
  const perfil = () => {
    const falar = esc(zap('Olá, Artur! Vi a sua página no site e gostaria de um atendimento consultivo.'));
    const intro = 'Corretor de imóveis no Rio de Janeiro, com 14 anos de experiência e mais de R$ 40 milhões em VGV. Atendimento consultivo para morar ou investir.';
    return casca({
      titulo: 'Quem sou eu: Artur Constante, corretor de imóveis no Rio', descricao: intro, caminho: '/quemsoueu/', imagem: '/assets/artigos/artur.jpg', tipo: 'profile',
      ld: { '@context': 'https://schema.org', '@type': 'ProfilePage', url: SITE + '/quemsoueu/', inLanguage: 'pt-BR', mainEntity: { '@type': 'Person', name: 'Artur Constante', jobTitle: 'Corretor de Imóveis', description: intro, image: SITE + '/assets/artigos/artur.jpg', url: SITE + '/quemsoueu/', telephone: '+55 21 98331-5202', email: 'arturconstante@gmail.com', identifier: 'CRECI/RJ 58.783', areaServed: 'Rio de Janeiro' } },
      barra: `<a class="bt ouro" href="${falar}" target="_blank" rel="noopener">Fale comigo</a><a class="bt borda" href="/">Voltar para o site</a>`,
      corpo: `<main class="ab"><div class="ab-in">
    <figure class="ab-foto"><img src="/assets/artigos/artur-retrato.webp" alt="Artur Constante, corretor de imóveis no Rio de Janeiro" width="880" height="1564" fetchpriority="high"><figcaption><b>Artur Constante</b><span>Corretor de Imóveis</span><em class="brand-creci">CRECI/RJ 58.783</em></figcaption></figure>
    <div>
      <h1 class="ab-olho">Quem sou eu</h1>
      <p>Sou <b>Artur Constante</b>, corretor de imóveis no Rio de Janeiro, com 14 anos de experiência e uma trajetória marcada por resultados.</p>
      <p>Atuo na comercialização de imóveis residenciais e de investimento, oferecendo atendimento consultivo para quem deseja realizar o sonho da casa própria ou construir patrimônio por meio de investimentos imobiliários.</p>
      <p>Minha especialidade é identificar oportunidades com potencial de <b>rentabilidade, valorização e geração de renda</b> por meio da locação por temporada, em plataformas como Airbnb e Booking.com.</p>
      <p>Trabalho de um jeito simples: antes de qualquer visita, você sabe quanto pode investir, quanto vai pagar por mês e quanto o imóvel pode render.</p>
      <blockquote class="ab-frase">Foi por isso que desenvolvi a análise gratuita disponível neste site. Assim, nossa conversa começa pelo que realmente faz sentido para você, com clareza sobre os cenários financeiros, os custos envolvidos e o potencial de cada oportunidade, antes mesmo de agendarmos uma visita.</blockquote>
      <div class="ab-bts"><a class="ab-bt" href="/#analise">Fazer minha análise gratuita</a><a class="ab-bt b" href="${falar}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 00-8.7 15l-1.3 5 5.1-1.3A10 10 0 1012 2z"/></svg>Falar com o Artur</a></div>
      <ul class="ab-num">
        <li><b>14<small>anos</small></b><span>de atuação no mercado imobiliário</span></li>
        <li><b>+40<small>mi em VGV</small></b><span>em valor geral de vendas</span></li>
        <li><b>100%<small>análise</small></b><span>números orientando cada decisão</span></li>
      </ul>
    </div>
  </div></main>` });
  };

  // ---------- Dúvidas (arturconstante.com/duvidas) ----------
  const duvidas = () => {
    const descricao = 'Respostas diretas sobre renda, entrada, FGTS, ITBI, financiamento, compra na planta e locação por temporada no Rio de Janeiro.';
    const falar = esc(zap('Olá, Artur! Vim pelo site e tenho uma dúvida sobre compra de imóvel.'));
    return casca({
      titulo: 'Dúvidas frequentes sobre a compra de imóveis', descricao, caminho: '/duvidas/', imagem: '/assets/artigos/analise.jpg', tipo: 'website',
      ld: { '@context': 'https://schema.org', '@type': 'FAQPage', url: SITE + '/duvidas/', inLanguage: 'pt-BR', mainEntity: DUVIDAS.map(d => ({ '@type': 'Question', name: d.p, acceptedAnswer: { '@type': 'Answer', text: d.r } })) },
      barra: `<a class="bt ouro" href="${falar}" target="_blank" rel="noopener">Tirar uma dúvida</a><a class="bt borda" href="/">Voltar para o site</a>`,
      corpo: `<main><section class="fq"><div class="fq-in">
  <div class="fq-lado">
    <div class="fq-olho">Dúvidas frequentes</div>
    <h1>O que todo comprador pergunta.</h1>
    <p>Respostas diretas sobre renda, entrada, FGTS, custos e compra na planta. Ficou alguma dúvida? Me chama no WhatsApp.</p>
    <a class="fq-bt" href="${falar}" target="_blank" rel="noopener">Tirar uma dúvida</a>
  </div>
  <div class="fq-lista">
${DUVIDAS.map(d => `    <details><summary>${esc(d.p)}</summary><p>${esc(d.r)}</p></details>`).join('\n')}
  </div>
</div></section>
<section class="fq-art" aria-labelledby="fq-art"><div>
  <div class="fq-t"><h2 id="fq-art">Artigos</h2><a class="fq-bt" href="/artigos/">Ver todos os artigos</a></div>
  <div class="fq-car"><button type="button" class="fq-st ant" aria-label="Artigos anteriores" disabled><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>
  <div class="fq-cs">
${TEMAS.flatMap(t => lista.filter(a => a.tema === t.id)).map(a => `    <a class="fq-c t-${a.tema}" href="${url(a)}"><span class="ph">${img(a.foto.replace(/=w\d+$/, '=w400'), '', a.foco, ' loading="lazy"')}</span><span class="tx"><small>${esc(a.nome)}</small><b>${esc(a.sub || a.titulo)}</b><i>Ler artigo →</i></span></a>`).join('\n')}
  </div>
  <button type="button" class="fq-st prox" aria-label="Próximos artigos"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div>
</div></section></main>
<script>
(function(){ var c=document.querySelector('.fq-cs'), a=document.querySelector('.fq-st.ant'), p=document.querySelector('.fq-st.prox');
  function ver(){ a.disabled=c.scrollLeft<4; p.disabled=c.scrollLeft>c.scrollWidth-c.clientWidth-4; }
  function ir(d){ c.scrollBy({left:d*(c.clientWidth+16),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}); }
  a.onclick=function(){ ir(-1); }; p.onclick=function(){ ir(1); };
  c.addEventListener('scroll',ver,{passive:true}); addEventListener('resize',ver); ver(); })();
</script>` });
  };

  // ---------- grava ----------
  fs.rmSync(path.join(SAIDA, 'artigos'), { recursive: true, force: true });
  fs.cpSync(pastaCapas, path.join(SAIDA, 'assets', 'artigos'), { recursive: true });
  const gravar = (rel, html) => { const d = path.join(SAIDA, rel); fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(path.join(d, 'index.html'), html.replace(/R\$ (?=\d)/g, 'R$\u00a0')); };
  for (const a of lista) {
    if (a.foto.startsWith('/assets/artigos/') && !fs.existsSync(path.join(SAIDA, a.foto))) throw new Error(`Falta a foto do artigo "${a.slug}": suba a pasta scripts/capas inteira.`);
    gravar(url(a), pagina(a));
  }
  gravar('/artigos/', central());
  fs.rmSync(path.join(SAIDA, 'quemsoueu'), { recursive: true, force: true });
  gravar('/quemsoueu/', perfil());
  fs.rmSync(path.join(SAIDA, 'duvidas'), { recursive: true, force: true });
  gravar('/duvidas/', duvidas());
  fs.rmSync(path.join(SAIDA, 'financiamento'), { recursive: true, force: true });
  gravar('/financiamento/', paginaFinanciamento({ casca, esc, zap, tabelas, DOWN, carteira }));
  fs.rmSync(path.join(SAIDA, 'investidor'), { recursive: true, force: true });
  gravar('/investidor/', paginaInvestidor({ casca, esc, zap, tabelas, DOWN, carteira }));
  return ['/investidor/', '/financiamento/', '/quemsoueu/', '/duvidas/', '/artigos/', ...lista.map(url)];
}
