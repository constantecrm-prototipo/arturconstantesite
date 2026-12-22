// Central de Financiamento Imobiliário (arturconstante.com/financiamento).
// Um simulador por vez, em abas, com as mesmas peças das simulações das páginas de imóvel
// (topo azul, cabeçalho "Simulações", cartões .im-box, campos .im-ctrl, faixa .im-rendamin).
// Tabelas de cartório, ITBI e teto do SFH vêm do index.html. Juros 12,3% a.a. (mínimo 9%), parcela até 30% da renda, entrada mínima 20%.
import { ICO_DL } from './download.mjs';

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
.sm-nota{margin:4px 0 0;font-size:12.5px;line-height:1.6;color:var(--m)}.sm-nota b{color:var(--n)}
.sm-ok{display:inline-block;margin-left:6px;font-size:10px;letter-spacing:.08em;text-transform:uppercase;font-weight:700;color:#1f6b45;background:#e6f2ec;border-radius:99px;padding:2px 8px;vertical-align:2px}
@media(max-width:700px){.sm-tabs{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-right:-18px;padding-right:18px}.sm-tabs::-webkit-scrollbar{display:none}.sm-tabs button{flex:none}}
`;

const ABAS = [
  ['parcela', 'Parcela'], ['entrada', 'Entrada'], ['itbi', 'ITBI e cartório'], ['renda', 'Renda necessária'],
  ['amortizacao', 'Amortização'], ['comparar', 'Comparar bancos'], ['planta', 'Na planta'],
];

const ROT = Object.fromEntries(ABAS);

export function paginaFinanciamento({ casca, esc, zap, tabelas, DOWN = { js: '', css: '' } }) {
  if (!/var FAIXAS/.test(tabelas) || !/var REGISTRO/.test(tabelas)) throw new Error('Central de financiamento: não achei as tabelas de cartório no index.html.');
  const falar = esc(zap('Olá, Artur! Usei a Central de Financiamento do seu site e quero uma simulação personalizada.'));
  const din = (id, rot, v, k = '') => `<div><label for="${id}">${rot}</label><input id="${id}" type="text" inputmode="numeric" data-m${k ? ` data-k="${k}"` : ''} value="${v ? 'R$ ' + v.toLocaleString('pt-BR') : ''}" placeholder="R$ 0"></div>`;
  const prz = id => `<div><label for="${id}">Prazo</label><select id="${id}" data-k="prazo">${[10, 15, 20, 25, 30, 35].map(a => `<option value="${a * 12}"${a === 35 ? ' selected' : ''}>${a} anos</option>`).join('')}</select></div>`;
  const jur = (id, v = '12,3', k = 'juros') => `<div><label for="${id}">Juros ao ano (%)</label><input id="${id}" type="text" inputmode="decimal"${k ? ` data-k="${k}"` : ''} value="${v}"></div>`;
  const sis = (id, v = 'sac', k = 'sis') => `<div><label for="${id}">Sistema</label><select id="${id}"${k ? ` data-k="${k}"` : ''}><option value="sac"${v === 'sac' ? ' selected' : ''}>SAC</option><option value="price"${v === 'price' ? ' selected' : ''}>Price</option></select></div>`;
  const faixa = id => `<div class="im-rendamin" id="${id}"></div>`;
  const acoes = (id, t) => `<div class="sm-acoes"><button type="button" class="dl-bt" data-pdf="#ab-${id}" data-pdf-titulo="Central de Financiamento · ${ROT[id]}" data-pdf-tipo="Central de financiamento: ${ROT[id]}">${ICO_DL}Baixar PDF</button><a class="lk" href="/#analise">Fazer minha análise gratuita</a><a class="lk" href="${falar}" target="_blank" rel="noopener">Falar com o Artur</a></div>`;
  const aba = (id, t, sub, corpo) => `<div class="im-box sm-aba${id === 'planta' ? ' im-planta' : ''}" id="ab-${id}" role="tabpanel" aria-labelledby="tb-${id}"><h3>${t}</h3><p class="sub">${sub}</p>${corpo}${acoes(id, t)}</div>`;

  const corpo = `<link rel="stylesheet" href="/assets/ficha.css"><style>${CSS_ABAS}${DOWN.css}</style>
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
      `<div class="im-ctrl">${din('pV', 'Valor do imóvel', 600000, 'valor')}${din('pE', 'Entrada (com FGTS)', 120000)}${prz('pP')}${jur('pJ')}${sis('pS')}</div>
      <p class="sm-av" id="pAv"></p>${faixa('pR')}<table id="pT"></table>
      <details class="sm-det"><summary>Ver SAC e Price lado a lado</summary><div class="in"><div class="sm-lg"><span><i style="background:#0e1a2b"></i>SAC</span><span><i style="background:#c9a66b"></i>Price</span></div><div class="sm-graf" id="pG"></div><table class="q" id="pC"></table></div></details>`)}

    ${aba('entrada', 'Quanto você precisa ter em mãos', 'Os bancos financiam até 80% do imóvel. ITBI e cartório são pagos à vista e não podem sair do FGTS.',
      `<div class="im-ctrl">${din('eV', 'Valor do imóvel', 600000, 'valor')}${din('eG', 'Quanto você tem guardado', 150000)}${din('eF', 'FGTS (opcional)', 0)}</div>
      ${faixa('eR')}<table id="eT"></table><label class="opt"><input type="checkbox" id="eS" data-k="sfh"><span>Primeira aquisição residencial financiada pelo SFH (reduz escritura e registro em 50%)</span></label>`)}

    ${aba('itbi', 'ITBI e cartório', 'ITBI de 3% da Prefeitura do Rio, mais escritura e registro pela tabela do TJ-RJ de 2026.',
      `<div class="im-ctrl">${din('iV', 'Valor do imóvel', 600000, 'valor')}</div>
      ${faixa('iR')}<table id="iT"></table><label class="opt"><input type="checkbox" id="iS" data-k="sfh"><span>Primeira aquisição residencial financiada pelo SFH (reduz escritura e registro em 50%)</span></label>
      <p class="nota"><b>Estimativa, não orçamento.</b> O ITBI incide sobre o maior valor entre o preço da transação e o valor de referência da Prefeitura. Escritura e registro não incluem ISS, certidões, laudêmio nem honorários de advogado.</p>`)}

    ${aba('renda', 'Qual imóvel cabe na sua renda', 'Os bancos aceitam que a 1ª parcela use até 30% da renda bruta da família, descontadas outras parcelas que você já paga.',
      `<div class="im-ctrl">${din('rR', 'Renda familiar mensal', 15000)}${din('rD', 'Outras parcelas que paga', 0)}${din('rE', 'Entrada disponível', 150000)}${prz('rP')}${jur('rJ')}${sis('rS')}</div>
      ${faixa('rRm')}<table id="rT"></table>`)}

    ${aba('amortizacao', 'Quanto você economiza adiantando parcelas', 'Pagar um valor extra abate o saldo devedor e corta juros. Escolha entre terminar antes ou pagar parcelas menores.',
      `<div class="im-ctrl">${din('aV', 'Valor financiado', 480000)}${din('aM', 'Extra por mês', 500)}${din('aU', 'Aporte único (13º, FGTS)', 0)}<div><label for="aO">Quero</label><select id="aO"><option value="prazo">Terminar antes</option><option value="parcela">Parcela menor</option></select></div>${prz('aP')}${jur('aJ')}${sis('aS')}</div>
      ${faixa('aR')}<table id="aT"></table>
      <details class="sm-det"><summary>Ver a evolução da parcela</summary><div class="in"><div class="sm-lg"><span><i style="background:#c9a66b"></i>Sem adiantar</span><span><i style="background:#0e1a2b"></i>Adiantando</span></div><div class="sm-graf" id="aG"></div></div></details>`)}

    ${aba('comparar', 'Compare até três propostas de banco', 'A melhor proposta é a de menor custo total, não necessariamente a de menor parcela.',
      `<div class="im-ctrl">${din('cV', 'Valor financiado', 480000)}</div>
      ${[['A', '11,49', 420, 'sac'], ['B', '12,3', 420, 'sac'], ['C', '11,9', 360, 'price']].map(([n, j, p, s]) => `<div class="im-ctrl"><div><label for="cN${n}">Banco ${n}</label><input id="cN${n}" type="text" maxlength="20" value="Banco ${n}"></div>${jur('cJ' + n, j, '')}<div><label for="cP${n}">Prazo</label><select id="cP${n}">${[10, 15, 20, 25, 30, 35].map(a => `<option value="${a * 12}"${a * 12 === p ? ' selected' : ''}>${a} anos</option>`).join('')}</select></div>${sis('cS' + n, s, '')}</div>`).join('')}
      ${faixa('cR')}<table class="q" id="cT"></table>`)}

    ${aba('planta', 'Compra na planta: do sinal às chaves', 'Sinal de 10% e parcelas durante a obra até completar 30%. Os 70% restantes são corrigidos pelo INCC até a entrega e então financiados.',
      `<div class="im-ctrl">${din('lV', 'Valor do imóvel', 600000, 'valor')}<div><label for="lM">Meses até as chaves</label><select id="lM">${[12, 18, 24, 30, 36, 42, 48].map(m => `<option${m === 36 ? ' selected' : ''}>${m}</option>`).join('')}</select></div>${prz('lP')}${jur('lJ')}</div>
      ${faixa('lR')}<div class="pl-bar" id="lB" aria-hidden="true"></div><ol class="fluxo" id="lF"></ol><table id="lT"></table>
      <details class="sm-det"><summary>Ajustar sinal, parcelas da obra e INCC</summary><div class="in"><div class="im-ctrl"><div><label for="lS">Sinal (%)</label><input id="lS" type="text" inputmode="decimal" value="10"></div><div><label for="lC">Pago até as chaves (%)</label><input id="lC" type="text" inputmode="decimal" value="30"></div><div><label for="lI">INCC ao ano (%)</label><input id="lI" type="text" inputmode="decimal" value="5"></div></div></div></details>`)}

    <p class="sm-nota"><b>Simulação estimativa.</b> Os valores mudam conforme o perfil de crédito, a entrada, a taxa e as regras de cada banco, e não incluem seguros obrigatórios (MIP e DFI) nem taxa de administração. Não é proposta nem aprovação de crédito.</p>
  </section>
</div></main>
<script>
(function(){
'use strict';
${tabelas}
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
  $('pAv').textContent=V&&E<V*(1-LTV)-1?'Os bancos financiam até 80%: a entrada mínima é de '+R(V*(1-LTV))+'.':'';
  faixa('pR',[['Renda familiar mínima',R(t.primeira/COMP),'/mês'],[s==='sac'?'1ª parcela':'Parcela fixa',R(t.primeira),'/mês'],['Valor financiado',R(fin)]]);
  tabela('pT',[['Valor do imóvel',R2(V)],['Entrada',R2(E)],['Valor financiado',R2(fin)],[s==='sac'?'1ª parcela':'Parcela',R2(t.primeira),'forte'],['Última parcela',R2(t.ultima)],['Total de juros',R2(t.juros)],['Renda familiar mínima',R2(t.primeira/COMP),'total']]);
  var a=tab(fin,n,j,'sac'), b=tab(fin,n,j,'price'); curva('pG',[{P:a.P,c:'#0e1a2b'},{P:b.P,c:'#c9a66b'}],n);
  var me=function(x,y){ return x<=y?' class="melhor"':''; };
  $('pC').innerHTML='<thead><tr><th></th><th>SAC</th><th>Price</th></tr></thead><tbody><tr><td>1ª parcela</td><td'+me(a.primeira,b.primeira)+'>'+R(a.primeira)+'</td><td'+me(b.primeira,a.primeira)+'>'+R(b.primeira)+'</td></tr><tr><td>Última parcela</td><td>'+R(a.ultima)+'</td><td>'+R(b.ultima)+'</td></tr><tr><td>Renda mínima</td><td'+me(a.primeira,b.primeira)+'>'+R(a.primeira/COMP)+'</td><td'+me(b.primeira,a.primeira)+'>'+R(b.primeira/COMP)+'</td></tr><tr><td>Total de juros</td><td'+me(a.juros,b.juros)+'>'+R(a.juros)+'</td><td'+me(b.juros,a.juros)+'>'+R(b.juros)+'</td></tr><tr><td>Total pago</td><td'+me(a.total,b.total)+'>'+R(a.total)+'</td><td'+me(b.total,a.total)+'>'+R(b.total)+'</td></tr></tbody>';
}
function entrada(){
  var V=num($('eV').value), G=num($('eG').value), F=num($('eF').value), sfh=$('eS').checked&&V<=TETO_SFH; $('eS').disabled=V>TETO_SFH;
  var minE=V*(1-LTV), c=custos(V,sfh), doc=c?c.doc:V*0.045, cash=Math.max(0,minE-F), prec=cash+doc, falta=prec-G;
  faixa('eR',[['Total para ter em mãos',R(prec)],[falta>0?'Ainda falta juntar':'Você já tem e sobram',R(Math.abs(falta))],['Financiamento máximo',R(V*LTV)]]);
  tabela('eT',[['Entrada mínima (20%)',R2(minE)],['FGTS usado na entrada','− '+R2(Math.min(F,minE))],['Entrada em dinheiro',R2(cash)],['ITBI e cartório (à vista)',R2(doc)],['Total para ter em mãos',R2(prec),'total']]);
}
function itbi(){
  var V=num($('iV').value), sfh=$('iS').checked&&V<=TETO_SFH, c=custos(V,sfh); $('iS').disabled=V>TETO_SFH;
  if(!c){ faixa('iR',[['Total da documentação','—'],['Sobre o imóvel','—'],['ITBI (3%)',R(V*ALIQUOTA_ITBI)]]); tabela('iT',[['Valor acima da tabela do TJ-RJ: peça o cálculo ao cartório','']]); return; }
  faixa('iR',[['Total da documentação',R(c.doc)],['Sobre o valor do imóvel',P(V?c.doc/V*100:0)],['ITBI (3%)',R(c.itbi)]]);
  tabela('iT',[['Preço do imóvel',R2(V)],['ITBI (3%)',R2(c.itbi)],['Escritura (tabelionato)',R2(c.esc)],['Registro (RGI)',R2(c.reg)],['Total de documentação',R2(c.doc),'forte'],['Total estimado',R2(V+c.doc),'total']]);
}
function renda(){
  var Rr=num($('rR').value), D=num($('rD').value), E=num($('rE').value), n=+$('rP').value, j=jr('rJ'), s=$('rS').value, i=im(j);
  var parc=Math.max(0,Rr*COMP-D), fator=s==='sac'?(1/n+i):(i?i/(1-Math.pow(1+i,-n)):1/n), fin=parc/fator, imv=Math.max(0,Math.min(fin+E,E/(1-LTV))), usado=Math.max(0,Math.min(fin,imv-E)), t=tab(usado,n,j,s);
  faixa('rRm',[['Imóvel de até',R(imv)],['Parcela máxima',R(parc),'/mês'],['Financiamento possível',R(fin)]]);
  tabela('rT',[['Renda familiar',R2(Rr)],['Limite de 30% da renda',R2(Rr*COMP)],['Outras parcelas','− '+R2(D)],['Entrada disponível',R2(E)],['Valor financiado',R2(usado)],['1ª parcela',R2(t.primeira),'forte'],['Quem limita hoje',fin+E<=E/(1-LTV)?'a renda':'a entrada'],['Imóvel de até',R2(imv),'total']]);
}
function amort(){
  var V=num($('aV').value), n=+$('aP').value, j=jr('aJ'), s=$('aS').value, M=num($('aM').value), U=num($('aU').value), modo=$('aO').value, b=tab(V,n,j,s), t=tab(V,n,j,s,M,U,modo), k=Math.min(59,t.P.length-1,b.P.length-1);
  faixa('aR',[['Economia em juros',R(Math.max(0,b.juros-t.juros))],modo==='prazo'?['Termina em',anos(t.meses)]:['Parcela daqui a 5 anos',R(t.P[k]||0),'/mês'],modo==='prazo'?['Antes do previsto',anos(Math.max(0,b.meses-t.meses))]:['Sem adiantar',R(b.P[k]||0),'/mês']]);
  tabela('aT',[['Prazo sem adiantar',anos(b.meses)],['Prazo adiantando',anos(t.meses)],['Juros sem adiantar',R2(b.juros)],['Juros adiantando',R2(t.juros)],['Total pago adiantando',R2(t.total),'total']]);
  curva('aG',[{P:b.P,c:'#c9a66b',tr:1},{P:t.P,c:'#0e1a2b'}],n);
}
function comparar(){
  var V=num($('cV').value), L=['A','B','C'].map(function(n){ var t=tab(V,+$('cP'+n).value,jr('cJ'+n),$('cS'+n).value); t.nome=$('cN'+n).value.trim()||'Banco '+n; return t; });
  var tot=L.map(function(t){ return t.total; }), mn=Math.min.apply(null,tot), mx=Math.max.apply(null,tot), best=L[tot.indexOf(mn)];
  faixa('cR',[['Melhor proposta',best.nome],['Custo total',R(best.total)],['Economia sobre a mais cara',R(mx-mn)]]);
  var linha=function(r,f,menor){ var vs=L.map(f), alvo=menor?Math.min.apply(null,vs):null; return '<tr><td>'+r+'</td>'+vs.map(function(v){ return '<td'+(menor&&v===alvo?' class="melhor"':'')+'>'+R(v)+'</td>'; }).join('')+'</tr>'; };
  $('cT').innerHTML='<thead><tr><th></th>'+L.map(function(t){ return '<th>'+t.nome.replace(/</g,'')+'</th>'; }).join('')+'</tr></thead><tbody>'+linha('1ª parcela',function(t){ return t.primeira; },1)+linha('Última parcela',function(t){ return t.ultima; })+linha('Renda mínima',function(t){ return t.primeira/COMP; },1)+linha('Total de juros',function(t){ return t.juros; },1)+linha('Custo total',function(t){ return t.total; },1)+'</tbody>';
}
function planta(){
  var V=num($('lV').value), M=+$('lM').value, I=dec($('lI').value)/100, S=Math.min(100,dec($('lS').value))/100, C=Math.max(S,Math.min(100,dec($('lC').value)))/100, n=+$('lP').value, j=jr('lJ');
  var sinal=V*S, obra=V*(C-S), men=M?obra/M:0, saldo=V*(1-C), corr=saldo*Math.pow(1+I,M/12), t=tab(corr,n,j,'sac');
  faixa('lR',[['Mensal durante a obra',R(men),'/mês'],['Sinal na assinatura',R(sinal)],['1ª parcela após as chaves',R(t.primeira),'/mês']]);
  $('lB').innerHTML='<i class="a" style="flex:'+(S*100)+'">'+P(S*100)+'</i><i class="b" style="flex:'+((C-S)*100)+'">'+P((C-S)*100)+'</i><i class="c" style="flex:'+((1-C)*100)+'">'+P((1-C)*100)+'</i>';
  $('lF').innerHTML='<li><small>Sinal ('+P(S*100)+')</small><b>'+R(sinal)+'</b><span>na assinatura</span></li><li><small>Até a entrega ('+P((C-S)*100)+')</small><b>'+R(men)+'<i>/mês</i></b><span>total '+R(obra)+' · '+M+' mensais iguais</span></li><li><small>Depois da obra ('+P((1-C)*100)+')</small><b>'+R(saldo)+'</b><span>financiamento ou FGTS · aprox. '+R(corr)+' com INCC</span></li>';
  tabela('lT',[['Saldo corrigido pelo INCC',R2(corr)],['1ª parcela do financiamento (SAC)',R2(t.primeira),'forte'],['Última parcela',R2(t.ultima)],['Renda familiar nas chaves',R2(t.primeira/COMP),'total']]);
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
var ANT={simulador:'parcela',sac:'parcela',price:'parcela',amortizacao:'amortizacao',comparador:'comparar'}, h=location.hash.slice(1);
if(h==='price') $('pS').value='price';
document.querySelectorAll('[data-k="sis"]').forEach(function(o){ o.value=$('pS').value; });
document.querySelectorAll('.sm-det').forEach(function(d){ d.addEventListener('toggle',function(){ if(d.open) agendar(); }); });
var lg=innerWidth; addEventListener('resize',function(){ if(Math.abs(innerWidth-lg)>40){ lg=innerWidth; agendar(); } });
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
