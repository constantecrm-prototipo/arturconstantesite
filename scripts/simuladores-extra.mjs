// Peças comuns da Central de Financiamento e do simulador do investidor:
// explicação dos termos ("?"), imóveis da carteira (da planilha), link para compartilhar a simulação e frase-resumo.

// Uma linha de explicação por termo. Para mudar um texto, edite aqui.
export const AJUDA = {
  sistema: 'SAC: você abate a mesma parte da dívida todo mês, então a parcela começa maior e cai com o tempo. Price: a parcela é igual do início ao fim.',
  renda: 'Os bancos aceitam que a 1ª parcela use até 30% da renda bruta da família, descontadas outras parcelas que você já paga.',
  cet: 'Custo Efetivo Total: a taxa por ano que soma juros, seguros e tarifas. É o número certo para comparar bancos, e o banco é obrigado a informar.',
  incc: 'Índice Nacional de Custo da Construção: corrige as parcelas da obra e o saldo até a entrega das chaves.',
  itbi: 'Imposto da Prefeitura sobre a compra do imóvel. No Rio, 3% do valor, pago à vista antes da escritura.',
  sfh: 'Sistema Financeiro da Habitação: imóveis até R$ 2,25 milhões, com uso do FGTS e 50% de desconto em escritura e registro no primeiro imóvel.',
  inter: 'Parcelas maiores pagas de tempos em tempos durante a obra, por exemplo semestrais, anuais ou no 13º.',
  chaves: 'Valor pago na entrega das chaves, antes de começar o financiamento do saldo.',
  amort: 'Pagar a mais abate o saldo devedor. Com menos dívida, você paga menos juros e termina antes, ou fica com parcelas menores.',
  tir: 'Taxa Interna de Retorno: quanto o investimento rende por ano, contando tudo o que entra e sai, inclusive a venda no fim.',
  vpl: 'Valor Presente Líquido: quanto o investimento cria (ou perde) de riqueza, em reais de hoje, comparado com deixar o dinheiro na renda fixa.',
  cap: 'Cap rate: lucro operacional do ano (receita menos custos, antes do financiamento e do imposto) dividido pelo valor do imóvel.',
  yield: 'Receita bruta do ano dividida pelo preço do imóvel, sem descontar nenhum custo.',
  liq: 'Lucro operacional do ano (antes do IR) dividido por tudo o que custou comprar: preço, documentação e mobília.',
  payback: 'Tempo para a renda do aluguel devolver o dinheiro que saiu do seu bolso, sem contar a venda do imóvel.',
  roi: 'Retorno sobre o investimento: lucro total no horizonte escolhido dividido pelo capital que você colocou.',
  oport: 'Quanto o mesmo dinheiro renderia na renda fixa no mesmo prazo. É o que você deixa de ganhar ao comprar o imóvel.',
  equil: 'Receita mínima por mês para o aluguel pagar parcela e custos sem você precisar colocar dinheiro.',
  roe: 'Caixa que sobra no 1º ano (depois de parcelas, custos e impostos) dividido pelo dinheiro que saiu do seu bolso.',
  liquidez: 'Facilidade de vender o imóvel rápido. Aqui é uma referência pela faixa de preço.',
  cenario: 'Base real da unidade Send 801B, administrada pela MV Host. Conservador: média dos 13 meses, com os meses sem reserva. Realista: média dos meses com receita. Otimista: média dos 6 melhores meses.',
  adm: 'Taxa da administradora sobre a receita bruta. A MV Host cobra 18%. Deixe 0 se você mesmo administra.',
  rentAnual: 'Quanto o seu capital cresce, em média, por ano: compara o patrimônio no fim com o dinheiro que você colocou.',
  viab: 'Atrativo: a TIR passa a renda fixa em pelo menos 2 pontos. Moderado: fica perto dela. Pouco atrativo: fica abaixo.',
};

export const aj = k => `<i class="aj" tabindex="0" role="button" data-aj="${k}" aria-label="O que significa?">?</i>`;

export const CSS_EXTRA = `
.aj{display:inline-flex;align-items:center;justify-content:center;width:15px;height:15px;margin-left:5px;border-radius:50%;border:1px solid currentColor;font:700 9.5px/1 var(--sans);font-style:normal;letter-spacing:0;text-transform:none;opacity:.7;cursor:help;vertical-align:1px;user-select:none}
.aj:hover,.aj:focus{opacity:1;outline:none;background:rgba(201,166,107,.2)}
#ajTip{position:fixed;z-index:9998;max-width:280px;padding:10px 12px;border-radius:9px;background:#0e1a2b;color:#eef1f5;font:400 12.5px/1.5 var(--sans);box-shadow:0 14px 34px -10px rgba(0,0,0,.55);border:1px solid rgba(201,166,107,.4);pointer-events:none}
#ajTip[hidden]{display:none}
.sm-frase{border-radius:12px;padding:16px 18px;margin:0 0 16px;background:#0e1a2b;color:#fff}
.sm-frase small{display:block;font:700 10px var(--sans);letter-spacing:.16em;text-transform:uppercase;color:#c9a66b;margin-bottom:6px}
.sm-frase span{display:block;font-size:15.5px;line-height:1.55;color:#fff}
.im-planta .sm-frase{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2)}
.sm-share{display:inline-flex;align-items:center;gap:7px;min-height:40px;padding:9px 14px;border:1px solid var(--n,#0e1a2b);border-radius:99px;background:transparent;color:var(--n,#0e1a2b);font:600 13px var(--sans);cursor:pointer;text-decoration:none}
.sm-share:hover{background:var(--n,#0e1a2b);color:#fff}.sm-share svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.im-planta .sm-share{border-color:rgba(255,255,255,.5);color:#fff}.im-planta .sm-share:hover{background:#fff;color:#0d2550}
.sm-im{display:grid;grid-template-columns:minmax(0,1fr);gap:6px;margin:0 0 16px;padding:12px 14px;border-radius:10px;background:#f7f3ec;border:1px solid var(--l,#e9e3d8)}
.sm-im label{display:block;font-size:10.5px;letter-spacing:.11em;text-transform:uppercase;color:var(--m,#6c6f76);font-weight:600}
.sm-im select{width:100%;padding:10px 11px;border:1px solid #ddd6ca;border-radius:6px;background:#fff;font:400 14px var(--sans);color:#1b2432}
.sm-im p{margin:0;font-size:12.5px;color:var(--m,#6c6f76)}.sm-im p a{color:var(--n,#0e1a2b);font-weight:600}
.im-planta .sm-im{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.18)}.im-planta .sm-im label,.im-planta .sm-im p{color:#c6d6ee}.im-planta .sm-im p a{color:#f0d49a}
.sm-convite{margin:18px 0 0;padding:16px 18px;border-radius:12px;background:#eef8f2;border:1px solid #cfe5d8}
.sm-convite p{margin:0 0 12px;font-size:15px;line-height:1.55;color:#1b2432}.sm-convite p b{color:#0e1a2b}
.sm-convite a{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:11px 18px;border-radius:99px;background:#1f8f55;color:#fff!important;font:600 14.5px var(--sans);text-decoration:none}
.sm-convite a:hover{background:#1a7a49}.sm-convite a svg{width:17px;height:17px;fill:currentColor}
.sm-convite small{display:block;margin-top:9px;font-size:12px;color:#5c665f}
.im-planta .sm-convite{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.2)}.im-planta .sm-convite p{color:#e3ebf7}.im-planta .sm-convite p b{color:#fff}.im-planta .sm-convite small{color:#a9c1e4}
`;

const ICO_LINK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>';
const ICO_ZAP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z"/></svg>';
export const botoesShare = () => `<button type="button" class="sm-share" data-share="copiar">${ICO_LINK}Copiar link</button><button type="button" class="sm-share" data-share="zap">${ICO_ZAP}Enviar no WhatsApp</button>`;

// convite ao fim do resultado: pergunta consultiva + botão que já leva o resumo da simulação
const ICO_ZAP_SOLIDO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.7 15l-1.3 5 5.1-1.3A10 10 0 1 0 12 2z"/></svg>';
export const conviteZap = (id, pergunta) => `<div class="sm-convite"><p><b>${pergunta}</b> Me chama no WhatsApp que eu continuo daqui, com os números desta simulação já na mensagem.</p><a id="${id}" href="https://wa.me/5521983315202" target="_blank" rel="noopener">${ICO_ZAP_SOLIDO}Falar com o Artur no WhatsApp</a><small>Sem compromisso: você decide se quer seguir.</small></div>`;

// lista enxuta dos imóveis ativos da planilha, para o campo "Imóvel da carteira"
export function carteiraDe(ativos, { num, sim, urlDoImovel }) {
  return ativos.map(o => ({ c: String(o.codigo).toUpperCase(), n: o.nome, b: o.bairro || '', v: num(o.valor), a: num(o.area_m2), cd: num(o.condominio), ip: num(o.iptu),
    e: o.entrega || '', r: o.arrecadacao || '', ss: !/^\s*n/i.test(o.short_stay || ''), adm: sim(o.administracao), s: o.situacao || '', u: urlDoImovel(o) }))
    .filter(x => x.v && x.n).sort((x, y) => (x.b || 'zz').localeCompare(y.b || 'zz', 'pt') || x.n.localeCompare(y.n, 'pt'));
}

export const seletorImovel = (id, dica) => `<div class="sm-im"><label for="${id}">Imóvel da carteira <span style="text-transform:none;letter-spacing:0;font-weight:400">(opcional)</span></label><select id="${id}"><option value="">Escolha um imóvel para preencher os dados</option></select><p id="${id}Info" data-dica="${dica}">${dica}</p></div>`;

// código do navegador: explicações, carteira, link de compartilhar
export function jsExtra(carteira) {
  return `
var AJUDA=${JSON.stringify(AJUDA)};
window.aj=function(k){ return '<i class="aj" tabindex="0" role="button" data-aj="'+k+'" aria-label="O que significa?">?</i>'; };
(function(){ var tip=document.createElement('div'); tip.id='ajTip'; tip.hidden=true; tip.setAttribute('role','tooltip'); document.body.appendChild(tip); var atual=null;
  function mostra(el){ var tx=AJUDA[el.dataset.aj]; if(!tx) return; atual=el; tip.textContent=tx; tip.hidden=false; var r=el.getBoundingClientRect(), w=tip.offsetWidth, h=tip.offsetHeight, x=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2)), y=r.top-h-8; if(y<8) y=r.bottom+8; tip.style.left=x+'px'; tip.style.top=y+'px'; }
  function some(){ tip.hidden=true; atual=null; }
  document.addEventListener('mouseover',function(e){ var a=e.target.closest&&e.target.closest('.aj'); if(a) mostra(a); });
  document.addEventListener('mouseout',function(e){ var a=e.target.closest&&e.target.closest('.aj'); if(a&&document.activeElement!==a) some(); });
  document.addEventListener('focusin',function(e){ if(e.target.classList&&e.target.classList.contains('aj')) mostra(e.target); });
  document.addEventListener('focusout',function(e){ if(e.target.classList&&e.target.classList.contains('aj')) some(); });
  document.addEventListener('click',function(e){ var a=e.target.closest&&e.target.closest('.aj'); if(a){ e.preventDefault(); e.stopPropagation(); if(atual===a&&!tip.hidden) some(); else { a.focus(); mostra(a); } } else if(!tip.hidden) some(); },true);
  addEventListener('scroll',function(){ if(!tip.hidden) some(); },{passive:true}); document.addEventListener('keydown',function(e){ if(e.key==='Escape') some(); });
})();
var CARTEIRA=${JSON.stringify(carteira).replace(/</g, '\\u003c')};
function acharImovel(c){ c=String(c||'').toUpperCase(); for(var i=0;i<CARTEIRA.length;i++){ if(CARTEIRA[i].c===c) return CARTEIRA[i]; } return null; }
function mesesAte(t){ t=String(t||'').trim().toLowerCase(); if(!t) return null; if(/pront|entreg|habite/.test(t)) return 0;
  var MES={jan:1,fev:2,mar:3,abr:4,mai:5,jun:6,jul:7,ago:8,set:9,out:10,nov:11,dez:12}, m, mm=null, aa=null;
  if(m=t.match(/^(\\d{1,2})\\s*[\\/\\-.]\\s*(\\d{4})/)){ mm=+m[1]; aa=+m[2]; }
  else if(m=t.match(/^(\\d{4})\\s*[\\/\\-.]\\s*(\\d{1,2})/)){ mm=+m[2]; aa=+m[1]; }
  else if(m=t.match(/([a-zç]{3})[a-zç]*\\.?\\s*(?:de\\s*)?[\\/\\-. ]?\\s*(\\d{2,4})/)){ mm=MES[m[1]]||null; aa=+m[2]; if(aa<100) aa+=2000; }
  else if(m=t.match(/(\\d)\\s*[º°o]?\\s*sem(?:estre)?\\.?\\s*(?:de\\s*)?[\\/\\-. ]?\\s*(\\d{4})/)){ mm=+m[1]===1?6:12; aa=+m[2]; }
  else if(m=t.match(/(\\d{4})/)){ mm=12; aa=+m[1]; }
  if(!mm||!aa) return null; var h=new Date(); return Math.max(0,(aa-h.getFullYear())*12+(mm-(h.getMonth()+1))); }
function arrecPct(v){ var n=parseFloat(String(v==null?'':v).replace('%','').replace(',','.')); if(isNaN(n)||n<=0) return null; return n>1?n:n*100; }
function encherSeletor(id){ var s=document.getElementById(id); if(!s) return; var g={}; CARTEIRA.forEach(function(x){ (g[x.b||'Outros']=g[x.b||'Outros']||[]).push(x); });
  Object.keys(g).forEach(function(b){ var og=document.createElement('optgroup'); og.label=b; g[b].forEach(function(x){ var o=document.createElement('option'); o.value=x.c; o.textContent=x.n+' · '+x.c+' · R$ '+Math.round(x.v).toLocaleString('pt-BR'); og.appendChild(o); }); s.appendChild(og); }); }
function infoImovel(id,x,extra){ var p=document.getElementById(id+'Info'); if(!p) return; p.innerHTML=x?'<a href="'+x.u+'">Ver a página do '+String(x.n).replace(/</g,'')+'</a>'+(extra?' · '+extra:''):p.dataset.dica||p.innerHTML; }
/* link da simulação: guarda os campos na própria URL */
function lerEstado(raiz){ var o={}; raiz.querySelectorAll('input[id],select[id]').forEach(function(el){ if(el.closest('.dl-cx')) return; o[el.id]=el.type==='checkbox'?(el.checked?1:0):el.value; if(el.dataset.fixo) (o._fx=o._fx||[]).push(el.id); if(el.dataset.mx) (o._mx=o._mx||[]).push(el.id); }); return o; }
function aplicarEstado(raiz,o){ if(!o) return; raiz.querySelectorAll('input[id],select[id]').forEach(function(el){ if(!(el.id in o)) return; if(el.type==='checkbox') el.checked=!!+o[el.id]; else el.value=o[el.id];
    if(el.hasAttribute('data-fl')){ if((o._fx||[]).indexOf(el.id)>=0) el.dataset.fixo='1'; else delete el.dataset.fixo; } if((o._mx||[]).indexOf(el.id)>=0) el.dataset.mx='1'; }); }
function codificar(o){ try{ return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\\+/g,'-').replace(/\\//g,'_').replace(/=+$/,''); }catch(e){ return ''; } }
function decodificar(s){ try{ s=s.replace(/-/g,'+').replace(/_/g,'/'); while(s.length%4) s+='='; return JSON.parse(decodeURIComponent(escape(atob(s)))); }catch(e){ return null; } }
function estadoDaUrl(){ var m=location.search.match(/[?&]s=([^&]+)/); return m?decodificar(m[1]):null; }
function imovelDaUrl(){ var m=location.search.match(/[?&]im=([^&]+)/); return m?acharImovel(decodeURIComponent(m[1])):null; }
function atualizarConvite(id,msg){ var a=document.getElementById(id); if(a) a.href='https://wa.me/5521983315202?text='+encodeURIComponent(msg); }
function ligarShare(raiz,extra,titulo){ document.addEventListener('click',function(e){ var b=e.target.closest('[data-share]'); if(!b||!raiz.contains(b)) return; e.preventDefault();
    var o=lerEstado(raiz); if(extra) extra(o); var url=location.origin+location.pathname+'?s='+codificar(o)+(o._aba?'#'+o._aba:'');
    if(b.dataset.share==='zap'){ window.open('https://wa.me/?text='+encodeURIComponent((titulo||'Veja esta simulação')+' no site do Artur Constante: '+url),'_blank','noopener'); return; }
    var ok=function(){ var t=b.innerHTML; b.textContent='✓ Link copiado'; setTimeout(function(){ b.innerHTML=t; },2200); };
    if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(ok,function(){ prompt('Copie o link:',url); }); else prompt('Copie o link:',url); }); }
`;
}
