// Simulador do investidor (arturconstante.com/investidor): página "Investimento Imobiliário".
// Tabelas de cartório, ITBI e teto do SFH vêm do index.html. Juros mínimo 9% a.a., como no resto do site.
// Renda fixa de referência: Selic 13,75% (Copom, dez/2026) → 100% do CDI líquido de IR de 15% ≈ 11,6% a.a.

const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const ZAP = '<path d="M12 2a10 10 0 00-8.7 15l-1.3 5 5.1-1.3A10 10 0 1012 2z" fill="currentColor" stroke="none"/>';
const IC = {
  aq: '<path d="M4 11l8-7 8 7v9H4zM10 20v-6h4v6"/>',
  fin: '<path d="M3 10l9-6 9 6zM5 10v8M10 10v8M14 10v8M19 10v8M3 21h18"/>',
  op: '<path d="M3 19V6M3 15h18v4M21 15v-2a3 3 0 0 0-3-3h-8v5"/><circle cx="6.5" cy="11.5" r="1.6"/>',
  val: '<path d="M4 20V14M9 20v-8M14 20v-6M19 20V9M4 10l5-4 4 3 7-6M16 3h4v4"/>',
  ind: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',
  dec: '<path d="M12 3v18M5 8l7-5 7 5M5 8l-2 6h4zM19 8l-2 6h4z"/>',
};

const CSS = `
.iv{background:#f4f1ea;color:#0e1a2b;padding:118px 0 70px}
.iv .w{width:min(1320px,100% - 8vw);margin:0 auto}
.iv svg{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.iv-graf svg rect{stroke:none}.iv-k small{flex-wrap:wrap}
.iv-mig{font-size:12.5px;color:#7d7f86;margin-bottom:12px}.iv-mig a{color:#7a5a1f;text-decoration:none}
.iv-top{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;flex-wrap:wrap;margin-bottom:22px}
.iv h1{color:#0e1a2b;font-family:var(--serif);font-weight:600;font-size:clamp(34px,4vw,50px);line-height:1.05;margin:0 0 8px}
.iv-lead{font-size:15.5px;line-height:1.6;color:#4a4e57;max-width:680px;margin:0}
.iv-modo{display:inline-grid;grid-template-columns:1fr 1fr;background:#fff;border:1px solid #e4dccd;border-radius:12px;padding:4px;gap:4px}
.iv-modo button,.iv-tg button{border:0;border-radius:9px;background:transparent;font:600 13.5px var(--sans);color:#5a5e66;cursor:pointer;padding:10px 16px}
.iv-modo button.on,.iv-tg button.on{background:#0e1a2b;color:#fff}
.iv-kpi{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-bottom:18px}
.iv-k{background:#fff;border:1px solid #ebe4d8;border-radius:16px;padding:18px 20px}
.iv-k small{display:flex;justify-content:space-between;gap:8px;font-size:12px;color:#7d7f86;margin-bottom:8px}
.iv-k b{display:block;font-size:clamp(24px,2.3vw,32px);font-weight:600;letter-spacing:-.02em;white-space:nowrap}
.iv-k span{display:block;font-size:12.5px;color:#7d7f86;margin-top:4px}
.iv-tag{display:inline-block;font-size:11px;font-weight:700;border-radius:99px;padding:3px 9px;background:#e6f2ef;color:#0e5a63}.iv-tag.m{background:#fbf0dc;color:#8a5a16}.iv-tag.r{background:#f8e3df;color:#9a3324}
.iv-g{display:grid;grid-template-columns:minmax(0,350px) minmax(0,1fr);gap:18px;align-items:start}
.iv-in{position:sticky;top:96px;background:#fff;border:1px solid #ebe4d8;border-radius:18px;padding:8px 18px 18px;max-height:calc(100vh - 112px);overflow:auto;scrollbar-width:thin}
.iv-in details{border-bottom:1px solid #f0ebe1}.iv-in details:last-of-type{border-bottom:0}
.iv-in summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:10px;padding:15px 0;font-weight:600;font-size:14.5px}
.iv-in summary::-webkit-details-marker{display:none}.iv-in summary svg{width:18px;height:18px;color:#9a7a3f}
.iv-in summary::after{content:"";margin-left:auto;width:8px;height:8px;border-right:2px solid #b08d57;border-bottom:2px solid #b08d57;transform:rotate(45deg);transition:.2s}.iv-in details[open] summary::after{transform:rotate(-135deg)}
.iv-f{display:grid;gap:12px;padding:0 0 16px}
.iv-f label,.iv-lb{display:block;font-size:12px;font-weight:600;color:#3d414a;margin-bottom:5px}
.iv-f input,.iv-f select{width:100%;height:42px;border:1px solid #d9d2c5;border-radius:9px;background:#fff;padding:0 12px;font:500 14.5px var(--sans);color:#0e1a2b;outline:0}
.iv-f input:focus,.iv-f select:focus{border-color:#c9a66b;box-shadow:0 0 0 3px rgba(201,166,107,.2)}
.iv-2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.iv-tg{display:grid;grid-template-columns:1fr 1fr;background:#f3eee5;border-radius:9px;padding:3px;gap:3px}.iv-tg button{padding:9px 6px;font-size:13px}
.iv-f small{display:block;font-size:11.5px;color:#8b8d93;margin-top:4px;line-height:1.4}.iv-f small.av{color:#8a5a16;font-weight:600}
.iv-so-t,.iv-so-a{display:contents}
.iv-p{display:grid;gap:18px;grid-template-columns:minmax(0,1fr)}.iv-g>*{min-width:0}
.iv-c{background:#fff;border:1px solid #ebe4d8;border-radius:18px;padding:24px}
.iv-ch{display:flex;align-items:center;gap:12px;margin-bottom:16px}.iv-ch i{width:38px;height:38px;border-radius:10px;background:#f5efe3;color:#7a5a1f;display:flex;align-items:center;justify-content:center;flex:none}.iv-ch i svg{width:20px;height:20px}
.iv-ch h2{font-family:var(--serif);font-weight:600;font-size:clamp(22px,2vw,27px);margin:0;line-height:1.1}.iv-ch p{margin:2px 0 0;font-size:13px;color:#7d7f86}
.iv-res{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:22px;align-items:stretch}
.iv-ver{border-radius:16px;padding:22px;color:#fff;background:#0e5a63;display:flex;flex-direction:column;gap:6px}.iv-ver.m{background:#8a5a16}.iv-ver.r{background:#7a2f22}
.iv-ver small{font-size:11px;letter-spacing:.18em;text-transform:uppercase;font-weight:700;opacity:.8}.iv-ver>b{font-family:var(--serif);font-size:clamp(28px,2.8vw,36px);font-weight:600;line-height:1.05}.iv-ver p b{font-weight:700}.iv-ver p{margin:4px 0 0;font-size:14px;line-height:1.55;opacity:.92}
.iv-fin{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:#ebe4d8;border:1px solid #ebe4d8;border-radius:14px;overflow:hidden}
.iv-fin div{background:#fbf8f2;padding:12px 14px}.iv-fin small{display:block;font-size:11.5px;color:#7d7f86;margin-bottom:3px}.iv-fin b{font-size:17px;font-weight:600;font-variant-numeric:tabular-nums}
.iv-graf{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:18px}
.iv-graf svg{display:block;width:100%;height:auto;overflow:visible}.iv-graf text{font:11px var(--sans);fill:#7d7f86;stroke:none}
.iv-lg{display:flex;gap:16px;flex-wrap:wrap;font-size:12.5px;color:#4a4e57;margin-bottom:8px}.iv-lg i{display:inline-block;width:14px;height:3px;border-radius:2px;vertical-align:middle;margin-right:6px}
.iv-it{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.iv-it div{border:1px solid #f0ebe1;border-radius:12px;padding:12px 14px;background:#fcfaf6;min-width:0}
.iv-it small{display:flex;gap:7px;font-size:12px;color:#6c6f76;line-height:1.35}.iv-it small em{font-style:normal;font-weight:700;color:#b08d57;font-size:11px;min-width:16px}
.iv-it b{display:block;margin-top:6px;font-size:17.5px;font-weight:600;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}.iv-it span{display:block;font-size:11.5px;color:#8b8d93;margin-top:2px;line-height:1.35}
.iv-it div.d{background:#0e1a2b;border-color:#0e1a2b}.iv-it div.d small{color:#c9a66b}.iv-it div.d b{color:#fff}.iv-it div.d span{color:#aab3c0}
.iv-tab{width:100%;border-collapse:collapse;font-size:14px}.iv-tab th,.iv-tab td{padding:11px 10px;text-align:right;border-bottom:1px solid #f0ebe1;font-variant-numeric:tabular-nums;white-space:nowrap}.iv-tab th:first-child,.iv-tab td:first-child{text-align:left;white-space:normal}
.iv-tab thead th{font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#7d7f86;font-weight:600}.iv-tab thead th.re{color:#0e1a2b}.iv-tab td.re{background:#fbf6ec;font-weight:600}
.iv-aviso{border-left:3px solid #c9a66b;background:#fff;border-radius:0 14px 14px 0;padding:16px 20px;font-size:13px;line-height:1.65;color:#5a5e66}.iv-aviso b{color:#0e1a2b}
.iv-cta{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:18px;background:linear-gradient(120deg,#0e1a2b,#1b2d45);color:#fff;border-radius:18px;padding:26px 30px}
.iv-cta h2{font-family:var(--serif);font-weight:600;font-size:clamp(22px,2.2vw,28px);margin:0 0 4px}.iv-cta p{margin:0;color:#c3c9d2;font-size:14px}.iv-cta div:last-child{display:flex;gap:10px;flex-wrap:wrap}
.iv-bt{display:inline-flex;align-items:center;gap:9px;min-height:44px;padding:11px 18px;border-radius:8px;font-size:14px;font-weight:600;text-decoration:none;background:#c9a66b;color:#0e1a2b}.iv-bt:hover{background:#e6c887}.iv-bt.b{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.35)}.iv-bt svg{width:16px;height:16px}
@media(max-width:1180px){.iv-it{grid-template-columns:1fr 1fr}.iv-graf{grid-template-columns:1fr}}
@media(max-width:980px){.iv-g{grid-template-columns:minmax(0,1fr)}.iv-in{position:static;max-height:none}.iv-kpi{grid-template-columns:repeat(2,minmax(0,1fr))}.iv-res{grid-template-columns:minmax(0,1fr)}}
@media(max-width:560px){.iv{padding:100px 0 50px}.iv .w{width:calc(100% - 32px)}.iv-c{padding:18px 16px}.iv-it{grid-template-columns:1fr}.iv-fin{grid-template-columns:1fr}.iv-k{padding:14px}.iv-k b{font-size:20px;white-space:normal}.iv-modo{width:100%}.iv-modo button{padding:10px 6px}.iv-tab{font-size:12.5px}.iv-tab th,.iv-tab td{padding:9px 5px}}
`;

import { ICO_DL } from './download.mjs';

export function paginaInvestidor({ casca, esc, zap, tabelas, rendaFixa = 11.6, DOWN = { js: '', css: '' } }) {
  if (!/var FAIXAS/.test(tabelas)) throw new Error('Simulador do investidor: não achei as tabelas de cartório no index.html.');
  const falar = esc(zap('Olá, Artur! Usei o simulador do investidor no seu site e quero analisar um imóvel para investir.'));
  const ico = k => svg(IC[k]);
  const m = (id, rot, v, dica = '') => `<div><label for="${id}">${rot}</label><input id="${id}" type="text" inputmode="numeric" data-m value="${v ? 'R$ ' + v.toLocaleString('pt-BR') : ''}" placeholder="R$ 0">${dica ? `<small>${dica}</small>` : ''}</div>`;
  const p = (id, rot, v, dica = '') => `<div><label for="${id}">${rot}</label><input id="${id}" type="text" inputmode="decimal" value="${String(v).replace('.', ',')}">${dica ? `<small${id === 'jur' ? ' class="av" id="jurAv"' : ''}>${dica}</small>` : (id === 'jur' ? '<small class="av" id="jurAv"></small>' : '')}</div>`;
  const grupo = (k, t, corpo, aberto) => `<details${aberto ? ' open' : ''}><summary>${ico(k)}${t}</summary><div class="iv-f">${corpo}</div></details>`;
  const BT = `<button type="button" class="dl-bt" data-pdf="#ivForm,.iv-p>.iv-c" data-pdf-titulo="Simulador do investidor" data-pdf-tipo="Simulador do investidor">${ICO_DL}Baixar relatório em PDF</button>`;
  const card = (k, n, t, sub, corpo) => `<section class="iv-c" aria-labelledby="ivt-${k}"><div class="iv-ch"><i>${ico(k)}</i><div><h2 id="ivt-${k}">${n}. ${t}</h2><p>${sub}</p></div></div>${corpo}</section>`;

  const corpo = `<style>${CSS}${DOWN.css}.iv-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}.iv-acoes{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.iv-ch .dl-bt{margin-left:auto}@media(max-width:560px){.iv-ch{flex-wrap:wrap}.iv-ch .dl-bt{margin-left:0}}</style>
<main class="iv"><div class="w">
  <nav class="iv-mig" aria-label="Você está em"><a href="/">Início</a> › Investimento Imobiliário</nav>
  <div class="iv-top"><div><h1>Investimento Imobiliário</h1><p class="iv-lead">O simulador para quem compra pensando em rentabilidade: aquisição, financiamento, renda de aluguel, valorização e a comparação com a renda fixa, num só painel.</p></div>
    <div class="iv-acoes"><div class="iv-modo" id="modo" role="group" aria-label="Tipo de locação"><button type="button" data-v="temporada" class="on" aria-pressed="true">Locação por temporada</button><button type="button" data-v="tradicional" aria-pressed="false">Aluguel tradicional</button></div>${BT}</div></div>

  <div class="iv-kpi" aria-live="polite">
    <div class="iv-k"><small>Capital necessário</small><b id="k1"></b><span>entrada, documentação e mobília</span></div>
    <div class="iv-k"><small>Renda mensal estimada</small><b id="k2"></b><span id="k2s"></span></div>
    <div class="iv-k"><small>Rentabilidade anual <span class="iv-tag" id="k3t"></span></small><b id="k3"></b><span id="k3s"></span></div>
    <div class="iv-k"><small>Prazo de retorno</small><b id="k4"></b><span>só com a renda do aluguel</span></div>
  </div>

  <div class="iv-g">
    <form class="iv-in" id="ivForm" onsubmit="return false" aria-label="Dados do investimento"><h2 class="iv-sr">Dados do investimento</h2>
      ${grupo('aq', 'Aquisição', `${m('vV', 'Valor de compra do imóvel', 600000)}
        <div><span class="iv-lb">Forma de compra</span><div class="iv-tg" id="forma" role="group" aria-label="Forma de compra"><button type="button" data-v="fin" class="on" aria-pressed="true">Financiado</button><button type="button" data-v="vista" aria-pressed="false">À vista</button></div></div>
        <div class="iv-2 so-fin"><div>${m('vE', 'Entrada', 300000).replace(/^<div>|<\/div>$/g, '')}</div>${p('vEp', 'Entrada (%)', '50%')}</div>
        ${m('vM', 'Mobília e reforma', 45000)}
        <label class="iv-lb" style="display:flex;gap:8px;align-items:flex-start;font-weight:500"><input type="checkbox" id="vSfh" style="width:17px;height:17px;margin:0;accent-color:#0e1a2b"> Primeiro imóvel pelo SFH (desconto de 50% no cartório)</label>`, true)}
      ${grupo('fin', 'Financiamento', `<div class="iv-2">${p('jur', 'Juros ao ano (%)', 12.3)}<div><label for="prz">Prazo</label><select id="prz">${[10, 15, 20, 25, 30, 35].map(a => `<option value="${a * 12}"${a === 35 ? ' selected' : ''}>${a} anos</option>`).join('')}</select></div></div>
        <div><span class="iv-lb">Sistema</span><div class="iv-tg" id="sis" role="group" aria-label="Sistema de amortização"><button type="button" data-v="sac" class="on" aria-pressed="true">SAC</button><button type="button" data-v="price" aria-pressed="false">Price</button></div></div>
        <div class="iv-2">${m('seg', 'Seguros e taxas/mês', 150)}${m('tar', 'Tarifas do banco', 3500)}</div>
        <small>Seguros MIP e DFI, taxa de administração e avaliação do imóvel. Entram no CET.</small>`)}
      ${grupo('op', 'Operação e custos', `<div class="iv-so-t"><div class="iv-2">${m('dia', 'Diária média', 400)}${p('ocu', 'Ocupação (%)', 65)}</div></div>
        <div class="iv-so-a" hidden><div class="iv-2">${m('alu', 'Aluguel mensal', 3800)}${p('vac', 'Vacância (%)', 6)}</div></div>
        <div class="iv-2">${p('adm', 'Plataforma e gestão (%)', 20)}${p('imp', 'Impostos sobre a renda (%)', 10)}</div>
        <div class="iv-2">${m('con', 'Condomínio/mês', 800)}${m('ipt', 'IPTU/mês', 150)}</div>
        ${m('ctz', 'Contas, limpeza e manutenção/mês', 600)}
        ${p('rea', 'Reajuste anual da renda e custos (%)', 5, 'IPCA projetado pelo Boletim Focus: perto de 5% ao ano.')}`)}
      ${grupo('val', 'Valorização e venda', `<div class="iv-2">${p('vlz', 'Valorização ao ano (%)', 6)}<div><label for="hor">Horizonte</label><select id="hor">${[5, 10, 15, 20].map(a => `<option value="${a}"${a === 10 ? ' selected' : ''}>${a} anos</option>`).join('')}</select></div></div>
        <div class="iv-2">${p('cor', 'Corretagem na venda (%)', 6)}${p('irg', 'IR sobre o ganho (%)', 15)}</div>`)}
      ${grupo('ind', 'Comparação', `${p('rfx', 'Renda fixa líquida (% a.a.)', rendaFixa, 'Referência: 100% do CDI com a Selic a 13,75%, já descontado o IR de 15%. Também é a taxa de desconto do VPL.')}`)}
    </form>

    <div class="iv-p">
      <section class="iv-c" aria-labelledby="ivt-res"><div class="iv-ch"><i>${ico('dec')}</i><div><h2 id="ivt-res">Resultado do investimento</h2><p id="resSub"></p></div>${BT}</div>
        <div class="iv-res"><div class="iv-ver" id="ver"></div><div class="iv-fin" id="fin"></div></div>
      </section>
      <section class="iv-c"><div class="iv-graf">
        <div><div class="iv-lg"><span><i style="background:#0e1a2b"></i>Patrimônio com o imóvel</span><span><i style="background:#c9a66b"></i>Mesmo capital na renda fixa</span></div><div id="g1"></div></div>
        <div><div class="iv-lg"><span><i style="background:#0e5a63"></i>Fluxo de caixa por ano</span><span><i style="background:#c97a5a"></i>Ano negativo</span></div><div id="g2"></div></div>
      </div></section>
      ${card('aq', 1, 'Aquisição', 'Quanto custa entrar no investimento', '<div class="iv-it" id="s1"></div>')}
      ${card('fin', 2, 'Financiamento', 'O custo do dinheiro emprestado', '<div class="iv-it" id="s2"></div>')}
      ${card('op', 3, 'Rentabilidade', 'O que o imóvel gera todo mês, no 1º ano', '<div class="iv-it" id="s3"></div>')}
      ${card('val', 4, 'Valorização', 'O imóvel ao fim do horizonte', '<div class="iv-it" id="s4"></div>')}
      ${card('ind', 5, 'Indicadores de investimento', 'Para comparar com qualquer outra aplicação', '<div class="iv-it" id="s5"></div>')}
      ${card('dec', 6, 'Comparativo e decisão', 'Três cenários e a renda fixa lado a lado', '<div style="overflow-x:auto"><table class="iv-tab" id="s6"></table></div><div class="iv-it" id="s6b" style="margin-top:14px"></div>')}
      <div class="iv-aviso"><b>Simulação estimativa.</b> Diária, ocupação, aluguel e valorização são hipóteses: troque pelos números do imóvel que você está avaliando. Impostos simplificados (o IR sobre aluguel de pessoa física segue a tabela progressiva, e o ganho de capital tem reduções previstas em lei). Locação por temporada depende das regras do condomínio. Nada aqui é recomendação de investimento.</div>
      <div class="iv-cta"><div><h2>Quer analisar um imóvel de verdade?</h2><p>Eu levanto os números do imóvel e do bairro e montamos juntos o seu cenário.</p></div><div><a class="iv-bt" href="/#ver-temporada">Ver imóveis para temporada</a><a class="iv-bt b" href="${falar}" target="_blank" rel="noopener">${svg(ZAP)}Falar com o Artur</a></div></div>
    </div>
  </div>
</div></main>
<script>
(function(){
'use strict';
${tabelas}
function faixa(v,t){ for(var i=0;i<FAIXAS.length;i++){ if(v<=FAIXAS[i]) return t[i]; } return null; }
function custos(p,sfh){ var itbi=p*ALIQUOTA_ITBI, e=faixa(p,ESCRITURA), r=faixa(p,REGISTRO); if(e===null||r===null){ e=p*0.006; r=p*0.006; } if(sfh){ e/=2; r/=2; } return itbi+e+r; }
var $=function(id){ return document.getElementById(id); };
function num(t){ var d=String(t||'').replace(/[^\\d]/g,''); return d?+d:0; }
function dec(t){ var v=parseFloat(String(t||'').replace(/[^\\d,.-]/g,'').replace(',','.')); return isNaN(v)?0:v; }
function R(n){ return (n<0?'− ':'')+'R$ '+Math.round(Math.abs(n)).toLocaleString('pt-BR'); }
function Rk(n){ var a=Math.abs(n); return (n<0?'− ':'')+(a>=1e6?'R$ '+(a/1e6).toLocaleString('pt-BR',{maximumFractionDigits:2})+' mi':R(a)); }
function P(n,c){ return n==null||!isFinite(n)?'—':(Math.round(n*(c==null?10:Math.pow(10,c)))/(c==null?10:Math.pow(10,c))).toLocaleString('pt-BR')+'%'; }
function anos(m){ if(m==null) return 'acima de 50 anos'; var a=Math.floor(m/12), r=m%12; return (a?a+(a===1?' ano':' anos'):'')+(a&&r?' e ':'')+(r?r+(r===1?' mês':' meses'):'')||'imediato'; }
function sel(id){ var b=$(id).querySelector('.on'); return b?b.dataset.v:''; }
function mens(a){ return Math.pow(1+a/100,1/12)-1; }
function anual(m){ return (Math.pow(1+m,12)-1)*100; }
/* taxa interna de um fluxo mensal (bisseção) */
function tir(F){ var npv=function(r){ var s=0,d=1; for(var k=0;k<F.length;k++){ s+=F[k]/d; d*=1+r; } return s; }, a=-0.2, b=0.2, fa=npv(a), fb=npv(b); if(!isFinite(fa)||!isFinite(fb)||fa*fb>0) return null; for(var i=0;i<100;i++){ var c=(a+b)/2, fc=npv(c); if(fa*fc<=0){ b=c; } else { a=c; fa=fc; } } return (a+b)/2; }
function ler(){
  var modo=sel('modo'), V=num($('vV').value), vista=sel('forma')==='vista';
  return { modo:modo, V:V, vista:vista, E:vista?V:Math.min(V,num($('vE').value)), M:num($('vM').value), sfh:$('vSfh').checked&&V<=TETO_SFH,
    j:Math.max(9,Math.min(30,dec($('jur').value)||12.3)), n:+$('prz').value, sis:sel('sis'), seg:num($('seg').value), tar:num($('tar').value),
    dia:num($('dia').value), ocu:Math.min(100,Math.max(0,dec($('ocu').value)))/100, alu:num($('alu').value), vac:Math.min(100,Math.max(0,dec($('vac').value)))/100,
    adm:dec($('adm').value)/100, imp:dec($('imp').value)/100, fixo:num($('con').value)+num($('ipt').value)+num($('ctz').value), rea:dec($('rea').value)/100,
    vlz:dec($('vlz').value)/100, H:+$('hor').value, cor:dec($('cor').value)/100, irg:dec($('irg').value)/100, rf:dec($('rfx').value) };
}
function receitaBase(d){ return d.modo==='temporada'?d.dia*30.4*d.ocu:d.alu*(1-d.vac); }
function sim(d){
  var doc=custos(d.V,d.sfh), fin=d.vista?0:Math.max(0,d.V-d.E), tar=fin?d.tar:0, C0=d.E+doc+d.M+tar;
  var i=mens(d.j), n=d.n, amF=fin/n, pmt=fin?(i?fin*i/(1-Math.pow(1+i,-n)):fin/n):0, saldo=fin, jurT=0, pagoT=0, p1=0, pU=0;
  var rec0=receitaBase(d), rf=mens(d.rf), F=[-C0], cum=-C0, pay=null, conta=0, H=d.H*12, anos1=[], fluxoAno=0, vb=[], noi1=0, cf1=0, rec1=0, saldoH=0, contaH=0, jurH=0;
  var finF=[fin-tar];
  for(var k=1;k<=600;k++){
    var ano=Math.floor((k-1)/12), cresc=Math.pow(1+d.rea,ano), rec=rec0*cresc, opex=rec*(d.adm+d.imp)+d.fixo*cresc, noi=rec-opex, ds=0;
    if(saldo>0.01){ var ju=saldo*i, am=d.sis==='sac'?amF:pmt-ju; if(am>saldo) am=saldo; ds=am+ju; saldo-=am; jurT+=ju; pagoT+=ds; if(k===1) p1=ds; pU=ds; ds+=d.seg; finF.push(-(am+ju+d.seg)); if(k<=H) jurH+=ju; }
    var cf=noi-ds;
    if(k<=12){ noi1+=noi; cf1+=cf; rec1+=rec; }
    if(k<=H){ conta=conta*(1+rf)+cf; fluxoAno+=cf; F.push(cf); if(k%12===0){ anos1.push(fluxoAno); fluxoAno=0; var vt=d.V*Math.pow(1+d.vlz,k/12); vb.push(vt-saldo+conta); } if(k===H){ saldoH=saldo; contaH=conta; } }
    cum+=cf; if(pay===null&&cum>=0) pay=k;
  }
  var cet=fin?tir(finF):null, Vf=d.V*Math.pow(1+d.vlz,d.H), custoAq=d.V+doc+d.M, ganho=Vf-custoAq, ir=Math.max(0,ganho)*d.irg, venda=Vf*(1-d.cor)-ir, lucroVenda=venda-custoAq;
  F[F.length-1]+=venda-saldoH;
  var tm=tir(F), patr=venda-saldoH+contaH, rfF=C0*Math.pow(1+d.rf/100,d.H), lucro=patr-C0, equiv=C0>0&&patr>0?(Math.pow(patr/C0,1/d.H)-1)*100:null;
  var vpl=0, dd=1; for(var q=0;q<F.length;q++){ vpl+=F[q]/dd; dd*=1+rf; }
  var parcMes=p1+(fin?d.seg:0), fixos=d.fixo, pctC=1-d.adm-d.imp, eq=pctC>0?(fixos+parcMes)/pctC:null;
  return { d:d, doc:doc, fin:fin, tar:tar, C0:C0, custoAq:custoAq, p1:p1, pU:pU, pagoT:pagoT, jurT:jurT, cet:cet, saldoH:saldoH, rec0:rec0, rec1:rec1, noi1:noi1, cf1:cf1,
    yb:rec1/d.V*100, yl:noi1/custoAq*100, cap:noi1/d.V*100, pay:pay, Vf:Vf, ganho:ganho, ir:ir, venda:venda, lucroVenda:lucroVenda, tir:tm==null?null:anual(tm), vpl:vpl,
    patr:patr, rfF:rfF, lucro:lucro, roi:C0?lucro/C0*100:null, coc:C0?cf1/C0*100:null, equiv:equiv, anos:anos1, vb:vb, eq:eq, oport:rfF-C0 };
}
function veredito(s){ var t=s.tir, rf=s.d.rf; if(t==null||s.patr<=0) return ['r','Pouco atrativo','Pouco atrativo']; if(t>=rf+2) return ['','Investimento atrativo','Atrativo']; if(t>=rf-0.5) return ['m','Investimento moderado','Moderado']; return ['r','Investimento pouco atrativo','Pouco atrativo']; }
function liquidez(V){ return V<=800000?['Alta','imóveis até R$ 800 mil costumam vender em até 6 meses']:V<=2000000?['Média','de 6 a 12 meses, conforme bairro e preço']:['Baixa','acima de 12 meses: público comprador menor']; }
function it(id,L){ $(id).innerHTML=L.map(function(x){ return '<div'+(x[4]?' class="d"':'')+'><small><em>'+x[0]+'</em>'+x[1]+'</small><b>'+x[2]+'</b>'+(x[3]?'<span>'+x[3]+'</span>':'')+'</div>'; }).join(''); }
function linhaG(id,H,a,b){
  var el=$(id), W=Math.max(280,el.clientWidth||600), Hh=W<480?180:220, all=[0].concat(a,b), mx=Math.max.apply(null,all)*1.08||1, mn=Math.min(0,Math.min.apply(null,all));
  var x=function(t){ return 46+t/H*(W-56); }, y=function(v){ return 10+(1-(v-mn)/(mx-mn))*(Hh-34); }, g='';
  for(var t=0;t<=3;t++){ var v=mn+(mx-mn)*t/3; g+='<line x1="46" x2="'+W+'" y1="'+y(v)+'" y2="'+y(v)+'" stroke="#efe9df"/><text x="40" y="'+(y(v)+4)+'" text-anchor="end">'+(Math.abs(v)>=1e6?(v/1e6).toFixed(1).replace('.',',')+' mi':Math.round(v/1000)+' mil')+'</text>'; }
  for(var k=0;k<=H;k+=H>10?5:H>5?2:1) g+='<text x="'+x(k)+'" y="'+(Hh-6)+'" text-anchor="middle">'+(k?'ano '+k:'hoje')+'</text>';
  [[a,'#0e1a2b'],[b,'#c9a66b']].forEach(function(s){ var d='M'+x(0)+' '+y(s[0][0]); for(var k=1;k<s[0].length;k++) d+='L'+x(k).toFixed(1)+' '+y(s[0][k]).toFixed(1); g+='<path d="'+d+'" fill="none" stroke="'+s[1]+'" stroke-width="2.6"/>'; });
  el.innerHTML='<svg viewBox="0 0 '+W+' '+Hh+'" role="img" aria-label="Patrimônio ao longo do horizonte">'+g+'</svg>';
}
function barrasG(id,A){
  var el=$(id), W=Math.max(260,el.clientWidth||400), Hh=W<480?180:220, mx=Math.max(0,Math.max.apply(null,A)), mn=Math.min(0,Math.min.apply(null,A)), sp=(mx-mn)||1, y=function(v){ return 12+(1-(v-mn)/sp)*(Hh-36); }, bw=(W-50)/A.length, g='';
  g+='<line x1="44" x2="'+W+'" y1="'+y(0)+'" y2="'+y(0)+'" stroke="#d9d2c5"/>';
  [mx,mn].forEach(function(v){ if(v) g+='<text x="38" y="'+(y(v)+4)+'" text-anchor="end">'+Math.round(v/1000)+' mil</text>'; });
  A.forEach(function(v,k){ var x=46+k*bw+bw*.18, h=Math.abs(y(v)-y(0)); g+='<rect x="'+x.toFixed(1)+'" y="'+Math.min(y(v),y(0)).toFixed(1)+'" width="'+(bw*.64).toFixed(1)+'" height="'+Math.max(1,h).toFixed(1)+'" rx="3" fill="'+(v<0?'#c97a5a':'#0e5a63')+'"/>'; if(A.length<=10||(k+1)%5===0) g+='<text x="'+(x+bw*.32)+'" y="'+(Hh-6)+'" text-anchor="middle">'+(k+1)+'</text>'; });
  el.innerHTML='<svg viewBox="0 0 '+W+' '+Hh+'" role="img" aria-label="Fluxo de caixa anual">'+g+'</svg>';
}
var entPct=true;
function tudo(){
  var V=num($('vV').value);
  if(entPct){ var e=Math.round(V*Math.min(100,dec($('vEp').value))/100); $('vE').value=e?R(e):''; } else $('vEp').value=V?P(num($('vE').value)/V*100,0):'';
  $('jurAv').textContent=dec($('jur').value)&&dec($('jur').value)<9?'A taxa mínima é de 9% ao ano.':'';
  var vSfh=$('vSfh'); vSfh.disabled=V>TETO_SFH;
  var d=ler(), s=sim(d), tp=d.modo==='temporada';
  var pe=sim(Object.assign({},d,tp?{ocu:Math.max(0,d.ocu-0.15)}:{alu:d.alu*0.85},{vlz:Math.max(0,d.vlz-0.03)}));
  var ot=sim(Object.assign({},d,tp?{ocu:Math.min(1,d.ocu+0.1)}:{alu:d.alu*1.1},{vlz:d.vlz+0.02}));
  var v=veredito(s), lq=liquidez(d.V);
  $('k1').textContent=R(s.C0); $('k2').textContent=R(s.cf1/12); $('k2s').textContent=s.cf1<0?'aporte médio por mês no 1º ano':'no bolso por mês, já pagas as parcelas';
  $('k3').textContent=P(s.equiv); $('k3t').textContent=v[2]; $('k3t').className='iv-tag'+(v[0]?' '+v[0]:''); $('k3s').textContent='renda fixa: '+P(d.rf)+' ao ano';
  $('k4').textContent=anos(s.pay);
  var dif=s.patr-s.rfF;
  $('resSub').textContent='Em '+d.H+' anos, '+(tp?'com locação por temporada':'com aluguel tradicional')+(d.vista?', compra à vista':', compra financiada');
  $('ver').className='iv-ver'+(v[0]?' '+v[0]:''); $('ver').innerHTML='<small>Indicador de viabilidade</small><b>'+v[1]+'</b><p>A taxa interna de retorno é de <b>'+P(s.tir)+' ao ano</b>, contra '+P(d.rf)+' da renda fixa. '+(dif>=0?'O imóvel termina '+Rk(dif)+' à frente.':'A renda fixa termina '+Rk(-dif)+' à frente.')+'</p>';
  $('fin').innerHTML=[['Capital necessário',R(s.C0)],['Renda mensal estimada',R(s.cf1/12)],['Patrimônio projetado',Rk(s.patr)],['Lucro líquido projetado',Rk(s.lucro)],['Rentabilidade anual',P(s.equiv)],['Prazo de retorno',anos(s.pay)],['Renda fixa no mesmo prazo',Rk(s.rfF)],['Diferença para a renda fixa',(dif>=0?'+ ':'')+Rk(dif)]].map(function(x){ return '<div><small>'+x[0]+'</small><b>'+x[1]+'</b></div>'; }).join('');
  var rfL=[s.C0]; for(var t=1;t<=d.H;t++) rfL.push(s.C0*Math.pow(1+d.rf/100,t));
  linhaG('g1',d.H,[s.C0].concat(s.vb),rfL); barrasG('g2',s.anos);
  it('s1',[[1,'Valor de compra',R(d.V)],[2,'Custo total de aquisição',R(s.custoAq),'compra, documentação e mobília'],[3,'Valor de entrada',R(d.E),d.vista?'compra à vista':P(d.V?d.E/d.V*100:0,0)+' do imóvel'],[4,'ITBI e cartório',R(s.doc),'ITBI de 3% e tabela do TJ-RJ'+(d.sfh?', com desconto do SFH':'')],[5,'Mobília e reforma',R(d.M)],[6,'Valor total investido',R(s.C0),'saído do seu bolso'+(s.tar?', com tarifas do banco':''),1]]);
  it('s2',s.fin?[[7,'Saldo devedor',R(s.fin),'no fim do horizonte: '+R(s.saldoH)],[8,'Taxa de juros',P(d.j)+' a.a.',(d.sis==='sac'?'Tabela SAC':'Tabela Price')+' em '+d.n/12+' anos'],[9,'Custo efetivo total (CET)',P(s.cet==null?null:anual(s.cet))+' a.a.','com seguros e tarifas'],[10,'Valor das parcelas',R(s.p1+d.seg),d.sis==='sac'?'1ª parcela · a última: '+R(s.pU+d.seg):'fixa, com seguros',1],[11,'Total pago no financiamento',Rk(s.pagoT),'sem os seguros'],[12,'Juros totais pagos',Rk(s.jurT)]]:[[7,'Saldo devedor','R$ 0','compra à vista'],[8,'Taxa de juros','—'],[9,'CET','—'],[10,'Parcelas','—'],[11,'Total pago','—'],[12,'Juros','R$ 0']]);
  it('s3',[[13,tp?'Receita mensal estimada':'Aluguel mensal estimado',R(s.rec0),tp?R(d.dia)+' × 30 noites × '+P(d.ocu*100,0)+' de ocupação':'já descontada a vacância'],[14,'Rentabilidade bruta (yield)',P(s.yb)+' a.a.','receita do ano ÷ preço'],[15,'Rentabilidade líquida',P(s.yl)+' a.a.','lucro operacional ÷ custo total'],[16,'Cap rate',P(s.cap)+' a.a.','lucro operacional ÷ valor do imóvel'],[17,'Payback',anos(s.pay),'tempo para o aluguel devolver o capital'],[18,'Fluxo de caixa',R(s.cf1/12)+'/mês',R(s.cf1)+' no 1º ano, após parcelas e custos',1],[19,'Vacância estimada',P((tp?1-d.ocu:d.vac)*100,0),tp?'noites sem hóspede no mês':'meses sem inquilino']]);
  it('s4',[[20,'Valorização projetada',P(d.vlz*100)+' a.a.'],[21,'Valor futuro do imóvel',Rk(s.Vf),'em '+d.H+' anos'],[22,'Ganho de capital',Rk(s.ganho),'valor futuro − custo de aquisição'],[23,'Preço estimado de revenda',Rk(s.Vf*(1-d.cor)),'já descontada a corretagem de '+P(d.cor*100,0)],[24,'Lucro líquido na venda',Rk(s.lucroVenda),'após corretagem e IR de '+Rk(s.ir),1]]);
  it('s5',[[25,'ROI',P(s.roi),'lucro total ÷ capital investido'],[26,'TIR',P(s.tir)+' a.a.','taxa interna de retorno',1],[27,'VPL',Rk(s.vpl),'descontado a '+P(d.rf)+' a.a.: '+(s.vpl>=0?'cria valor':'destrói valor')],[28,'Custo de oportunidade',Rk(s.oport),'o que o capital renderia na renda fixa'],[29,'Liquidez estimada',lq[0],lq[1]],[30,'Retorno sobre capital próprio',P(s.coc)+' a.a.','caixa do 1º ano ÷ capital investido']]);
  var col=function(f){ return '<td>'+f(pe)+'</td><td class="re">'+f(s)+'</td><td>'+f(ot)+'</td>'; };
  $('s6').innerHTML='<thead><tr><th>Cenários (itens 31 a 33)</th><th>Pessimista</th><th class="re">Realista</th><th>Otimista</th></tr></thead><tbody>'+
    '<tr><td>'+(tp?'Ocupação':'Aluguel')+' / valorização</td>'+col(function(x){ return (tp?P(x.d.ocu*100,0):R(x.d.alu))+' / '+P(x.d.vlz*100,0); })+'</tr>'+
    '<tr><td>Fluxo de caixa no 1º ano</td>'+col(function(x){ return R(x.cf1/12)+'/mês'; })+'</tr>'+
    '<tr><td>Patrimônio em '+d.H+' anos</td>'+col(function(x){ return Rk(x.patr); })+'</tr>'+
    '<tr><td>TIR</td>'+col(function(x){ return P(x.tir); })+'</tr>'+
    '<tr><td>Viabilidade</td>'+col(function(x){ return veredito(x)[2]; })+'</tr></tbody>';
  it('s6b',[[34,'Comparação com a renda fixa',(dif>=0?'+ ':'')+Rk(dif),'patrimônio do imóvel − renda fixa ('+Rk(s.rfF)+')',1],[35,'Patrimônio acumulado',Rk(s.patr),'imóvel vendido, dívida quitada e caixa acumulado'],[36,'Rentabilidade anual equivalente',P(s.equiv)+' a.a.','crescimento médio do capital por ano'],[37,'Ponto de equilíbrio',s.eq==null?'—':tp?P(Math.min(999,s.eq/(d.dia*30.4)*100),0)+' de ocupação':R(s.eq/(1-d.vac||1))+'/mês',tp?'ocupação mínima para o caixa não ficar negativo':'aluguel mínimo para o caixa não ficar negativo']]);
}
function marcar(g,v){ [].forEach.call(g.children,function(b){ var on=b.dataset.v===v; b.classList.toggle('on',on); b.setAttribute('aria-pressed',on); }); }
function modoUI(){ var tp=sel('modo')==='temporada'; document.querySelector('.iv-so-t').hidden=!tp; document.querySelector('.iv-so-a').hidden=tp; document.querySelector('.iv-so-t').style.display=tp?'':'none'; document.querySelector('.iv-so-a').style.display=tp?'none':''; }
function formaUI(){ var v=sel('forma')==='vista'; document.querySelectorAll('.so-fin').forEach(function(e){ e.style.display=v?'none':''; }); var f=document.querySelector('#ivForm details:nth-of-type(2)'); f.style.opacity=v?'.45':''; }
var raf=0; function agendar(){ cancelAnimationFrame(raf); raf=requestAnimationFrame(tudo); }
document.querySelectorAll('#ivForm input,#ivForm select').forEach(function(el){
  el.addEventListener('input',function(){
    if(el.hasAttribute('data-m')){ var p=el.selectionStart, L=el.value.length, v=num(el.value); el.value=v?R(v):''; try{ var q=Math.max(0,p+el.value.length-L); el.setSelectionRange(q,q); }catch(e){} }
    if(el.id==='vE') entPct=false; if(el.id==='vEp') entPct=true; agendar(); });
  el.addEventListener('change',agendar);
});
var PADRAO={temporada:{adm:'20',con:800,ipt:150,ctz:600},tradicional:{adm:'10',con:0,ipt:0,ctz:80}};
document.querySelectorAll('.iv-tg,.iv-modo').forEach(function(g){ g.addEventListener('click',function(e){ var b=e.target.closest('button'); if(!b) return; marcar(g,b.dataset.v);
  if(g.id==='modo'){ var pd=PADRAO[b.dataset.v]; $('adm').value=pd.adm; ['con','ipt','ctz'].forEach(function(k){ $(k).value=pd[k]?R(pd[k]):''; }); modoUI(); }
  if(g.id==='forma') formaUI(); tudo(); }); });
var larg=innerWidth; addEventListener('resize',function(){ if(Math.abs(innerWidth-larg)>40){ larg=innerWidth; agendar(); } });
if(location.hash==='#tradicional') document.querySelector('#modo [data-v=tradicional]').click();
modoUI(); formaUI(); tudo();
})();
</script>
<script>${DOWN.js}</script>`;

  return casca({
    titulo: 'Investimento Imobiliário: simulador de rentabilidade para investidores',
    descricao: 'Simule a rentabilidade de um imóvel para investir no Rio: aluguel por temporada ou tradicional, financiamento, cap rate, payback, TIR, VPL, valorização e comparação com a renda fixa.',
    caminho: '/investidor/', imagem: '/assets/artigos/analise.jpg', tipo: 'website',
    ld: { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Simulador do investidor imobiliário', url: 'https://arturconstante.com/investidor/', applicationCategory: 'FinanceApplication', operatingSystem: 'Web', inLanguage: 'pt-BR', offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' }, author: { '@type': 'Person', name: 'Artur Constante' } },
    barra: `<a class="bt ouro" href="/#ver-temporada">Imóveis para temporada</a><a class="bt borda" href="${falar}" target="_blank" rel="noopener">Falar com o Artur</a>`,
    corpo,
  });
}
