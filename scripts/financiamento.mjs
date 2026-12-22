// Central de Financiamento Imobiliário (arturconstante.com/financiamento).
// Um simulador por vez, em abas, com as mesmas peças das simulações das páginas de imóvel
// (topo azul, cabeçalho "Simulações", cartões .im-box, campos .im-ctrl, faixa .im-rendamin).
// Tabelas de cartório, ITBI e teto do SFH vêm do index.html. Juros 12,3% a.a. (mínimo 9%), parcela até 30% da renda, entrada mínima 20%.
import { ICO_DL } from './download.mjs';
import { aj, CSS_EXTRA, botoesShare, conviteZap, seletorImovel, jsExtra } from './simuladores-extra.mjs';

export const CSS_ABAS = `
.simul,.iv-g{--n:#0e1a2b;--g:#b08d57;--l:#e9e3d8;--m:#6c6f76}
.sm-tabs{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px}
.sm-tabs button{border:1px solid rgba(255,255,255,.28);background:transparent;color:#dfe4ea;border-radius:99px;padding:9px 16px;font:500 13px var(--sans);cursor:pointer;transition:background .2s,color .2s,border-color .2s}
.sm-tabs button:hover{border-color:var(--gold)}
.sm-tabs button.on{background:var(--gold);border-color:var(--gold);color:var(--navy);font-weight:600}
.sm-tabs button:focus-visible{outline:2px solid var(--gold-2);outline-offset:2px}
.sm-aba{display:none}.sm-aba.on{display:block}
.sm-det{margin-top:14px;border-top:1px solid var(--l)}
.sm-det summary{list-style:none;cursor:pointer;display:inline-flex;align-items:center;gap:8px;padding:14px 0 4px;font-size:13.5px;font-weight:600;color:var(--n)}
.sm-det summary::-webkit-details-marker{display:none}
.sm-det summary::after{content:"";width:7px;height:7px;border-right:2px solid var(--g);border-bottom:2px solid var(--g);transform:rotate(45deg) translateY(-2px);transition:transform .2s}
.sm-det[open] summary::after{transform:rotate(-135deg) translateY(-2px)}
.sm-det .in{padding-top:10px}
.sm-acoes{display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px;margin-top:18px;padding-top:16px;border-top:1px solid var(--l)}
.sm-acoes a.lk{font-size:13.5px;font-weight:600;color:var(--n);text-decoration:none;border-bottom:1px solid var(--g)}
.sm-graf svg{display:block;width:100%;height:auto;overflow:visible}.sm-graf text{font:11px var(--sans);fill:#7d7f86;stroke:none}
.sm-lg{display:flex;gap:16px;flex-wrap:wrap;font-size:12.5px;color:var(--m);margin:4px 0 8px}.sm-lg i{display:inline-block;width:14px;height:3px;border-radius:2px;vertical-align:middle;margin-right:6px}
.sm-av{font-size:12px;font-weight:600;color:#8a5a16;margin:-6px 0 12px}.sm-av:empty{display:none}
.im-box table td.melhor{color:#1f6b45;font-weight:700}
.im-box table th{font-size:10.5px;letter-spacing:.11em;text-transform:uppercase;color:var(--m);font-weight:600;text-align:right;padding:0 0 8px}.im-box table th:first-child{text-align:left}
.im-box table.q td:not(:first-child){text-align:right;white-space:nowrap}
.simul .im-box.im-planta{background:radial-gradient(110% 90% at 0 0,#2a6bc4 0,rgba(42,107,196,0) 55%),linear-gradient(150deg,#0f2f63 0%,#14407f 55%,#0d2550 100%);border:1px solid #2b5fa8;color:#dce7f6}.im-planta .im-ctrl label{color:#a9c1e4}.im-planta td{color:#dce7f6;border-bottom-color:rgba(255,255,255,.14)}.im-planta tr.forte td,.im-planta tr.total td{color:#fff}.im-planta tr.total td{border-top-color:#e8c887}
.im-planta .sm-det,.im-planta .sm-acoes{border-top-color:rgba(255,255,255,.16)}.im-planta .sm-det summary{color:#fff}.im-planta .sm-det summary::after{border-color:#e8c887}
.im-planta .sm-acoes a.lk{color:#f0d49a;border-bottom-color:rgba(240,212,154,.6)}.im-planta .dl-bt{background:transparent;border-color:rgba(255,255,255,.5);color:#fff}.im-planta .dl-bt:hover{background:#fff;color:#0d2550}
.sm-sec{font:600 11px var(--sans);letter-spacing:.14em;text-transform:uppercase;color:#f0d49a;margin:4px 0 10px;padding-top:14px;border-top:1px solid rgba(255,255,255,.16)}
.im-planta .sm-av{color:#f6dfa9}
.sm-dica{font-size:12.5px;line-height:1.5;color:#c6d6ee;margin:-4px 0 12px}
.sm-fl{grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}
.sm-fl>div{position:relative}.sm-fl .tag{display:none;position:absolute;right:0;top:-3px;font-style:normal;margin-left:4px;padding:1px 6px;border-radius:99px;background:rgba(240,212,154,.2);color:#f0d49a;font-size:9px;letter-spacing:.08em}
.sm-fl div.auto .tag{display:inline-block}.sm-fl div.auto input{background:#e9f0fa;color:#24507f;font-style:italic}
.sm-falta{margin:0 0 16px;padding:12px 14px;border-radius:10px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);font-size:13.5px;color:#e3ebf7}
.sm-falta .br{height:8px;border-radius:99px;background:rgba(255,255,255,.14);overflow:hidden;margin:8px 0 6px}.sm-falta .br i{display:block;height:100%;border-radius:99px;background:#e8c887;transition:width .3s}
.sm-falta.ok .br i{background:#7fd4a2}.sm-falta.ex .br i{background:#f08a7a}.sm-falta b{color:#fff}.sm-falta.ok b.st{color:#9fe3bb}.sm-falta.ex b.st{color:#ffb4a8}
.sm-falta small{display:block;font-size:12px;color:#a9c1e4}
.im-planta .sm-fluxo{grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}
.im-planta .pl-bar .d{background:#8fb6ea;color:#0d2550}.im-planta .pl-bar .e{background:#b07d3a;color:#fff}
.sm-rol{overflow-x:auto;-webkit-overflow-scrolling:touch}
@media(max-width:560px){.im-box table.q{font-size:12px}.im-box table.q td,.im-box table.q th{padding-left:5px}.im-box table.q td:first-child{min-width:72px;padding-left:0}}@media(max-width:400px){.im-box table.q{font-size:11px;letter-spacing:-.01em}.im-box table.q th{font-size:9px;letter-spacing:.06em}}
.sm-nota{margin:4px 0 0;font-size:12.5px;line-height:1.6;color:var(--m)}.sm-nota b{color:var(--n)}
.sm-ok{display:inline-block;margin-left:6px;font-size:10px;letter-spacing:.08em;text-transform:uppercase;font-weight:700;color:#1f6b45;background:#e6f2ec;border-radius:99px;padding:2px 8px;vertical-align:2px}
@media(max-width:700px){.sm-tabs{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-right:-18px;padding-right:18px}.sm-tabs::-webkit-scrollbar{display:none}.sm-tabs button{flex:none}}
`;

const ABAS = [
  ['parcela', 'Parcela'], ['entrada', 'Entrada'], ['itbi', 'ITBI e cartório'], ['renda', 'Renda necessária'],
  ['amortizacao', 'Amortização'], ['comparar', 'Comparar bancos'], ['planta', 'Na planta'],
];

const ROT = Object.fromEntries(ABAS);

export function paginaFinanciamento({ casca, esc, zap, tabelas, DOWN = { js: '', css: '' }, carteira = [] }) {
  if (!/var FAIXAS/.test(tabelas) || !/var REGISTRO/.test(tabelas)) throw new Error('Central de financiamento: não achei as tabelas de cartório no index.html.');
  const falar = esc(zap('Olá, Artur! Usei a Central de Financiamento do seu site e quero uma simulação personalizada.'));
  const din = (id, rot, v, k = '') => `<div><label for="${id}">${rot}</label><input id="${id}" type="text" inputmode="numeric" data-m${k ? ` data-k="${k}"` : ''} value="${v ? 'R$ ' + v.toLocaleString('pt-BR') : ''}" placeholder="R$ 0"></div>`;
  const prz = id => `<div><label for="${id}">Prazo</label><select id="${id}" data-k="prazo"><option value="" selected>Selecione</option>${[10, 15, 20, 25, 30, 35].map(a => `<option value="${a * 12}">${a} anos</option>`).join('')}</select></div>`;
  const jur = (id, v = '12,3', k = 'juros') => `<div><label for="${id}">Juros ao ano (%)</label><input id="${id}" type="text" inputmode="decimal"${k ? ` data-k="${k}"` : ''} value="${v}"></div>`;
  const sis = (id, v = 'sac', k = 'sis') => `<div><label for="${id}">Sistema${aj('sistema')}</label><select id="${id}"${k ? ` data-k="${k}"` : ''}><option value="sac"${v === 'sac' ? ' selected' : ''}>SAC</option><option value="price"${v === 'price' ? ' selected' : ''}>Price</option></select></div>`;
  const faixa = id => `<div class="im-rendamin" id="${id}"></div>`;
  const acoes = (id, t) => `<div class="sm-acoes"><button type="button" class="dl-bt" data-pdf="#ab-${id}" data-pdf-titulo="Central de Financiamento · ${ROT[id]}" data-pdf-tipo="Central de financiamento: ${ROT[id]}">${ICO_DL}Baixar PDF</button>${botoesShare()}<a class="lk" href="/#analise">Fazer minha análise gratuita</a></div>`;
  const aba = (id, t, sub, corpo) => `<div class="im-box sm-aba${id === 'planta' ? ' im-planta' : ''}" id="ab-${id}" role="tabpanel" aria-labelledby="tb-${id}"><h3>${t}</h3><p class="sub">${sub}</p>${corpo}${conviteZap('cv-' + id, 'Quer que eu te mostre as opções dentro desse perfil?')}${acoes(id, t)}</div>`;

  const corpo = `<link rel="stylesheet" href="/assets/ficha.css"><style>${CSS_ABAS}${CSS_EXTRA}${DOWN.css}</style>
<header class="hero"><div class="wrap">
  <div class="mig" role="navigation" aria-label="Você está em"><a href="/">Início</a> › Central de Financiamento</div>
  <div class="eyebrow"><span class="bd ouro">Grátis</span><span class="bd">Resultado na hora</span></div>
  <h1>Central de Financiamento</h1>
  <p class="sub">Parcela, entrada, cartório e o caminho do financiamento, antes de visitar qualquer imóvel.</p>
</div></header>
<main class="corpo"><div class="wrap">
  <section class="simul" id="simulacao" aria-labelledby="sm-t">
    <div class="simul-hd"><p class="olho">Simulações</p><h2 id="sm-t">Escolha o que quer calcular</h2><p>Os números que você digita valem para todas as abas.</p>
      <div class="sm-tabs" role="tablist" aria-label="Simuladores">${ABAS.map(([id, t]) => `<button type="button" role="tab" id="tb-${id}" data-aba="${id}" aria-controls="ab-${id}">${t}</button>`).join('')}</div></div>

    ${aba('parcela', 'Quanto fica a sua parcela', 'Na <b>SAC</b> a parcela começa maior e diminui todo mês. Na <b>Price</b> ela fica igual do início ao fim.',
      `<div class="im-ctrl">${din('pV', 'Valor do imóvel', 0, 'valor')}${din('pE', 'Entrada (com FGTS)', 0)}${prz('pP')}${jur('pJ')}${sis('pS')}</div>
      <p class="sm-av" id="pAv"></p>${faixa('pR')}<table id="pT"></table>
      <details class="sm-det"><summary>Ver SAC e Price lado a lado</summary><div class="in"><div class="sm-lg"><span><i style="background:#0e1a2b"></i>SAC</span><span><i style="background:#c9a66b"></i>Price</span></div><div class="sm-graf" id="pG"></div><table class="q" id="pC"></table></div></details>`)}

    ${aba('entrada', 'Quanto você precisa ter em mãos', 'Os bancos financiam até 80% do imóvel. ITBI e cartório são pagos à vista e não podem sair do FGTS.',
      `<div class="im-ctrl">${din('eV', 'Valor do imóvel', 0, 'valor')}${din('eG', 'Quanto você tem guardado', 0)}${din('eF', 'FGTS (opcional)', 0)}</div>
      ${faixa('eR')}<table id="eT"></table><label class="opt"><input type="checkbox" id="eS" data-k="sfh"><span>Primeira aquisição residencial financiada pelo SFH${aj('sfh')} (reduz escritura e registro em 50%)</span></label>`)}

    ${aba('itbi', 'ITBI e cartório', 'ITBI de 3% da Prefeitura do Rio, mais escritura e registro pela tabela do TJ-RJ de 2026.',
      `<div class="im-ctrl">${din('iV', 'Valor do imóvel', 0, 'valor')}</div>
      ${faixa('iR')}<table id="iT"></table><label class="opt"><input type="checkbox" id="iS" data-k="sfh"><span>Primeira aquisição residencial financiada pelo SFH (reduz escritura e registro em 50%)</span></label>
      <p class="nota"><b>Estimativa, não orçamento.</b> O ITBI incide sobre o maior valor entre o preço da transação e o valor de referência da Prefeitura. Escritura e registro não incluem ISS, certidões, laudêmio nem honorários de advogado.</p>`)}

    ${aba('renda', 'Qual imóvel combina com seu perfil de compra', 'Os bancos aceitam que a 1ª parcela use até 30% da renda bruta da família, descontadas outras parcelas que você já paga.',
      `<div class="im-ctrl">${din('rR', 'Renda familiar mensal', 0)}${din('rD', 'Outras parcelas que paga', 0)}${din('rE', 'Entrada disponível', 0)}${prz('rP')}${jur('rJ')}${sis('rS')}</div>
      ${faixa('rRm')}<table id="rT"></table>`)}

    ${aba('amortizacao', 'Quanto você economiza adiantando parcelas', 'Pagar um valor extra abate o saldo devedor e corta juros. Escolha entre terminar antes ou pagar parcelas menores.',
      `<div class="im-ctrl">${din('aV', 'Valor financiado', 0)}<div><label for="aM">Extra por mês${aj('amort')}</label><input id="aM" type="text" inputmode="numeric" data-m placeholder="R$ 0"></div>${din('aU', 'Aporte único (13º, FGTS)', 0)}<div><label for="aO">Quero</label><select id="aO"><option value="prazo">Terminar antes</option><option value="parcela">Parcela menor</option></select></div>${prz('aP')}${jur('aJ')}${sis('aS')}</div>
      ${faixa('aR')}<table id="aT"></table>
      <details class="sm-det"><summary>Ver a evolução da parcela</summary><div class="in"><div class="sm-lg"><span><i style="background:#c9a66b"></i>Sem adiantar</span><span><i style="background:#0e1a2b"></i>Adiantando</span></div><div class="sm-graf" id="aG"></div></div></details>`)}

    ${aba('comparar', 'Compare até três propostas de banco', 'A melhor proposta é a de menor CET (custo efetivo total), não necessariamente a de menor parcela ou menor taxa.',
      `<div class="im-ctrl">${din('cV', 'Valor financiado', 0)}</div>
      ${[['A', '11,49', 'sac'], ['B', '12,3', 'sac'], ['C', '11,9', 'price']].map(([n, j, s]) => `<div class="im-ctrl"><div><label for="cN${n}">Banco ${n}</label><input id="cN${n}" type="text" maxlength="20" value="Banco ${n}"></div>${jur('cJ' + n, j, '')}<div><label for="cP${n}">Prazo</label><select id="cP${n}"><option value="" selected>Selecione</option>${[10, 15, 20, 25, 30, 35].map(a => `<option value="${a * 12}">${a} anos</option>`).join('')}</select></div>${sis('cS' + n, s, '')}${din('cG' + n, 'Seguros e taxas/mês', 0)}${din('cF' + n, 'Tarifas (avaliação etc.)', 0)}</div>`).join('')}
      <p class="sub" style="margin:-4px 0 14px">Seguros (MIP e DFI), taxa de administração e tarifas mudam de banco para banco e estão no CET (custo efetivo total), que o banco é obrigado a informar na proposta.</p>
      ${faixa('cR')}<div class="sm-rol"><table class="q" id="cT"></table></div>`)}

    ${aba('planta', 'Compra na planta: monte o seu fluxo', 'Sinal de 10% e mais 20% até as chaves, divididos do seu jeito entre mensais, intermediárias e uma parcela de chaves. Os valores são de hoje: as parcelas da obra e o saldo de 70% são corrigidos pelo INCC até o mês em que vencem.',
      `${seletorImovel('lIm', 'Escolha um lançamento para preencher valor, entrega e o percentual até as chaves.')}<div class="im-ctrl">${din('lV', 'Valor do imóvel', 0, 'valor')}<div><label for="lM">Meses até as chaves</label><select id="lM"><option value="" selected>Selecione</option>${[12, 18, 24, 30, 36, 42, 48, 54, 60].map(m => `<option>${m}</option>`).join('')}</select></div>${prz('lP')}${jur('lJ')}</div>
      <p class="sm-sec">Seu fluxo até as chaves</p>
      <p class="sm-dica">Preencha o que já combinou. O campo que você deixar em branco é calculado sozinho com o que falta.</p>
      <div class="im-ctrl sm-fl"><div><label for="lN">Nº de mensais</label><input id="lN" type="text" inputmode="numeric" placeholder="Preencha"></div><div><label for="lMv">Valor da mensal</label><i class="tag">automático</i><input id="lMv" type="text" inputmode="numeric" data-m data-fl placeholder="R$ 0"></div>
        <div><label for="lQ">Nº de intermediárias${aj('inter')}</label><select id="lQ"><option value="" selected>Selecione</option>${[0, 1, 2, 3, 4, 5, 6, 8, 10].map(n => `<option>${n}</option>`).join('')}</select></div><div><label for="lW">Valor de cada intermediária</label><i class="tag">automático</i><input id="lW" type="text" inputmode="numeric" data-m data-fl placeholder="R$ 0"></div>
        <div><label for="lK">Parcela de chaves${aj('chaves')}</label><i class="tag">automático</i><input id="lK" type="text" inputmode="numeric" data-m data-fl placeholder="R$ 0"></div></div>
      <div class="sm-falta" id="lFal" aria-live="polite"></div>
      <div class="sm-frase" id="lFr"></div>${faixa('lR')}<div class="pl-bar" id="lB" aria-hidden="true"></div><ol class="fluxo sm-fluxo" id="lF"></ol><table id="lT"></table>
      <details class="sm-det"><summary>Ver o calendário mês a mês</summary><div class="in"><div class="sm-rol"><table class="q" id="lCal"></table></div></div></details>
      <details class="sm-det"><summary>Ajustar sinal, total até as chaves e INCC</summary><div class="in"><div class="im-ctrl"><div><label for="lS">Sinal (%)</label><input id="lS" type="text" inputmode="decimal" value="10"></div><div><label for="lC">Pago até as chaves (%)</label><input id="lC" type="text" inputmode="decimal" value="30"></div><div><label for="lI">INCC ao ano (%)${aj('incc')}</label><input id="lI" type="text" inputmode="decimal" value="5"></div></div></div></details>`)}

    <p class="sm-nota"><b>Simulação estimativa.</b> Os valores mudam conforme o perfil de crédito, a entrada, a taxa e as regras de cada banco, e não incluem seguros obrigatórios (MIP e DFI) nem taxa de administração. Não é proposta nem aprovação de crédito.</p>
  </section>
</div></main>
<script>
(function(){
'use strict';
${tabelas}
${jsExtra(carteira)}
var aj=window.aj;
function faixaT(v,t){ for(var i=0;i<FAIXAS.length;i++){ if(v<=FAIXAS[i]) return t[i]; } return null; }
function custos(p,sfh){ var itbi=p*ALIQUOTA_ITBI, e=faixaT(p,ESCRITURA), r=faixaT(p,REGISTRO); if(e===null||r===null) return null; if(sfh){ e/=2; r/=2; } return {itbi:itbi,esc:e,reg:r,doc:itbi+e+r}; }
var JMIN=9, JPAD=12.3, COMP=0.30, LTV=0.80;
var $=function(id){ return document.getElementById(id); };
function num(t){ var d=String(t||'').replace(/[^\\d]/g,''); return d?+d:0; }
function dec(t){ var v=parseFloat(String(t||'').replace(/[^\\d,.]/g,'').replace(',','.')); return isNaN(v)?0:v; }
function R(n){ return 'R$ '+Math.round(n).toLocaleString('pt-BR'); }
function R2(n){ return n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'}); }
function P(n){ return (Math.round(n*10)/10).toLocaleString('pt-BR')+'%'; }
function jr(id){ var v=dec($(id).value); return v?Math.max(JMIN,Math.min(30,v)):JPAD; }
function im(j){ return Math.pow(1+j/100,1/12)-1; }
function anos(m){ var a=Math.floor(m/12), r=m%12; return (a?a+(a===1?' ano':' anos'):'')+(a&&r?' e ':'')+(r?r+(r===1?' mês':' meses'):''); }
function tab(pv,n,j,s,extra,unico,modo){
  var i=im(j), saldo=pv, P=[], tj=0, tp=0, amF=pv/n, pmt=i?pv*i/(1-Math.pow(1+i,-n)):pv/n, k=0;
  if(unico>0){ saldo=Math.max(0,saldo-unico); tp+=Math.min(unico,pv); if(modo==='parcela'){ amF=saldo/n; pmt=i?saldo*i/(1-Math.pow(1+i,-n)):saldo/n; } }
  while(saldo>0.01&&k<n){ var rest=n-k, ju=saldo*i, am=s==='sac'?amF:pmt-ju; if(am>saldo) am=saldo; var pc=am+ju; saldo-=am; tj+=ju; tp+=pc;
    var ex=Math.min(extra||0,saldo); if(ex>0){ saldo-=ex; tp+=ex; if(modo==='parcela'&&rest>1){ amF=saldo/(rest-1); pmt=i?saldo*i/(1-Math.pow(1+i,-(rest-1))):saldo/(rest-1); } }
    P.push(pc); k++; }
  return {P:P,meses:k,juros:tj,total:tp,primeira:P[0]||0,ultima:P[P.length-1]||0};
}
function faixa(id,L){ $(id).innerHTML=L.map(function(x){ return '<div><small>'+x[0]+'</small><b>'+x[1]+(x[2]?'<em>'+x[2]+'</em>':'')+'</b></div>'; }).join(''); }
function tabela(id,L){ $(id).innerHTML='<tbody>'+L.map(function(x){ return '<tr'+(x[2]?' class="'+x[2]+'"':'')+'><td>'+x[0]+'</td><td>'+x[1]+'</td></tr>'; }).join('')+'</tbody>'; }
function conv(id,msg){ atualizarConvite('cv-'+id,msg); }
function curva(id,series,meses){
  var el=$(id), W=Math.max(280,Math.round(el.clientWidth||640)), H=W<500?170:210, max=0; series.forEach(function(s){ s.P.forEach(function(v){ if(v>max) max=v; }); }); max=max*1.08||1;
  var x=function(k){ return 40+k/(meses-1||1)*(W-50); }, y=function(v){ return 10+(1-v/max)*(H-34); }, g='', passo=meses>240?(W<500?120:60):meses>120?36:12;
  for(var t=0;t<=3;t++){ var v=max*t/3; g+='<line x1="40" x2="'+W+'" y1="'+y(v)+'" y2="'+y(v)+'" stroke="#efe9df"/><text x="34" y="'+(y(v)+4)+'" text-anchor="end">'+(v>=1000?Math.round(v/1000)+' mil':Math.round(v))+'</text>'; }
  for(var m=0;m<=meses;m+=passo) g+='<text x="'+x(Math.min(m,meses-1))+'" y="'+(H-6)+'" text-anchor="middle">'+(m?Math.round(m/12)+' anos':'início')+'</text>';
  series.forEach(function(s){ var d='', st=Math.max(1,Math.floor(s.P.length/160)); for(var k=0;k<s.P.length;k+=st) d+=(d?'L':'M')+x(k).toFixed(1)+' '+y(s.P[k]).toFixed(1); if(s.P.length) d+='L'+x(s.P.length-1).toFixed(1)+' '+y(s.P[s.P.length-1]).toFixed(1); g+='<path d="'+d+'" fill="none" stroke="'+s.c+'" stroke-width="2.6"'+(s.tr?' stroke-dasharray="5 5"':'')+'/>'; });
  el.innerHTML='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Evolução da parcela">'+g+'</svg>';
}
function parcela(){
  var V=num($('pV').value), E=Math.min(V,num($('pE').value)), n=+$('pP').value, j=jr('pJ'), s=$('pS').value, fin=Math.max(0,V-E), t=tab(fin,n,j,s);
  if(!V||!E||!n){ $('pAv').textContent=''; faixa('pR',[['Renda familiar mínima'+aj('renda'),'R$ 0','/mês'],['1ª parcela','R$ 0','/mês'],['Valor financiado','R$ 0']]);
    tabela('pT',[['Valor do imóvel',R2(0)],['Entrada',R2(0)],['Valor financiado',R2(0)],['1ª parcela',R2(0),'forte'],['Última parcela',R2(0)],['Total de juros',R2(0)],['Renda familiar mínima',R2(0),'total']]);
    $('pG').innerHTML=''; $('pC').innerHTML='';
    conv('parcela','Olá, Artur! Estou na Central de Financiamento do seu site e quero ajuda para simular a parcela de um imóvel. Pode me orientar?'); return; }
  $('pAv').textContent=V&&E<V*(1-LTV)-1?'Os bancos financiam até 80%: a entrada mínima é de '+R(V*(1-LTV))+'.':'';
  faixa('pR',[['Renda familiar mínima'+aj('renda'),R(t.primeira/COMP),'/mês'],[s==='sac'?'1ª parcela':'Parcela fixa',R(t.primeira),'/mês'],['Valor financiado',R(fin)]]);
  tabela('pT',[['Valor do imóvel',R2(V)],['Entrada',R2(E)],['Valor financiado',R2(fin)],[s==='sac'?'1ª parcela':'Parcela',R2(t.primeira),'forte'],['Última parcela',R2(t.ultima)],['Total de juros',R2(t.juros)],['Renda familiar mínima',R2(t.primeira/COMP),'total']]);
  conv('parcela','Olá, Artur! Simulei a parcela no seu site: imóvel de '+R(V)+', entrada de '+R(E)+', '+(s==='sac'?'1ª parcela':'parcela')+' de '+R(t.primeira)+' ('+s.toUpperCase()+', '+anos(n)+') e renda mínima de '+R(t.primeira/COMP)+'. Quer me mostrar as opções dentro desse perfil?');
  var a=tab(fin,n,j,'sac'), b=tab(fin,n,j,'price'); curva('pG',[{P:a.P,c:'#0e1a2b'},{P:b.P,c:'#c9a66b'}],n);
  var me=function(x,y){ return x<=y?' class="melhor"':''; };
  $('pC').innerHTML='<thead><tr><th></th><th>SAC</th><th>Price</th></tr></thead><tbody><tr><td>1ª parcela</td><td'+me(a.primeira,b.primeira)+'>'+R(a.primeira)+'</td><td'+me(b.primeira,a.primeira)+'>'+R(b.primeira)+'</td></tr><tr><td>Última parcela</td><td>'+R(a.ultima)+'</td><td>'+R(b.ultima)+'</td></tr><tr><td>Renda mínima</td><td'+me(a.primeira,b.primeira)+'>'+R(a.primeira/COMP)+'</td><td'+me(b.primeira,a.primeira)+'>'+R(b.primeira/COMP)+'</td></tr><tr><td>Total de juros</td><td'+me(a.juros,b.juros)+'>'+R(a.juros)+'</td><td'+me(b.juros,a.juros)+'>'+R(b.juros)+'</td></tr><tr><td>Total pago</td><td'+me(a.total,b.total)+'>'+R(a.total)+'</td><td'+me(b.total,a.total)+'>'+R(b.total)+'</td></tr></tbody>';
}
function entrada(){
  var V=num($('eV').value), G=num($('eG').value), F=num($('eF').value), sfh=$('eS').checked&&V<=TETO_SFH; $('eS').disabled=!V||V>TETO_SFH;
  if(!V){ faixa('eR',[['Total para ter em mãos','R$ 0'],['Ainda falta juntar','R$ 0'],['Financiamento máximo','R$ 0']]);
    tabela('eT',[['Entrada mínima (20%)',R2(0)],['FGTS usado na entrada','− '+R2(0)],['Entrada em dinheiro',R2(0)],['ITBI e cartório (à vista)',R2(0)],['Total para ter em mãos',R2(0),'total']]);
    conv('entrada','Olá, Artur! Estou na Central de Financiamento do seu site e quero saber quanto preciso ter em mãos para comprar. Pode me orientar?'); return; }
  var minE=V*(1-LTV), c=custos(V,sfh), doc=c?c.doc:V*0.045, cash=Math.max(0,minE-F), prec=cash+doc, falta=prec-G;
  faixa('eR',[['Total para ter em mãos',R(prec)],[falta>0?'Ainda falta juntar':'Você já tem e sobram',R(Math.abs(falta))],['Financiamento máximo',R(V*LTV)]]);
  conv('entrada','Olá, Artur! Simulei a entrada no seu site: imóvel de '+R(V)+', preciso ter '+R(prec)+' em mãos e '+(falta>0?'ainda faltam '+R(falta):'já tenho o valor, sobram '+R(-falta))+'. Quer me mostrar as opções dentro desse perfil?');
  tabela('eT',[['Entrada mínima (20%)',R2(minE)],['FGTS usado na entrada','− '+R2(Math.min(F,minE))],['Entrada em dinheiro',R2(cash)],['ITBI e cartório (à vista)',R2(doc)],['Total para ter em mãos',R2(prec),'total']]);
}
function itbi(){
  var V=num($('iV').value), sfh=$('iS').checked&&V<=TETO_SFH, c=custos(V,sfh); $('iS').disabled=!V||V>TETO_SFH;
  if(!V){ faixa('iR',[['Total da documentação','R$ 0'],['Sobre o valor do imóvel','0%'],['ITBI (3%)'+aj('itbi'),'R$ 0']]);
    tabela('iT',[['Preço do imóvel',R2(0)],['ITBI (3%)',R2(0)],['Escritura (tabelionato)',R2(0)],['Registro (RGI)',R2(0)],['Total de documentação',R2(0),'forte'],['Total estimado',R2(0),'total']]);
    conv('itbi','Olá, Artur! Estou na Central de Financiamento do seu site e quero saber quanto sai de ITBI e cartório. Pode me orientar?'); return; }
  if(!c){ faixa('iR',[['Total da documentação','—'],['Sobre o imóvel','—'],['ITBI (3%)',R(V*ALIQUOTA_ITBI)]]); tabela('iT',[['Valor acima da tabela do TJ-RJ: peça o cálculo ao cartório','']]); return; }
  faixa('iR',[['Total da documentação',R(c.doc)],['Sobre o valor do imóvel',P(V?c.doc/V*100:0)],['ITBI (3%)'+aj('itbi'),R(c.itbi)]]);
  conv('itbi','Olá, Artur! Simulei ITBI e cartório no seu site: imóvel de '+R(V)+', documentação total de '+R(c.doc)+' (ITBI de '+R(c.itbi)+'). Quer me mostrar as opções dentro desse perfil?');
  tabela('iT',[['Preço do imóvel',R2(V)],['ITBI (3%)',R2(c.itbi)],['Escritura (tabelionato)',R2(c.esc)],['Registro (RGI)',R2(c.reg)],['Total de documentação',R2(c.doc),'forte'],['Total estimado',R2(V+c.doc),'total']]);
}
function renda(){
  var Rr=num($('rR').value), D=num($('rD').value), E=num($('rE').value), n=+$('rP').value, j=jr('rJ'), s=$('rS').value, i=im(j);
  if(!Rr||!E||!n){ faixa('rRm',[['Imóvel de até','R$ 0'],['Parcela máxima','R$ 0','/mês'],['Financiamento possível','R$ 0']]);
    tabela('rT',[['Renda familiar',R2(0)],['Limite de 30% da renda',R2(0)],['Outras parcelas','− '+R2(0)],['Entrada disponível',R2(0)],['Valor financiado',R2(0)],['1ª parcela',R2(0),'forte'],['Quem limita hoje','—'],['Imóvel de até',R2(0),'total']]);
    conv('renda','Olá, Artur! Estou na Central de Financiamento do seu site e quero descobrir qual imóvel combina com meu perfil de compra. Pode me orientar?'); return; }
  var parc=Math.max(0,Rr*COMP-D), fator=s==='sac'?(1/n+i):(i?i/(1-Math.pow(1+i,-n)):1/n), fin=parc/fator, imv=Math.max(0,Math.min(fin+E,E/(1-LTV))), usado=Math.max(0,Math.min(fin,imv-E)), t=tab(usado,n,j,s);
  faixa('rRm',[['Imóvel de até',R(imv)],['Parcela máxima',R(parc),'/mês'],['Financiamento possível',R(fin)]]);
  conv('renda','Olá, Artur! Fiz a simulação de renda no seu site: renda familiar de '+R(Rr)+', entrada de '+R(E)+' e imóvel de até '+R(imv)+', com parcela de até '+R(parc)+'. Quer me mostrar as opções dentro desse perfil?');
  tabela('rT',[['Renda familiar',R2(Rr)],['Limite de 30% da renda',R2(Rr*COMP)],['Outras parcelas','− '+R2(D)],['Entrada disponível',R2(E)],['Valor financiado',R2(usado)],['1ª parcela',R2(t.primeira),'forte'],['Quem limita hoje',fin+E<=E/(1-LTV)?'a renda':'a entrada'],['Imóvel de até',R2(imv),'total']]);
}
function amort(){
  var V=num($('aV').value), n=+$('aP').value, j=jr('aJ'), s=$('aS').value, M=num($('aM').value), U=num($('aU').value), modo=$('aO').value;
  if(!V||!n){ faixa('aR',[['Economia em juros','R$ 0'],modo==='prazo'?['Termina em','—']:['Parcela daqui a 5 anos','R$ 0','/mês'],modo==='prazo'?['Antes do previsto','—']:['Sem adiantar','R$ 0','/mês']]);
    tabela('aT',[['Prazo sem adiantar','—'],['Prazo adiantando','—'],['Juros sem adiantar',R2(0)],['Juros adiantando',R2(0)],['Total pago adiantando',R2(0),'total']]);
    $('aG').innerHTML='';
    conv('amortizacao','Olá, Artur! Estou na Central de Financiamento do seu site e quero entender quanto economizo adiantando parcelas. Pode me orientar?'); return; }
  var b=tab(V,n,j,s), t=tab(V,n,j,s,M,U,modo), k=Math.min(59,t.P.length-1,b.P.length-1);
  faixa('aR',[['Economia em juros',R(Math.max(0,b.juros-t.juros))],modo==='prazo'?['Termina em',anos(t.meses)]:['Parcela daqui a 5 anos',R(t.P[k]||0),'/mês'],modo==='prazo'?['Antes do previsto',anos(Math.max(0,b.meses-t.meses))]:['Sem adiantar',R(b.P[k]||0),'/mês']]);
  conv('amortizacao','Olá, Artur! Simulei amortização no seu site: financiamento de '+R(V)+(M?', extra de '+R(M)+' por mês':'')+(U?', aporte único de '+R(U):'')+', economia de '+R(Math.max(0,b.juros-t.juros))+' em juros e prazo de '+anos(t.meses)+'. Pode me orientar sobre o melhor caminho?');
  tabela('aT',[['Prazo sem adiantar',anos(b.meses)],['Prazo adiantando',anos(t.meses)],['Juros sem adiantar',R2(b.juros)],['Juros adiantando',R2(t.juros)],['Total pago adiantando',R2(t.total),'total']]);
  curva('aG',[{P:b.P,c:'#c9a66b',tr:1},{P:t.P,c:'#0e1a2b'}],n);
}
function tirM(F){ var npv=function(r){ var s=0,d=1; for(var k=0;k<F.length;k++){ s+=F[k]/d; d*=1+r; } return s; }, a=0, b=0.1, fa=npv(a), fb=npv(b); if(!isFinite(fa)||!isFinite(fb)||fa*fb>0) return null; for(var i=0;i<80;i++){ var c=(a+b)/2, fc=npv(c); if(fa*fc<=0) b=c; else { a=c; fa=fc; } } return (a+b)/2; }
function comparar(){
  var V=num($('cV').value);
  if(!V||!+$('cPA').value||!+$('cPB').value||!+$('cPC').value){ faixa('cR',[['Melhor proposta (menor CET)'+aj('cet'),'—'],['CET','—'],['Diferença para o maior CET','—']]);
    $('cT').innerHTML='<thead><tr><th></th><th>'+($('cNA').value.trim()||'Banco A').replace(/</g,'')+'</th><th>'+($('cNB').value.trim()||'Banco B').replace(/</g,'')+'</th><th>'+($('cNC').value.trim()||'Banco C').replace(/</g,'')+'</th></tr></thead><tbody><tr><td>CET (% ao ano)</td><td>—</td><td>—</td><td>—</td></tr><tr><td>1ª parcela (com seguros)</td><td>R$ 0</td><td>R$ 0</td><td>R$ 0</td></tr><tr><td>Custo total</td><td>R$ 0</td><td>R$ 0</td><td>R$ 0</td></tr></tbody>';
    conv('comparar','Olá, Artur! Estou na Central de Financiamento do seu site e quero ajuda para comparar propostas de banco. Pode me orientar?'); return; }
  var L=['A','B','C'].map(function(n){ var G=num($('cG'+n).value), T=num($('cF'+n).value), t=tab(V,+$('cP'+n).value,jr('cJ'+n),$('cS'+n).value);
    t.nome=$('cN'+n).value.trim()||'Banco '+n; t.seg=G; t.tar=T; t.p1=t.primeira+G; t.pN=t.ultima+G; t.custo=t.total+G*t.meses+T;
    var fl=[V-T]; t.P.forEach(function(p){ fl.push(-(p+G)); }); var r=V>T?tirM(fl):null; t.cet=r==null?null:(Math.pow(1+r,12)-1)*100; return t; });
  var ok=L.filter(function(t){ return t.cet!=null; }), best=ok.length?ok.reduce(function(a,b){ return b.cet<a.cet?b:a; }):L[0], pior=ok.length?ok.reduce(function(a,b){ return b.cet>a.cet?b:a; }):L[0];
  faixa('cR',[['Melhor proposta (menor CET)'+aj('cet'),best.nome],['CET',best.cet==null?'—':best.cet.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})+'% a.a.'],['Diferença para o maior CET',pior.cet==null||best.cet==null?'—':(Math.round((pior.cet-best.cet)*100)/100).toLocaleString('pt-BR')+' p.p.']]);
  conv('comparar','Olá, Artur! Comparei bancos no seu site: financiamento de '+R(V)+', melhor proposta '+best.nome+' com CET de '+(best.cet==null?'—':best.cet.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})+'% a.a.')+' e 1ª parcela de '+R(best.p1)+'. Pode me ajudar a avaliar?');
  var linha=function(r,f,menor,fmt){ var vs=L.map(f), ns=vs.filter(function(v){ return v!=null; }), alvo=menor&&ns.length?Math.min.apply(null,ns):null; return '<tr><td>'+r+'</td>'+vs.map(function(v){ return '<td'+(menor&&v===alvo?' class="melhor"':'')+'>'+(v==null?'—':(fmt||R)(v))+'</td>'; }).join('')+'</tr>'; };
  var pc=function(v){ return v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})+'%'; };
  $('cT').innerHTML='<thead><tr><th></th>'+L.map(function(t){ return '<th>'+t.nome.replace(/</g,'')+'</th>'; }).join('')+'</tr></thead><tbody>'+
    linha('CET (% ao ano)'+aj('cet'),function(t){ return t.cet; },1,pc)+linha('Juros (% ao ano)',function(t){ return jr('cJ'+['A','B','C'][L.indexOf(t)]); },1,pc)+
    linha('1ª parcela (com seguros)',function(t){ return t.p1; },1)+linha('Última parcela (com seguros)',function(t){ return t.pN; })+linha('Renda mínima',function(t){ return t.p1/COMP; },1)+
    linha('Total de juros',function(t){ return t.juros; },1)+linha('Seguros e tarifas',function(t){ return t.seg*t.meses+t.tar; },1)+linha('Custo total',function(t){ return t.custo; },1)+'</tbody>';
}
function planta(){
  var V=num($('lV').value), M=+$('lM').value, I=dec($('lI').value)/100, S=Math.min(100,dec($('lS').value))/100, C=Math.max(S,Math.min(100,dec($('lC').value)))/100, n=+$('lP').value, j=jr('lJ');
  var N=Math.max(0,Math.min(120,Math.round(num($('lN').value)))), Q=+$('lQ').value, sinal=V*S, obra=V*(C-S);
  if(!V||!M||!n){ $('lMv').parentNode.hidden=!N; $('lW').parentNode.hidden=!Q;
    faixa('lR',[['Mensal durante a obra','R$ 0','/mês hoje'],['Sinal na assinatura','R$ 0'],['1ª parcela após as chaves','R$ 0','/mês']]);
    var fal0=$('lFal'); fal0.className='sm-falta'; fal0.innerHTML='<b class="st">Preencha para simular</b> · informe o valor do imóvel, os meses até as chaves e o prazo do financiamento.';
    $('lFr').innerHTML=''; $('lB').innerHTML=''; $('lF').innerHTML=''; $('lCal').innerHTML='';
    tabela('lT',[['Pago até as chaves (valores de hoje)',R2(0)],['Pago até as chaves, com INCC',R2(0)],['Saldo corrigido pelo INCC',R2(0)],['1ª parcela do financiamento (SAC)',R2(0),'forte'],['Última parcela',R2(0)],['Renda familiar nas chaves',R2(0),'total']]);
    conv('planta','Olá, Artur! Estou na Central de Financiamento do seu site e quero montar o fluxo de uma compra na planta. Pode me orientar?'); return; }
  /* campos de valor: o que a pessoa preencheu fica fixo; o primeiro em branco (mensal, intermediária, chaves) recebe o que falta */
  $('lMv').parentNode.hidden=!N; $('lW').parentNode.hidden=!Q;
  var F=[{id:'lMv',q:N},{id:'lW',q:Q},{id:'lK',q:1}], usado=0;
  F.forEach(function(f){ f.fixo=!!$(f.id).dataset.fixo&&num($(f.id).value)>0; f.v=f.fixo?num($(f.id).value):0; if(f.fixo) usado+=f.v*f.q; });
  var resto=obra-usado, alvo=F.filter(function(f){ return !f.fixo&&f.q>0; })[0];
  F.forEach(function(f){ var w=$(f.id).parentNode; if(f.fixo){ w.classList.remove('auto'); return; } f.v=(f===alvo&&resto>0)?resto/f.q:0; w.classList.toggle('auto',f===alvo); $(f.id).value=f.v?R(f.v):''; });
  if(alvo&&resto>0) usado+=alvo.v*alvo.q;
  var men=F[0].v, W=F[1].v, K=F[2].v, inter=W*Q, falta=obra-(men*N+inter+K), fal=$('lFal'), pct=obra?Math.min(100,(men*N+inter+K)/obra*100):100;
  fal.className='sm-falta'+(Math.abs(falta)<1?' ok':falta<0?' ex':'');
  fal.innerHTML='<b class="st">'+(Math.abs(falta)<1?'✓ Fluxo completo':falta>0?'Faltam '+R(falta):'Passou '+R(-falta))+'</b> · preenchido '+R(men*N+inter+K)+' de '+R(obra)+' até as chaves (sem o sinal)<div class="br"><i style="width:'+pct+'%"></i></div>'+
    '<small>'+(Math.abs(falta)<1?'Mensais, intermediárias e chaves fecham os '+P((C-S)*100)+' da obra.':falta>0?'Deixe um dos valores em branco para o sistema completar, ou aumente algum deles. O que faltar entra no saldo financiado.':'Reduza algum valor. O que passar diminui o saldo financiado depois das chaves.')+'</small>';
  var saldo=Math.max(0,V*(1-C)+falta), corr=saldo*Math.pow(1+I,M/12), t=tab(corr,n,j,'sac');
  /* INCC: cada parcela da obra é corrigida pelo índice até o mês em que vence (mensais nos meses 1 a N, intermediárias espaçadas, chaves no último mês) */
  var fi=function(m){ return Math.pow(1+I,m/12); }, passo=Q?Math.max(1,Math.floor(M/(Q+1))):0, meses=[]; for(var q=1;q<=Q;q++) meses.push(Math.min(M,q*passo));
  var menC=0; for(var m=1;m<=N;m++) menC+=men*fi(m); var interC=meses.reduce(function(a,m){ return a+W*fi(m); },0), KC=K*fi(M), menUlt=men*fi(N), hojeT=sinal+men*N+inter+K, inccT=sinal+menC+interC+KC;
  var lista=function(a){ return a.length<2?String(a[0]):a.slice(0,-1).join(', ')+' e '+a[a.length-1]; };
  faixa('lR',[['Mensal durante a obra',N&&men?R(men):'—',N&&men?'/mês hoje':''],['Sinal na assinatura',R(sinal)],['1ª parcela após as chaves',R(t.primeira),'/mês']]);
  var seg=[['a',sinal],['b',men*N],['d',inter],['e',K],['c',saldo]].map(function(x){ return [x[0],x[1],P(x[1]/(V||1)*100)]; }).filter(function(x){ return x[1]>0.5; });
  $('lB').innerHTML=seg.map(function(x){ return '<i class="'+x[0]+'" style="flex:'+(x[1]/(V||1)*100)+'">'+(x[1]/(V||1)>0.045?x[2]:'')+'</i>'; }).join('');
  var li=['<li><small>Sinal ('+P(S*100)+')</small><b>'+R(sinal)+'</b><span>na assinatura, sem correção</span></li>'];
  if(N&&men) li.push('<li><small>Mensais</small><b>'+N+'x '+R(men)+'</b><span>com INCC, chega a '+R(menUlt)+' na última · total aprox. '+R(menC)+'</span></li>');
  if(Q&&W) li.push('<li><small>Intermediárias</small><b>'+Q+'x '+R(W)+'</b><span>'+(Q===1?'no mês ':'nos meses ')+lista(meses)+' · com INCC, total aprox. '+R(interC)+'</span></li>');
  if(K) li.push('<li><small>Parcela de chaves</small><b>'+R(K)+'</b><span>no mês '+M+' · com INCC, aprox. '+R(KC)+'</span></li>');
  li.push('<li><small>Depois da obra ('+P(saldo/(V||1)*100)+')</small><b>'+R(saldo)+'</b><span>financiamento ou FGTS · aprox. '+R(corr)+' com INCC</span></li>');
  $('lF').innerHTML=li.join('');
  var partes=[]; if(N&&men) partes.push(N+' mensais de '+R(men)); if(Q&&W) partes.push(Q+(Q===1?' intermediária':' intermediárias')+' de '+R(W)); if(K) partes.push(R(K)+' nas chaves');
  $('lFr').innerHTML='<small>Este fluxo em uma frase</small><span>Até as chaves, você paga '+R(hojeT)+' em valores de hoje (cerca de '+R(inccT)+' com INCC): sinal de '+R(sinal)+(partes.length?', '+partes.join(', ').replace(/, ([^,]*)$/,' e $1'):'')+'. Na entrega, financia cerca de '+R(corr)+', com parcelas a partir de '+R(t.primeira)+', e a renda da família precisa ser de '+R(t.primeira/COMP)+'.</span>';
  var MS=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'], quando=function(m){ var d=new Date(); d.setDate(1); d.setMonth(d.getMonth()+m); return MS[d.getMonth()]+'/'+String(d.getFullYear()).slice(2); };
  var cal=['<thead><tr><th>Mês</th><th>Pagamento</th><th>Valor de hoje</th><th>Com INCC</th></tr></thead><tbody>','<tr><td>Assinatura · '+quando(0)+'</td><td>Sinal</td><td>'+R(sinal)+'</td><td>'+R(sinal)+'</td></tr>'];
  for(var mm=1;mm<=Math.max(M,N);mm++){ var nomes=[], v=0, qi=meses.filter(function(x){ return x===mm; }).length;
    if(mm<=N&&men){ nomes.push('Mensal'); v+=men; } if(qi&&W){ nomes.push(qi>1?qi+' intermediárias':'Intermediária'); v+=W*qi; } if(mm===M&&K){ nomes.push('Chaves'); v+=K; }
    if(v) cal.push('<tr><td>Mês '+mm+' · '+quando(mm)+'</td><td>'+nomes.join(' + ')+'</td><td>'+R(v)+'</td><td>'+R(v*fi(mm))+'</td></tr>'); }
  cal.push('<tr class="forte"><td>Até as chaves</td><td>Total</td><td>'+R(hojeT)+'</td><td>'+R(inccT)+'</td></tr><tr><td>Depois das chaves</td><td>Saldo financiado</td><td>'+R(saldo)+'</td><td>'+R(corr)+'</td></tr></tbody>');
  $('lCal').innerHTML=cal.join('');
  conv('planta','Olá, Artur! Montei o fluxo na planta no seu site: imóvel de '+R(V)+', até as chaves '+R(hojeT)+' em valores de hoje'+(N&&men?' ('+N+' mensais de '+R(men)+')':'')+', depois financio cerca de '+R(corr)+' com parcelas a partir de '+R(t.primeira)+'. Quer me mostrar as opções dentro desse perfil?');
  tabela('lT',[['Pago até as chaves (valores de hoje)',R2(hojeT)],['Pago até as chaves, com INCC',R2(inccT)],['Saldo corrigido pelo INCC',R2(corr)],['1ª parcela do financiamento (SAC)',R2(t.primeira),'forte'],['Última parcela',R2(t.ultima)],['Renda familiar nas chaves',R2(t.primeira/COMP),'total']]);
}
function tudo(){ parcela(); entrada(); itbi(); renda(); amort(); comparar(); planta(); }
var raf=0; function agendar(){ cancelAnimationFrame(raf); raf=requestAnimationFrame(tudo); }
/* campos com o mesmo papel (valor do imóvel, prazo, juros, sistema, SFH) andam juntos em todas as abas */
document.querySelectorAll('#simulacao input,#simulacao select').forEach(function(el){
  function mudou(){
    if(el.hasAttribute('data-m')){ var p=el.selectionStart, L=el.value.length, v=num(el.value); el.value=v?R(v):''; try{ var q=Math.max(0,p+el.value.length-L); el.setSelectionRange(q,q); }catch(e){} }
    var k=el.dataset.k; if(k) document.querySelectorAll('[data-k="'+k+'"]').forEach(function(o){ if(o===el) return; if(o.type==='checkbox') o.checked=el.checked; else o.value=el.value; });
    agendar(); }
  el.addEventListener('input',mudou); el.addEventListener('change',mudou);
});
var tabs=[].slice.call(document.querySelectorAll('.sm-tabs button'));
function abrir(id,foco){ var ok=false; tabs.forEach(function(b){ var on=b.dataset.aba===id; ok=ok||on; b.classList.toggle('on',on); b.setAttribute('aria-selected',on); b.tabIndex=on?0:-1; document.getElementById('ab-'+b.dataset.aba).classList.toggle('on',on); }); if(!ok) return abrir('parcela',foco);
  if(foco) document.getElementById('tb-'+id).focus(); try{ history.replaceState(null,'','#'+id); }catch(e){} tudo(); }
tabs.forEach(function(b,i){ b.addEventListener('click',function(){ abrir(b.dataset.aba); });
  b.addEventListener('keydown',function(e){ var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0; if(!d) return; e.preventDefault(); abrir(tabs[(i+d+tabs.length)%tabs.length].dataset.aba,true); }); });
document.querySelectorAll('[data-fl]').forEach(function(el){ el.addEventListener('input',function(){ if(num(el.value)>0) el.dataset.fixo='1'; else delete el.dataset.fixo; }); });
$('lM').addEventListener('change',function(){ if(!$('lN').dataset.mx) $('lN').value=$('lM').value; agendar(); }); $('lN').addEventListener('input',function(){ $('lN').dataset.mx=1; });
var ANT={simulador:'parcela',sac:'parcela',price:'parcela',amortizacao:'amortizacao',comparador:'comparar'}, h=location.hash.slice(1);
if(h==='price') $('pS').value='price';
document.querySelectorAll('[data-k="sis"]').forEach(function(o){ o.value=$('pS').value; });
document.querySelectorAll('.sm-det').forEach(function(d){ d.addEventListener('toggle',function(){ if(d.open) agendar(); }); });
var lg=innerWidth; addEventListener('resize',function(){ if(Math.abs(innerWidth-lg)>40){ lg=innerWidth; agendar(); } });
encherSeletor('lIm');
function usarImovel(x){ if(!x) return; $('lIm').value=x.c; $('lV').value=R(x.v); $('lV').dispatchEvent(new Event('input')); var m=mesesAte(x.e), sel=$('lM'), info=[];
  if(m!=null&&m>0){ if(![].some.call(sel.options,function(o){ return +o.value===m; })){ var op=document.createElement('option'); op.textContent=m; op.value=m; var ant=[].filter.call(sel.options,function(o){ return +o.value>m; })[0]; sel.insertBefore(op,ant||null); } sel.value=String(m); if(!$('lN').dataset.mx) $('lN').value=String(m); info.push('entrega '+x.e+' ('+m+' meses)'); }
  else if(m===0) info.push('imóvel pronto: veja a aba Parcela');
  var a=arrecPct(x.r); if(a){ $('lC').value=String(Math.round(a*10)/10).replace('.',','); info.push(String(Math.round(a))+'% até as chaves'); }
  infoImovel('lIm',x,info.join(' · ')); agendar(); }
$('lIm').addEventListener('change',function(){ var x=acharImovel($('lIm').value); if(x) usarImovel(x); else infoImovel('lIm',null); });
var EST=estadoDaUrl(), IMU=imovelDaUrl(); if(IMU){ usarImovel(IMU); if(!h) h='planta'; }
if(EST){ aplicarEstado($('simulacao'),EST); var xi=acharImovel(EST.lIm); if(xi) infoImovel('lIm',xi,''); }
ligarShare($('simulacao'),function(o){ var b=document.querySelector('.sm-tabs button.on'); o._aba=b?b.dataset.aba:''; },'Veja esta simulação de financiamento');
abrir(ANT[h]||h||'parcela');
})();
</script>
<script>${DOWN.js}</script>`;

  return casca({
    titulo: 'Central de Financiamento: simule parcela, entrada, ITBI e compra na planta',
    descricao: 'Simule grátis o financiamento do seu imóvel no Rio: parcela SAC e Price, entrada, ITBI e cartório, renda necessária, amortização, comparação de bancos e compra na planta.',
    caminho: '/financiamento/', imagem: '/assets/artigos/analise.jpg', tipo: 'website',
    ld: { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Central de Financiamento Imobiliário', url: 'https://arturconstante.com/financiamento/', applicationCategory: 'FinanceApplication', operatingSystem: 'Web', inLanguage: 'pt-BR', offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' }, author: { '@type': 'Person', name: 'Artur Constante' } },
    barra: `<a class="bt ouro" href="/#analise">Fazer minha análise</a><a class="bt borda" href="${falar}" target="_blank" rel="noopener">Falar com o Artur</a>`,
    corpo,
  });
}
