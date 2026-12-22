// Simulador do investidor (arturconstante.com/investidor): página "Investimento Imobiliário".
// Mesmo visual das simulações das páginas de imóvel: topo azul, cabeçalho "Simulações" com abas,
// cartões .im-box, campos .im-ctrl e faixa .im-rendamin. Os dados ficam em abas; o resultado fica sempre ao lado.
// Tabelas de cartório, ITBI e teto do SFH vêm do index.html. Juros mínimo 9% a.a., como no resto do site.
// Renda fixa de referência: Selic 13,75% (Copom, dez/2026) → 100% do CDI líquido de IR de 15% ≈ 11,6% a.a.
import { ICO_DL } from './download.mjs';
import { CSS_ABAS } from './financiamento.mjs';
import { aj, CSS_EXTRA, botoesShare, conviteZap, seletorImovel, jsExtra } from './simuladores-extra.mjs';

const CSS = `
.iv-g{display:grid;grid-template-columns:minmax(0,400px) minmax(0,1fr);gap:20px;align-items:start;margin-top:18px}
.iv-g .im-box{margin:0}
.iv-in{position:sticky;top:96px}
.iv-in h4{font:600 11px var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--g);margin:2px 0 12px}
.iv-in .im-ctrl{grid-template-columns:1fr 1fr}
.iv-in .dica{font-size:12px;line-height:1.5;color:var(--m);margin:-6px 0 12px}
.iv-in .seg{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:6px;padding-top:14px;border-top:1px solid var(--l)}
.iv-in .seg button{border:0;background:none;font:600 13px var(--sans);color:var(--n);cursor:pointer;padding:6px 0}.iv-in .seg button[disabled]{opacity:.3;cursor:default}
.iv-ver{display:block;border-radius:10px;padding:16px 18px;margin:0 0 16px;border:1px solid #cfe5d8;border-left:4px solid #1f8f55;background:#eef8f2}
.iv-ver.m{border-color:#f0dfb8;border-left-color:#c98a12;background:#fff8e8}.iv-ver.r{border-color:#f2d3cd;border-left-color:#c2412d;background:#fdf0ed}
.iv-ver b{display:block;font-family:var(--serif);font-size:23px;font-weight:600;color:var(--n);line-height:1.1;margin-bottom:4px}
.iv-ver span{display:block;font-size:13.5px;line-height:1.55;color:#3d414a}
.iv-ver small{display:block;font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;font-weight:600;color:var(--m);margin-bottom:4px}
.iv-res h3 .an{color:var(--g)}
.iv-sm{font:600 11px var(--sans)!important;letter-spacing:.14em;text-transform:uppercase;color:var(--g)!important;margin:18px 0 6px!important}
@media(max-width:980px){.iv-g{grid-template-columns:minmax(0,1fr)}.iv-in{position:static}}
`;

// receita de temporada: receita por hóspede da base MV Host × hóspedes (cenários conservador, realista e otimista, como nas páginas de imóvel)
const ETAPAS = [['compra', 'Compra'], ['financiamento', 'Financiamento'], ['aluguel', 'Aluguel e custos'], ['venda', 'Valorização e venda']];

export function paginaInvestidor({ casca, esc, zap, tabelas, rendaFixa = 11.6, DOWN = { js: '', css: '' }, carteira = [] }) {
  if (!/var FAIXAS/.test(tabelas)) throw new Error('Simulador do investidor: não achei as tabelas de cartório no index.html.');
  if (!/var MVS=/.test(tabelas) || !/function capacidade/.test(tabelas)) throw new Error('Simulador do investidor: não achei a base MV Host (var MV, MVS, capacidade) no index.html.');
  const falar = esc(zap('Olá, Artur! Usei o simulador do investidor no seu site e quero analisar um imóvel para investir.'));
  const m = (id, rot, v) => `<div><label for="${id}">${rot}</label><input id="${id}" type="text" inputmode="numeric" data-m value="${v ? 'R$ ' + v.toLocaleString('pt-BR') : ''}" placeholder="R$ 0"></div>`;
  const p = (id, rot, v) => `<div><label for="${id}">${rot}</label><input id="${id}" type="text" inputmode="decimal" value="${String(v).replace('.', ',')}"></div>`;
  const sel = (id, rot, ops, v) => `<div><label for="${id}">${rot}</label><select id="${id}">${ops.map(([k, t]) => `<option value="${k}"${k === v ? ' selected' : ''}>${t}</option>`).join('')}</select></div>`;
  const etapa = (id, t, corpo) => `<div class="sm-aba" id="ab-${id}" role="tabpanel" aria-labelledby="tb-${id}"><h4>${t}</h4>${corpo}</div>`;

  const corpo = `<link rel="stylesheet" href="/assets/ficha.css"><style>${CSS_ABAS}${CSS}${CSS_EXTRA}${DOWN.css}</style>
<header class="hero"><div class="wrap">
  <div class="mig" role="navigation" aria-label="Você está em"><a href="/">Início</a> › Investimento Imobiliário</div>
  <div class="eyebrow"><span class="bd ouro">Para investidores</span><span class="bd">Temporada ou aluguel</span></div>
  <h1>Investimento Imobiliário</h1>
  <p class="sub">Quanto o imóvel rende, em quanto tempo o capital volta e se vale mais que a renda fixa.</p>
</div></header>
<main class="corpo"><div class="wrap">
  <section class="simul" id="simulacao" aria-labelledby="sm-t">
    <div class="simul-hd"><p class="olho">Simulador do investidor</p><h2 id="sm-t">Preencha por etapas</h2><p>O resultado ao lado muda na hora, a cada número que você troca.</p>
      <div class="sm-tabs" role="tablist" aria-label="Etapas">${ETAPAS.map(([id, t], i) => `<button type="button" role="tab" id="tb-${id}" data-aba="${id}" aria-controls="ab-${id}">${i + 1}. ${t}</button>`).join('')}</div></div>
    <div class="iv-g">
      <form class="im-box iv-in" id="ivDados" onsubmit="return false" aria-label="Seus números"><h3>Seus números</h3>
        ${etapa('compra', 'Compra', `${seletorImovel('ivIm', 'Escolha um imóvel para preencher valor, metragem, condomínio e IPTU.')}<div class="im-ctrl">${m('vV', 'Valor do imóvel', 600000)}${sel('forma', 'Forma de compra', [['fin', 'Financiada'], ['vista', 'À vista']], 'fin')}
          <div class="so-fin">${m('vE', 'Entrada', 300000).replace(/^<div>|<\/div>$/g, '')}</div><div class="so-fin">${p('vEp', 'Entrada (%)', '50%').replace(/^<div>|<\/div>$/g, '')}</div>${m('vM', 'Mobília e reforma', 45000)}</div>
          <label class="opt"><input type="checkbox" id="vSfh"><span>Primeira aquisição pelo SFH (reduz escritura e registro em 50%)</span></label>`)}
        ${etapa('financiamento', 'Financiamento', `<p class="dica" id="dVista" hidden>Compra à vista: sem financiamento. Volte à etapa 1 para mudar.</p>
          <div class="im-ctrl">${p('jur', 'Juros ao ano (%)', 12.3)}${sel('prz', 'Prazo', [10, 15, 20, 25, 30, 35].map(a => [String(a * 12), a + ' anos']), '420')}${sel('sis', 'Sistema', [['sac', 'SAC'], ['price', 'Price']], 'sac').replace('>Sistema</label>', '>Sistema' + aj('sistema') + '</label>')}${m('seg', 'Seguros e taxas/mês', 150)}${m('tar', 'Tarifas do banco', 3500)}</div>
          <p class="dica">Seguros MIP e DFI, taxa de administração e avaliação do imóvel entram no custo efetivo (CET).</p>`)}
        ${etapa('aluguel', 'Aluguel e custos', `<div class="im-ctrl">${sel('modo', 'Tipo de locação', [['temporada', 'Por temporada'], ['tradicional', 'Tradicional']], 'temporada')}
          <div class="so-t"><label for="met">Metragem (m²)</label><input id="met" type="text" inputmode="numeric" value="35"></div>
          <div class="so-t"><label for="hsp">Hóspedes</label><select id="hsp">${[2, 3, 4, 5, 6, 7, 8, 9, 10].map(h => `<option${h === 4 ? ' selected' : ''}>${h}</option>`).join('')}</select></div>
          <div class="so-t"><label for="cen">Cenário${aj('cenario')}</label><select id="cen"><option value="conservador">Conservador</option><option value="realista" selected>Realista</option><option value="otimista">Otimista</option></select></div>
          <div class="so-a" hidden>${m('alu', 'Aluguel mensal', 3800).replace(/^<div>|<\/div>$/g, '')}</div><div class="so-a" hidden>${p('vac', 'Vacância (%)', 6).replace(/^<div>|<\/div>$/g, '')}</div>
          ${p('adm', 'Taxa de administração (%)', 18).replace('</label>', aj('adm') + '</label>')}${p('imp', 'Impostos (% da renda)', 10)}${m('con', 'Condomínio/mês', 800)}${m('ipt', 'IPTU/mês', 150)}
          <div class="so-t"><label for="lmp">Limpeza (% da receita)</label><input id="lmp" type="text" inputmode="decimal" value=""></div><div class="so-t"><label for="opr">Internet + luz/mês</label><input id="opr" type="text" inputmode="numeric" data-m value=""></div>
          <div class="so-a" hidden>${m('ctz', 'Contas/mês', 80).replace(/^<div>|<\/div>$/g, '')}</div>${p('rea', 'Reajuste ao ano (%)', 5)}</div>
          <p class="dica so-t" id="capD"></p>
          <p class="dica">Reajuste da renda e dos custos: o IPCA projetado pelo Boletim Focus está perto de 5% ao ano. Taxa de administração: a base MV Host é a receita bruta, antes da taxa de 18% que a MV Host cobra. Troque pela taxa da sua administradora, ou deixe 0 se você mesmo administra.</p>`)}
        ${etapa('venda', 'Valorização e venda', `<div class="im-ctrl">${p('vlz', 'Valorização ao ano (%)', 6)}${sel('hor', 'Horizonte', [5, 10, 15, 20].map(a => [String(a), a + ' anos']), '10')}${p('cor', 'Corretagem na venda (%)', 6)}${p('irg', 'IR sobre o ganho (%)', 15)}${p('rfx', 'Renda fixa líquida (% a.a.)', rendaFixa)}</div>
          <p class="dica">Renda fixa: 100% do CDI com a Selic a 13,75%, já descontado o IR de 15%.</p>`)}
        <div class="seg"><button type="button" id="ant">‹ Etapa anterior</button><button type="button" id="prox">Próxima etapa ›</button></div>
      </form>

      <div class="im-box iv-res" id="ivRes"><h3>Resultado em <span class="an" id="rAn">10 anos</span></h3><p class="sub" id="rSub"></p>
        <div class="sm-frase" id="rFr"></div>
        <div class="iv-ver" id="ver"></div>
        <div class="im-rendamin" id="rK"></div>
        <div class="sm-lg"><span><i style="background:#0e1a2b"></i>Patrimônio com o imóvel</span><span><i style="background:#c9a66b"></i>Mesmo capital na renda fixa</span></div>
        <div class="sm-graf" id="g1"></div>
        <table id="rT" style="margin-top:12px"></table>
        <details class="sm-det"><summary>Ver os 37 indicadores</summary><div class="in" id="rI"></div></details>
        <details class="sm-det"><summary>Comparar cenários pessimista, realista e otimista</summary><div class="in"><table class="q" id="rC"></table></div></details>
        ${conviteZap('cv-investidor', 'Quer que eu compare com as opções reais da carteira?')}
        <p class="nota"><b>Simulação estimativa.</b> Diária, ocupação, aluguel e valorização são hipóteses: troque pelos números do imóvel que você avalia. Impostos simplificados. Locação por temporada depende das regras do condomínio. Não é recomendação de investimento.</p>
        <div class="sm-acoes"><button type="button" class="dl-bt" data-pdf="#ivDados,#ivRes" data-pdf-titulo="Simulador do investidor" data-pdf-tipo="Simulador do investidor">${ICO_DL}Baixar relatório em PDF</button>${botoesShare()}<a class="lk" href="/#ver-temporada">Ver imóveis para temporada</a></div>
      </div>
    </div>
  </section>
</div></main>
<script>
(function(){
'use strict';
${tabelas}
${jsExtra(carteira)}
var aj=window.aj;
function faixaT(v,t){ for(var i=0;i<FAIXAS.length;i++){ if(v<=FAIXAS[i]) return t[i]; } return null; }
function custos(p,sfh){ var itbi=p*ALIQUOTA_ITBI, e=faixaT(p,ESCRITURA), r=faixaT(p,REGISTRO); if(e===null||r===null){ e=p*0.006; r=p*0.006; } if(sfh){ e/=2; r/=2; } return itbi+e+r; }
var $=function(id){ return document.getElementById(id); };
function num(t){ var d=String(t||'').replace(/[^\\d]/g,''); return d?+d:0; }
function dec(t){ var v=parseFloat(String(t||'').replace(/[^\\d,.-]/g,'').replace(',','.')); return isNaN(v)?0:v; }
function R(n){ return (n<0?'− ':'')+'R$ '+Math.round(Math.abs(n)).toLocaleString('pt-BR'); }
function Rk(n){ var a=Math.abs(n); return (n<0?'− ':'')+(a>=1e6?'R$ '+(a/1e6).toLocaleString('pt-BR',{maximumFractionDigits:2})+' mi':R(a)); }
function P(n,c){ if(n==null||!isFinite(n)) return '—'; var f=Math.pow(10,c==null?1:c); return (Math.round(n*f)/f).toLocaleString('pt-BR')+'%'; }
function anos(m){ if(m==null) return 'acima de 50 anos'; var a=Math.floor(m/12), r=m%12; return ((a?a+(a===1?' ano':' anos'):'')+(a&&r?' e ':'')+(r?r+(r===1?' mês':' meses'):''))||'imediato'; }
function mens(a){ return Math.pow(1+a/100,1/12)-1; }
function anual(m){ return (Math.pow(1+m,12)-1)*100; }
function tir(F){ var npv=function(r){ var s=0,d=1; for(var k=0;k<F.length;k++){ s+=F[k]/d; d*=1+r; } return s; }, a=-0.2, b=0.2, fa=npv(a), fb=npv(b); if(!isFinite(fa)||!isFinite(fb)||fa*fb>0) return null; for(var i=0;i<100;i++){ var c=(a+b)/2, fc=npv(c); if(fa*fc<=0) b=c; else { a=c; fa=fc; } } return (a+b)/2; }
function ler(){
  var V=num($('vV').value), vista=$('forma').value==='vista';
  return { modo:$('modo').value, V:V, vista:vista, E:vista?V:Math.min(V,num($('vE').value)), M:num($('vM').value), sfh:$('vSfh').checked&&V<=TETO_SFH,
    j:Math.max(9,Math.min(30,dec($('jur').value)||12.3)), n:+$('prz').value, sis:$('sis').value, seg:num($('seg').value), tar:num($('tar').value),
    hosp:+$('hsp').value, cen:$('cen').value, limp:dec($('lmp').value)/100, alu:num($('alu').value), vac:Math.min(100,Math.max(0,dec($('vac').value)))/100,
    adm:dec($('adm').value)/100, imp:dec($('imp').value)/100, fixo:num($('con').value)+num($('ipt').value)+($('modo').value==='temporada'?num($('opr').value):num($('ctz').value)), rea:dec($('rea').value)/100,
    vlz:dec($('vlz').value)/100, H:+$('hor').value, cor:dec($('cor').value)/100, irg:dec($('irg').value)/100, rf:dec($('rfx').value) };
}
function sim(d){
  var doc=custos(d.V,d.sfh), fin=d.vista?0:Math.max(0,d.V-d.E), tar=fin?d.tar:0, C0=d.E+doc+d.M+tar;
  var i=mens(d.j), n=d.n, amF=fin/n, pmt=fin?(i?fin*i/(1-Math.pow(1+i,-n)):fin/n):0, saldo=fin, jurT=0, pagoT=0, p1=0, pU=0;
  var tp=d.modo==='temporada', pctOp=d.adm+(tp?d.limp:0), pctV=pctOp+d.imp, rec0=tp?MVS.rph[d.cen]*d.hosp:d.alu*(1-d.vac), rf=mens(d.rf), F=[-C0], cum=-C0, pay=null, conta=0, H=d.H*12, vb=[], noi1=0, cf1=0, rec1=0, saldoH=0, contaH=0, finF=[fin-tar], cy=[], ca=0;
  for(var k=1;k<=600;k++){
    var cr=Math.pow(1+d.rea,Math.floor((k-1)/12)), rec=rec0*cr, noi=rec-rec*pctOp-d.fixo*cr, irA=rec*d.imp, ds=0;
    if(saldo>0.01){ var ju=saldo*i, am=d.sis==='sac'?amF:pmt-ju; if(am>saldo) am=saldo; ds=am+ju; saldo-=am; jurT+=ju; pagoT+=ds; if(k===1) p1=ds; pU=ds; ds+=d.seg; finF.push(-(am+ju+d.seg)); }
    var cf=noi-irA-ds; if(k<=12){ noi1+=noi; cf1+=cf; rec1+=rec; }
    if(k<=H){ conta=conta*(1+rf)+cf; F.push(cf); if(k%12===0) vb.push(d.V*Math.pow(1+d.vlz,k/12)-saldo+conta); if(k===H){ saldoH=saldo; contaH=conta; } }
    ca+=cf; if(k%12===0){ cy.push(ca); ca=0; }
    cum+=cf; if(pay===null&&cum>=0) pay=k;
  }
  var cet=fin?tir(finF):null, Vf=d.V*Math.pow(1+d.vlz,d.H), custoAq=d.V+doc+d.M, ganho=Vf-custoAq, ir=Math.max(0,ganho)*d.irg, venda=Vf*(1-d.cor)-ir;
  F[F.length-1]+=venda-saldoH;
  var tm=tir(F), patr=venda-saldoH+contaH, rfF=C0*Math.pow(1+d.rf/100,d.H), lucro=patr-C0, eqv=C0>0&&patr>0?(Math.pow(patr/C0,1/d.H)-1)*100:null, vpl=0, dd=1;
  for(var q=0;q<F.length;q++){ vpl+=F[q]/dd; dd*=1+rf; }
  var pct=1-pctV, eq=pct>0?(d.fixo+p1+(fin?d.seg:0))/pct:null;
  return { d:d, doc:doc, fin:fin, tar:tar, C0:C0, custoAq:custoAq, p1:p1, pU:pU, pagoT:pagoT, jurT:jurT, cet:cet==null?null:anual(cet), saldoH:saldoH, rec0:rec0, noi1:noi1, cf1:cf1,
    yb:rec1/d.V*100, yl:noi1/custoAq*100, cap:noi1/d.V*100, pay:pay, Vf:Vf, ganho:ganho, ir:ir, venda:venda, lucroVenda:venda-custoAq, tir:tm==null?null:anual(tm), vpl:vpl,
    patr:patr, rfF:rfF, lucro:lucro, cy:cy, roi:C0?lucro/C0*100:null, coc:C0?cf1/C0*100:null, eqv:eqv, vb:vb, eq:eq };
}
function ver(s){ var t=s.tir, rf=s.d.rf; if(t==null||s.patr<=0) return ['r','Pouco atrativo']; if(t>=rf+2) return ['','Atrativo']; if(t>=rf-0.5) return ['m','Moderado']; return ['r','Pouco atrativo']; }
function linhas(L){ return '<tbody>'+L.map(function(x){ return '<tr'+(x[2]?' class="'+x[2]+'"':'')+'><td>'+x[0]+'</td><td>'+x[1]+'</td></tr>'; }).join('')+'</tbody>'; }
function grafico(id,H,a,b){
  var el=$(id), W=Math.max(280,el.clientWidth||600), Hh=W<480?180:210, all=a.concat(b,[0]), mx=Math.max.apply(null,all)*1.08||1, mn=Math.min(0,Math.min.apply(null,all));
  var x=function(t){ return 46+t/H*(W-56); }, y=function(v){ return 10+(1-(v-mn)/(mx-mn))*(Hh-34); }, g='';
  for(var t=0;t<=3;t++){ var v=mn+(mx-mn)*t/3; g+='<line x1="46" x2="'+W+'" y1="'+y(v)+'" y2="'+y(v)+'" stroke="#efe9df"/><text x="40" y="'+(y(v)+4)+'" text-anchor="end">'+(Math.abs(v)>=1e6?(v/1e6).toFixed(1).replace('.',',')+' mi':Math.round(v/1000)+' mil')+'</text>'; }
  for(var k=0;k<=H;k+=H>10?5:H>5?2:1) g+='<text x="'+x(k)+'" y="'+(Hh-6)+'" text-anchor="middle">'+(k?'ano '+k:'hoje')+'</text>';
  [[a,'#0e1a2b'],[b,'#c9a66b']].forEach(function(s){ var d='M'+x(0)+' '+y(s[0][0]); for(var k=1;k<s[0].length;k++) d+='L'+x(k).toFixed(1)+' '+y(s[0][k]).toFixed(1); g+='<path d="'+d+'" fill="none" stroke="'+s[1]+'" stroke-width="2.6"/>'; });
  el.innerHTML='<svg viewBox="0 0 '+W+' '+Hh+'" role="img" aria-label="Patrimônio ao longo do horizonte">'+g+'</svg>';
}
var entPct=true, CEN={conservador:'Conservador',realista:'Realista',otimista:'Otimista'}, VAZIO=MV.filter(function(m){ return !m[1]; }).length;
/* base MV Host: limpeza e internet + luz da unidade real, capacidade pela metragem (mesma regra das páginas de imóvel) */
$('lmp').value=String(+MVS.limp.toFixed(1)).replace('.',','); $('opr').value=R(MVS.oper);
function capUI(){ var a=num($('met').value), c=capacidade(a); if(!$('hsp').dataset.mx) $('hsp').value=String(Math.min(10,Math.max(2,c.min)));
  $('capD').textContent='Capacidade estimada'+(a?' para '+a+' m²':'')+': '+(c.mais?c.min+' ou mais':c.min+' a '+c.max)+' hóspedes. Receita por hóspede na base MV Host (Send 801B, '+MV_HOSP+' hóspedes, 13 meses fechados): '+R(MVS.rph[$('cen').value])+'/mês no cenário '+CEN[$('cen').value].toLowerCase()+'.'; }
function tudo(){
  var V=num($('vV').value), vista=$('forma').value==='vista', tp=$('modo').value==='temporada';
  if(entPct){ var e=Math.round(V*Math.min(100,dec($('vEp').value))/100); $('vE').value=e?R(e):''; } else $('vEp').value=V?P(num($('vE').value)/V*100,0):'';
  document.querySelectorAll('.so-fin').forEach(function(e){ e.hidden=vista; }); $('dVista').hidden=!vista; $('vSfh').disabled=V>TETO_SFH;
  document.querySelectorAll('.so-t').forEach(function(e){ e.hidden=!tp; }); document.querySelectorAll('.so-a').forEach(function(e){ e.hidden=tp; });
  var d=ler(), s=sim(d), v=ver(s), dif=s.patr-s.rfF;
  var pe=sim(Object.assign({},d,tp?{cen:'conservador'}:{alu:d.alu*0.85},{vlz:Math.max(0,d.vlz-0.03)})), ot=sim(Object.assign({},d,tp?{cen:'otimista'}:{alu:d.alu*1.1},{vlz:d.vlz+0.02}));
  $('rAn').textContent=d.H+' anos'; $('rSub').textContent=(tp?'Locação por temporada':'Aluguel tradicional')+' · compra '+(d.vista?'à vista':'financiada')+' · imóvel de '+R(d.V);
  $('ver').className='iv-ver'+(v[0]?' '+v[0]:''); var ano=0; for(var y=0;y<s.cy.length;y++){ if(s.cy[y]>=0){ ano=y+1; break; } }
  $('rFr').innerHTML='<small>Este investimento em uma frase</small><span>Com '+R(s.C0)+' do seu bolso, '+(s.cf1>=0?'o imóvel paga as próprias contas desde o início e deixa cerca de '+R(s.cf1/12)+' por mês':'no 1º ano você completa cerca de '+R(-s.cf1/12)+' por mês para pagar as contas'+(ano?', e o aluguel passa a cobrir tudo a partir do '+ano+'º ano':', e o aluguel não chega a cobrir parcela e custos')) +'. Em '+d.H+' anos, o patrimônio pode chegar a '+Rk(s.patr)+', '+(dif>=0?Rk(dif)+' a mais':Rk(-dif)+' a menos')+' que o mesmo dinheiro na renda fixa.</span>';
  $('ver').innerHTML='<small>Indicador de viabilidade'+aj('viab')+'</small><b>Investimento '+v[1].toLowerCase()+'</b><span>Taxa interna de retorno de '+P(s.tir)+' ao ano, contra '+P(d.rf)+' da renda fixa. '+(dif>=0?'O imóvel termina '+Rk(dif)+' à frente.':'A renda fixa termina '+Rk(-dif)+' à frente.')+'</span>';
  $('rK').innerHTML=[['Renda mensal',R(s.cf1/12),'/mês'],['Rentabilidade anual'+aj('rentAnual'),P(s.eqv)],['Prazo de retorno'+aj('payback'),anos(s.pay)]].map(function(x){ return '<div><small>'+x[0]+'</small><b>'+x[1]+(x[2]?'<em>'+x[2]+'</em>':'')+'</b></div>'; }).join('');
  var rfL=[s.C0]; for(var t=1;t<=d.H;t++) rfL.push(s.C0*Math.pow(1+d.rf/100,t)); grafico('g1',d.H,[s.C0].concat(s.vb),rfL);
  atualizarConvite('cv-investidor','Olá, Artur! Usei o simulador do investidor no seu site: imóvel de '+R(d.V)+' ('+(tp?'temporada':'aluguel tradicional')+', compra '+(d.vista?'à vista':'financiada')+'), capital de '+R(s.C0)+', renda mensal estimada de '+R(s.cf1/12)+', TIR de '+P(s.tir)+' a.a. e patrimônio projetado de '+Rk(s.patr)+' em '+d.H+' anos (viabilidade: '+v[1].toLowerCase()+'). Quer comparar com as opções reais da carteira?');
  $('rT').innerHTML=linhas([['Capital necessário',R(s.C0)],['Patrimônio projetado',Rk(s.patr)],['Lucro líquido projetado',Rk(s.lucro)],['Mesmo capital na renda fixa',Rk(s.rfF)],['Diferença para a renda fixa',(dif>=0?'+ ':'')+Rk(dif),'total']]);
  var AJ={9:'cet',14:'yield',15:'liq',16:'cap',17:'payback',25:'roi',26:'tir',27:'vpl',28:'oport',29:'liquidez',30:'roe',37:'equil'}, G=function(t,L){ return '<h3 class="iv-sm">'+t+'</h3><table>'+linhas(L.map(function(x){ return [x[0]+'. '+x[1]+(AJ[x[0]]?aj(AJ[x[0]]):''),x[2]]; }))+'</table>'; };
  $('rI').innerHTML=G('1. Aquisição',[[1,'Valor de compra',R(d.V)],[2,'Custo total de aquisição',R(s.custoAq)],[3,'Valor de entrada',R(d.E)],[4,'ITBI e cartório',R(s.doc)],[5,'Mobília e reforma',R(d.M)],[6,'Valor total investido',R(s.C0)]])+
    G('2. Financiamento',s.fin?[[7,'Saldo devedor (início / fim)',R(s.fin)+' / '+R(s.saldoH)],[8,'Taxa de juros',P(d.j)+' a.a.'],[9,'Custo efetivo total (CET)',P(s.cet)+' a.a.'],[10,d.sis==='sac'?'1ª e última parcela':'Parcela fixa',d.sis==='sac'?R(s.p1+d.seg)+' / '+R(s.pU+d.seg):R(s.p1+d.seg)],[11,'Total pago no financiamento',Rk(s.pagoT)],[12,'Juros totais pagos',Rk(s.jurT)]]:[[7,'Saldo devedor','compra à vista'],[8,'Taxa de juros','—'],[9,'CET','—'],[10,'Parcelas','—'],[11,'Total pago','—'],[12,'Juros','R$ 0']])+
    G('3. Rentabilidade',[[13,tp?'Receita mensal estimada':'Aluguel mensal estimado',R(s.rec0)],[14,'Rentabilidade bruta (yield)',P(s.yb)+' a.a.'],[15,'Rentabilidade líquida (antes do IR)',P(s.yl)+' a.a.'],[16,'Cap rate (antes do IR)',P(s.cap)+' a.a.'],[17,'Payback',anos(s.pay)],[18,'Fluxo de caixa (mês / ano)',R(s.cf1/12)+' / '+R(s.cf1)],[19,tp?'Meses sem reserva na base MV Host':'Vacância estimada',tp?VAZIO+' de '+MV.length+' meses':P(d.vac*100,0)]])+
    G('4. Valorização',[[20,'Valorização projetada',P(d.vlz*100)+' a.a.'],[21,'Valor futuro do imóvel',Rk(s.Vf)],[22,'Ganho de capital',Rk(s.ganho)],[23,'Preço estimado de revenda',Rk(s.Vf*(1-d.cor))],[24,'Lucro líquido na venda',Rk(s.lucroVenda)]])+
    G('5. Indicadores de investimento',[[25,'ROI',P(s.roi)],[26,'TIR',P(s.tir)+' a.a.'],[27,'VPL (a '+P(d.rf)+' a.a.)',Rk(s.vpl)],[28,'Custo de oportunidade',Rk(s.rfF-s.C0)],[29,'Liquidez estimada',d.V<=800000?'Alta':d.V<=2000000?'Média':'Baixa'],[30,'Retorno sobre capital próprio',P(s.coc)+' a.a.']])+
    G('6. Comparativo e decisão',[[31,'Cenário pessimista',Rk(pe.patr)+' · TIR '+P(pe.tir)],[32,'Cenário realista',Rk(s.patr)+' · TIR '+P(s.tir)],[33,'Cenário otimista',Rk(ot.patr)+' · TIR '+P(ot.tir)],[34,'Comparação com a renda fixa',(dif>=0?'+ ':'')+Rk(dif)],[35,'Patrimônio acumulado',Rk(s.patr)],[36,'Rentabilidade anual equivalente',P(s.eqv)+' a.a.'],[37,'Ponto de equilíbrio',s.eq==null?'—':tp?R(s.eq)+'/mês de receita':R(s.eq/((1-d.vac)||1))+'/mês de aluguel']]);
  var col=function(f){ return '<td>'+f(pe)+'</td><td>'+f(s)+'</td><td>'+f(ot)+'</td>'; };
  $('rC').innerHTML='<thead><tr><th></th><th>Pessimista</th><th>Realista</th><th>Otimista</th></tr></thead><tbody>'+
    '<tr><td>'+(tp?'Base MV Host':'Aluguel')+' / valorização</td>'+col(function(x){ return (tp?CEN[x.d.cen]:R(x.d.alu))+' / '+P(x.d.vlz*100,0); })+'</tr>'+
    '<tr><td>Renda mensal</td>'+col(function(x){ return R(x.cf1/12); })+'</tr><tr><td>Patrimônio</td>'+col(function(x){ return Rk(x.patr); })+'</tr>'+
    '<tr><td>TIR</td>'+col(function(x){ return P(x.tir); })+'</tr><tr><td>Viabilidade</td>'+col(function(x){ return ver(x)[1]; })+'</tr></tbody>';
}
var raf=0; function agendar(){ cancelAnimationFrame(raf); raf=requestAnimationFrame(function(){ capUI(); tudo(); }); }
$('hsp').addEventListener('change',function(){ $('hsp').dataset.mx=1; }); $('met').addEventListener('input',function(){ delete $('hsp').dataset.mx; });
var PADRAO={temporada:{adm:'18',con:800,ipt:150},tradicional:{adm:'10',con:0,ipt:0}};
document.querySelectorAll('#ivDados input,#ivDados select').forEach(function(el){
  function mudou(){
    if(el.hasAttribute('data-m')){ var p=el.selectionStart, L=el.value.length, v=num(el.value); el.value=v?R(v):''; try{ var q=Math.max(0,p+el.value.length-L); el.setSelectionRange(q,q); }catch(e){} }
    if(el.id==='vE') entPct=false; if(el.id==='vEp') entPct=true;
    if(el.id==='modo'){ var pd=PADRAO[el.value]; $('adm').value=pd.adm; ['con','ipt'].forEach(function(k){ $(k).value=pd[k]?R(pd[k]):''; }); }
    agendar(); }
  el.addEventListener('input',mudou); el.addEventListener('change',mudou);
});
var tabs=[].slice.call(document.querySelectorAll('.sm-tabs button')), atual=0;
function abrir(i,foco){ atual=(i+tabs.length)%tabs.length; tabs.forEach(function(b,k){ var on=k===atual; b.classList.toggle('on',on); b.setAttribute('aria-selected',on); b.tabIndex=on?0:-1; $('ab-'+b.dataset.aba).classList.toggle('on',on); });
  if(foco) tabs[atual].focus(); $('ant').disabled=atual===0; $('prox').disabled=atual===tabs.length-1; }
tabs.forEach(function(b,i){ b.addEventListener('click',function(){ abrir(i); }); b.addEventListener('keydown',function(e){ var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0; if(!d) return; e.preventDefault(); abrir(i+d,true); }); });
$('ant').onclick=function(){ abrir(atual-1); }; $('prox').onclick=function(){ abrir(atual+1); if(innerWidth<980) $('ivDados').scrollIntoView({behavior:'smooth',block:'start'}); };
if(location.hash==='#tradicional'){ $('modo').value='tradicional'; $('modo').dispatchEvent(new Event('change')); }
document.querySelectorAll('.sm-det').forEach(function(d){ d.addEventListener('toggle',function(){ if(d.open) agendar(); }); });
var lg=innerWidth; addEventListener('resize',function(){ if(Math.abs(innerWidth-lg)>40){ lg=innerWidth; agendar(); } });
encherSeletor('ivIm');
function usarImovel(x){ if(!x) return; $('ivIm').value=x.c; $('vV').value=R(x.v); var info=[];
  var modo=x.ss?'temporada':'tradicional'; if($('modo').value!==modo){ $('modo').value=modo; $('adm').value=PADRAO[modo].adm; }
  if(x.a){ $('met').value=String(x.a); delete $('hsp').dataset.mx; info.push(x.a+' m²'); }
  $('con').value=x.cd?R(x.cd):''; $('ipt').value=x.ip?R(x.ip):''; info.push(x.ss?'aceita temporada':'sem temporada: simulado como aluguel tradicional');
  infoImovel('ivIm',x,info.join(' · ')); agendar(); }
$('ivIm').addEventListener('change',function(){ var x=acharImovel($('ivIm').value); if(x) usarImovel(x); else infoImovel('ivIm',null); });
var IMU=imovelDaUrl(), EST=estadoDaUrl(); if(IMU) usarImovel(IMU);
if(EST){ aplicarEstado($('simulacao'),EST); entPct=EST._ep!==0; var xi=acharImovel(EST.ivIm); if(xi) infoImovel('ivIm',xi,''); }
ligarShare($('simulacao'),function(o){ o._ep=entPct?1:0; },'Veja esta simulação de investimento');
abrir(0); capUI(); tudo();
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
