// Download em PDF de qualquer simulação das páginas geradas (imóvel, financiamento, investidor).
// Segue a regra do site: o PDF é liberado com nome + WhatsApp ("Sem vendedor no seu pé"), guardados no
// aparelho (chave ac_lead, a mesma da página inicial) e registrados na aba "Simulacoes do site" da planilha.
// O endereço do App da Web e o código do registro vêm do próprio index.html.
// Para usar numa página: um botão com data-pdf="#secao1,#secao2" (o que entra no PDF),
// data-pdf-titulo="..." e data-pdf-tipo="..." (como aparece na planilha).

export function codigoDownload(html) {
  const app = (html.match(/var APP_WEB='[^']*';/) || [''])[0];
  const a = html.indexOf('window.acLeadValido=');
  const b = html.indexOf('setTimeout(function(){ window.acEnviarSimulacoes(); },2500);', a);
  if (!app || a < 0 || b < 0) throw new Error('Download das simulações: não achei o registro de simulações (APP_WEB / acRegistrarSimulacao) no index.html.');
  const registro = html.slice(a, b) + 'setTimeout(function(){ window.acEnviarSimulacoes(); },2500);';
  // topo, rodapé, aviso e QR code iguais aos PDFs antigos do site (ficha do imóvel)
  const corta = (ini, fim) => { const i = html.indexOf(ini), j = html.indexOf(fim, i); if (i < 0 || j < 0) throw new Error('Download das simulações: não achei "' + ini + '" no index.html.'); return html.slice(i, j); };
  const qr = (html.match(/var QR_ZAP='data:image\/png;base64,[A-Za-z0-9+\/=]+';/) || [''])[0];
  if (!qr) throw new Error('Download das simulações: não achei o QR code (QR_ZAP) no index.html.');
  const padrao = qr + '\n' + corta('function logoPDF(', 'window.logoPDF=logoPDF;') + '\n' +
    'if(!window.AVISO_SIM){ ' + corta('window.AVISO_SIM=', '\n') + ' }\n' +
    'if(!window.__avisoSimPDF){ ' + corta('window.__avisoSimPDF=', '\nwindow.__ehAdm') + ' }\n';
  const css = `
.dl-bt{display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:9px 16px;border:1px solid #0e1a2b;border-radius:99px;background:#fff;color:#0e1a2b;font:600 13px var(--sans,Inter,sans-serif);cursor:pointer;text-decoration:none;white-space:nowrap;transition:background .2s,color .2s}
.dl-bt:hover{background:#0e1a2b;color:#fff}.dl-bt svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}
.dl-bt.ouro{background:#c9a66b;border-color:#c9a66b;color:#0e1a2b}.dl-bt.ouro:hover{background:#e6c887;border-color:#e6c887}
.dl-bt.cl{background:transparent;border-color:rgba(255,255,255,.45);color:#fff}.dl-bt.cl:hover{background:#fff;color:#0e1a2b}
.dl-bt[disabled]{opacity:.6;cursor:wait}
.dl-fundo{position:fixed;inset:0;z-index:9999;background:rgba(8,12,20,.62);display:flex;align-items:center;justify-content:center;padding:18px}
.dl-cx{width:min(460px,100%);max-height:calc(100vh - 36px);overflow:auto;background:#fff;color:#14181f;border-radius:18px;padding:24px;box-shadow:0 30px 80px -20px rgba(0,0,0,.5);font-family:var(--sans,Inter,sans-serif)}
.dl-cx b.t{display:block;font-family:var(--serif,Georgia,serif);font-size:25px;font-weight:600;color:#0e1a2b;margin-bottom:6px}
.dl-cx p{font-size:13.5px;line-height:1.55;color:#4a4e57;margin:0 0 14px}
.dl-cx label.c{display:block;font-size:12px;font-weight:600;margin:10px 0 5px;color:#3d414a}
.dl-cx input[type=text],.dl-cx input[type=tel]{width:100%;height:44px;border:1px solid #d9d2c5;border-radius:10px;padding:0 13px;font:500 15px var(--sans,Inter,sans-serif);color:#0e1a2b;outline:0;box-sizing:border-box}
.dl-cx input:focus{border-color:#c9a66b;box-shadow:0 0 0 3px rgba(201,166,107,.2)}
.dl-ok{display:flex;gap:9px;align-items:flex-start;font-size:12px;line-height:1.5;color:#14181f;margin:14px 0 0;cursor:pointer}.dl-ok input{flex:none;width:16px;height:16px;margin-top:2px;accent-color:#0e1a2b}
.dl-err{color:#c2412d;font-size:12.5px;font-weight:600;margin:10px 0 0;min-height:1em}
.dl-bts{display:flex;justify-content:flex-end;align-items:center;gap:12px;margin-top:10px}
.dl-x{background:none;border:0;font:600 13px var(--sans,Inter,sans-serif);color:#14181f;cursor:pointer;padding:10px}
.dl-go{padding:13px 22px;border:0;border-radius:99px;background:#0e1a2b;color:#fff;font:600 14px var(--sans,Inter,sans-serif);cursor:pointer}
.dl-n{font-size:11px!important;margin:12px 0 0!important}
.dl-msg{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9999;background:#0e1a2b;color:#fff;border-radius:12px;padding:13px 18px;font:500 13.5px var(--sans,Inter,sans-serif);box-shadow:0 14px 34px -10px rgba(0,0,0,.5);max-width:calc(100% - 32px)}.dl-msg a{color:#e6c887}
@media print{.dl-bt{display:none}}
`;
  const js = `
(function(){
'use strict';
${app}
${registro}
${padrao}
var JSPDF_URL='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js', WHATS='(21) 98331-5202';
function jsPDFpronto(){ return new Promise(function(ok,erro){ if(window.jspdf&&window.jspdf.jsPDF) return ok(window.jspdf.jsPDF); var s=document.createElement('script'); s.src=JSPDF_URL; s.onload=function(){ window.jspdf?ok(window.jspdf.jsPDF):erro(); }; s.onerror=erro; document.head.appendChild(s); }); }
function lead(){ try{ return JSON.parse(localStorage.getItem('ac_lead')||'null'); }catch(e){ return null; } }
function t(s){ return String(s==null?'':s).replace(/\\u2212/g,'-').replace(/\\u2248/g,'aprox.').replace(/[\\u2013\\u2014]/g,'-').replace(/[\\u2018\\u2019]/g,"'").replace(/[\\u201c\\u201d]/g,'"').replace(/\\u2192/g,'->').replace(/\\u203a/g,'>').replace(/m\\u00b2/g,'m2').replace(/\\u00a0/g,' ').replace(/\\s+/g,' ').trim(); }
function it(el){ var s=el.innerText; return s&&s.trim()?s:el.textContent; }
function tc(el){ return [].map.call(el.childNodes,function(n){ return n.nodeType===1?(n.classList&&n.classList.contains('aj')?'':tc(n)):n.textContent; }).join(' '); }
function oculto(el,raiz){ for(var a=el;a&&a!==raiz;a=a.parentElement){ if(a.hidden||(a.style&&a.style.display==='none')) return true; } return false; }
function rotulo(el,sec){ if(el.id){ var l=document.querySelector('label[for="'+el.id+'"]'); if(l) return tc(l); } var lb=el.closest('label'); if(lb) return tc(lb); var g=el.getAttribute('aria-label'); if(g) return g; var w=el.parentElement&&el.parentElement.querySelector('.fn-lb,.iv-lb'); return w?w.textContent:''; }
/* lê os dados digitados e os resultados de uma seção, na ordem da tela */
function extrair(sec){
  var o={titulo:'',dados:[],res:[]}, h=sec.querySelector('h2,h3'); o.titulo=h?t(h.innerText):'';
  [].forEach.call(sec.querySelectorAll('input,select,.fn-tg,.iv-tg,.iv-modo'),function(el){
    if(oculto(el,sec)||el.closest('.fn-tg,.iv-tg,.iv-modo')&&!el.matches('.fn-tg,.iv-tg,.iv-modo')||el.closest('.dl-cx')) return;
    if(el.type==='button'||el.type==='hidden'||el.closest('.im-pede-box')) return;
    var r=t(rotulo(el,sec)), v;
    if(el.matches('.fn-tg,.iv-tg,.iv-modo')){ var b=el.querySelector('.on'); v=b?b.textContent:''; }
    else if(el.tagName==='SELECT') v=el.options[el.selectedIndex]?el.options[el.selectedIndex].text:'';
    else if(el.type==='checkbox'){ v=el.checked?'Sim':'Não'; if(el.disabled) return; }
    else v=el.value;
    if(el.closest('.fn-prop')&&el.matches('input[id^=cpN]')) return;
    if(r) o.dados.push([r,t(v)||'—']);
  });
  var SEL='h3,tr,dl,.sm-frase,.fn-lin>div,.fn-kpis>div,.fn-leg li,.fn-big,.iv-ver,.iv-fin>div,.iv-it>div,.im-rendamin>div,.im-ss-kpis>div,ol.fluxo>li';
  [].forEach.call(sec.querySelectorAll(SEL),function(el){
    if(oculto(el,sec)||el.closest('.dl-cx')) return;
    if(el.tagName==='H3'){ if(el!==h) o.res.push({sub:t(el.textContent),novaPag:!!el.closest('.im-ss')}); return; }
    if(el.tagName==='TR'){ var cs=[].map.call(el.children,function(c){ return t(tc(c)); }); if(cs.join('')) o.res.push({tab:cs,cab:!!el.querySelector('th'),forte:/forte|total/.test(el.className)}); return; }
    if(el.tagName==='DL'){ var pr=el.closest('.fn-prop'); if(pr){ var nm=pr.querySelector('input[id^=cpN]'); o.res.push({sub:t(nm&&nm.value||'Proposta')+(pr.classList.contains('melhor')?' (menor custo)':'')}); }
      [].forEach.call(el.querySelectorAll('dt'),function(dt){ var dd=dt.nextElementSibling; o.res.push({r:t(dt.textContent),v:t(dd&&it(dd))}); }); return; }
    var kids=[].slice.call(el.children), b=el.querySelector(':scope>b')||el.querySelector('b'), ib=kids.indexOf(b);
    var le=kids.filter(function(k){ return k!==b&&(k.tagName==='SMALL'||(k.tagName==='SPAN'&&(ib<0||kids.indexOf(k)<ib))); })[0];
    var ne=kids.filter(function(k){ return k!==b&&k!==le&&(k.tagName==='SPAN'||k.tagName==='P')&&kids.indexOf(k)>ib; })[0];
    var v=b?t(it(b)):'', r=le?t(tc(le)):t(it(el).replace(v,'').replace(ne?it(ne):'',''));
    if(el.matches('.fn-big,.iv-ver,.sm-frase')) o.res.push({dest:r,v:v,n:ne?t(it(ne)):''});
    else if(r||v) o.res.push({r:r,v:v,n:ne?t(it(ne)):'',forte:el.classList.contains('d')||el.classList.contains('t')});
  });
  return o;
}
function arq(s){ return String(s||'').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,''); }
function pdf(J,titulo,secoes,L,tipo){
  var doc=new J({unit:'mm',format:'a4'}), W=210, H=297, M=16, CW=W-2*M, y=0, hoje=new Date().toLocaleDateString('pt-BR');
  var NAVY=[14,26,43], GOLD=[176,141,87], GOLDL=[201,166,107], INK=[27,36,50], MUT=[108,111,118], LINE=[230,223,211], CREAM=[250,247,242], SOFT=[246,248,251];
  function cor(c){ doc.setTextColor(c[0],c[1],c[2]); } function fill(c){ doc.setFillColor(c[0],c[1],c[2]); } function draw(c){ doc.setDrawColor(c[0],c[1],c[2]); }
  function F(st,z){ doc.setFont('helvetica',st||'normal'); doc.setFontSize(z); }
  var ZAP='https://wa.me/5521983315202?text='+encodeURIComponent('Olá, Artur! Baixei a simulação "'+t(titulo)+'" no seu site e gostaria de conversar.');
  function topo(){ fill(NAVY); doc.rect(0,0,W,20,'F'); logoPDF(doc,M);
    var ct='+55 (21) 98331-5202  ·  arturconstante@gmail.com'; doc.setFont('helvetica','normal'); doc.setFontSize(8); cor([220,224,230]); doc.text(ct,W-M,10.5,{align:'right'});
    doc.link(W-M-doc.getTextWidth(ct),7.5,doc.getTextWidth('+55 (21) 98331-5202'),4.2,{url:ZAP});
    doc.setFontSize(7); cor([170,178,190]); doc.text('Simulação · gerada em '+hoje,W-M,15,{align:'right'}); y=28; }
  function espaco(h){ if(y+h>H-18){ doc.addPage(); topo(); } }
  function titulo2(tx){ espaco(18); y+=4; doc.setFont('times','bold'); doc.setFontSize(15); cor(NAVY); doc.text(doc.splitTextToSize(t(tx),CW)[0],M,y); y+=2.2; draw(GOLD); doc.setLineWidth(.6); doc.line(M,y,M+18,y); y+=6; }
  function rotulo(tx){ espaco(28); F('bold',7.5); cor(GOLD); doc.text(tx,M,y,{charSpace:.4}); y+=5; }
  function item(rot,exp,val,dest){ F('normal',7.8); var ex=exp?doc.splitTextToSize(t(exp),CW-70):[], h=Math.max(8,6.2+ex.length*3.4); espaco(h);
    if(dest){ fill(SOFT); doc.rect(M,y-4.6,CW,h,'F'); }
    F('bold',9.3); cor(INK); doc.text(doc.splitTextToSize(t(rot),CW-62)[0]||'',M+3,y); F('normal',7.8); cor(MUT); ex.forEach(function(l,k){ doc.text(l,M+3,y+3.8+k*3.4); });
    F('bold',dest?11.5:9.8); cor(NAVY); doc.text(t(val),M+CW-3,y+(ex.length?1.5:0),{align:'right'}); draw(LINE); doc.setLineWidth(.2); doc.line(M,y-4.6+h,M+CW,y-4.6+h); y+=h; }
  topo();
  var tNm=t('Simulação preparada para '+L.nome); F('bold',8.2); var wNm=doc.getTextWidth(tNm)+10; fill([245,236,217]); doc.roundedRect(M,y-4.2,wNm,6.6,3.3,3.3,'F'); cor([110,82,30]); doc.text(tNm,M+5,y+.3); y+=8.5;
  y+=4;
  doc.setFont('times','bold'); doc.setFontSize(23); cor(NAVY); var nl=doc.splitTextToSize(t(titulo),CW); doc.text(nl,M,y); y+=(nl.length-1)*8.5+6;
  secoes.forEach(function(s){
    titulo2(s.titulo||'Simulação');
    if(s.dados.length){ rotulo('DADOS INFORMADOS'); var col=(CW-8)/2;
      for(var i=0;i<s.dados.length;i+=2){ espaco(6.5); fill(CREAM); doc.rect(M,y-4.2,CW,6.2,'F');
        [0,1].forEach(function(k){ var p=s.dados[i+k]; if(!p) return; var x=M+3+k*(col+8); F('normal',8.4); cor(MUT); doc.text(doc.splitTextToSize(p[0],col*.64)[0],x,y); F('bold',8.6); cor(NAVY); doc.text(doc.splitTextToSize(p[1],col*.36)[0],x+col-3,y,{align:'right'}); });
        y+=6.6; }
      y+=4; }
    if(s.res.length) rotulo('RESULTADO');
    var primeiro=true;
    s.res.forEach(function(r){
      if(r.sub){ if(r.novaPag){ doc.addPage(); topo(); } else { y+=primeiro?0:6; espaco(36); } y+=2; doc.setFont('times','bold'); doc.setFontSize(12.5); cor(NAVY); doc.text(r.sub,M,y); y+=6.5; primeiro=false; return; }
      primeiro=false;
      if(r.dest!=null){ F('normal',9.5); var fl=r.n?doc.splitTextToSize(r.n,CW-14):[], fh=fl.length*4.6+17; espaco(fh+4); fill(NAVY); doc.roundedRect(M,y,CW,fh,2.5,2.5,'F');
        F('bold',7); cor(GOLDL); doc.text(t(r.dest).toUpperCase(),M+7,y+6.5); doc.setFont('times','bold'); doc.setFontSize(16); cor([255,255,255]); doc.text(r.v,M+7,y+13.5);
        F('normal',9.5); cor([220,224,230]); if(fl.length) doc.text(fl,M+7,y+19,{lineHeightFactor:1.3}); y+=fh+5; return; }
      if(r.tab){ var n=r.tab.length;
        if(n<=2){ item(r.tab[0],'',r.tab[1]||'',r.forte); return; }
        var c1=CW*.34, cw=(CW-c1)/(n-1); espaco(8); if(r.cab||r.forte){ fill(r.cab?CREAM:SOFT); doc.rect(M,y-4.6,CW,7,'F'); }
        r.tab.forEach(function(c,k){ F(r.cab||r.forte?'bold':'normal',r.cab?7.4:9); cor(r.cab?MUT:NAVY); var tx=doc.splitTextToSize(r.cab?c.toUpperCase():c,(k?cw:c1)-3)[0]||''; if(k===0) doc.text(tx,M+3,y); else doc.text(tx,M+c1+cw*k-3,y,{align:'right'}); });
        draw(LINE); doc.setLineWidth(.2); doc.line(M,y+2.4,M+CW,y+2.4); y+=7; return; }
      item(r.r,r.n,r.v,r.forte);
    });
    y+=4;
  });
  y=window.__avisoSimPDF(doc,M,CW,y+2,function(h,yy){ y=yy; espaco(h); return y; });
  var BH=30; if(y+BH+2>H-13){ doc.addPage(); topo(); } y+=2;
  fill(NAVY); doc.rect(M,y,CW,BH,'F');
  doc.setFont('times','bold'); doc.setFontSize(14.5); cor([255,255,255]); doc.text('Vamos conversar sobre esta simulação?',M+7,y+9);
  doc.setFont('helvetica','normal'); doc.setFontSize(9); cor(GOLDL); doc.text('WhatsApp +55 (21) 98331-5202   ·   arturconstante@gmail.com',M+7,y+15); doc.link(M+7,y+11.8,doc.getTextWidth('WhatsApp +55 (21) 98331-5202'),4.4,{url:ZAP});
  fill(GOLDL); doc.roundedRect(M+7,y+19.5,40,7,3.5,3.5,'F'); doc.setFont('helvetica','bold'); doc.setFontSize(9); cor(NAVY); doc.text('Clique aqui',M+27,y+24,{align:'center'}); doc.link(M+7,y+19.5,40,7,{url:ZAP});
  doc.setFont('helvetica','normal'); doc.setFontSize(7.5); cor([170,178,190]); doc.text('para falar no WhatsApp',M+50,y+24);
  var q=24, qx=M+CW-q-3, qy=y+3; fill([255,255,255]); doc.roundedRect(qx-1.5,qy-1.5,q+3,q+3,2.5,2.5,'F'); doc.addImage(QR_ZAP,'PNG',qx,qy,q,q,undefined,'FAST'); doc.link(qx,qy,q,q,{url:ZAP});
  var np=doc.getNumberOfPages();
  for(var k=1;k<=np;k++){ doc.setPage(k); doc.setFont('helvetica','normal'); doc.setFontSize(6.8); cor([150,152,158]);
    doc.text(doc.splitTextToSize('Artur Constante · CRECI/RJ 58.783 · Valores, prazos e condições sujeitos a alteração sem aviso prévio. Simulações são estimativas e não constituem proposta.',CW-20),M,H-9); doc.text(k+' / '+np,W-M,H-9,{align:'right'}); }
  return doc;
}
function aviso(html){ var m=document.querySelector('.dl-msg'); if(m) m.remove(); m=document.createElement('div'); m.className='dl-msg'; m.setAttribute('role','status'); m.innerHTML=html; document.body.appendChild(m); setTimeout(function(){ m.remove(); },9000); }
function gerar(bt,L){
  var secs=[].map.call(document.querySelectorAll(bt.dataset.pdf),extrair).filter(function(s){ return s.dados.length||s.res.length; }), tit=bt.dataset.pdfTitulo||document.title, tipo=bt.dataset.pdfTipo||'Simulação';
  var res=[]; secs.forEach(function(s){ s.res.forEach(function(r){ if(r.v&&res.length<4) res.push((r.r||r.dest)+': '+r.v); }); });
  var cod=(location.pathname.match(/-(ac\\d+)\\/?$/i)||[])[1];
  if(window.acRegistrarSimulacao) window.acRegistrarSimulacao({nome:L.nome,whatsapp:L.tel,tipo:tipo,imovel:tit,codigo:cod?cod.toUpperCase():'',resumo:res.join(' · ')});
  if(window.acTrack) window.acTrack('pdf_simulacao',{tipo:tipo});
  var orig=bt.innerHTML; bt.disabled=true;
  jsPDFpronto().then(function(J){
    var nome='Simulacao-'+arq(tit).slice(0,40)+'-'+arq(String(L.nome).split(' ')[0])+'-Artur-Constante.pdf', d=pdf(J,tit,secs,L,tipo), url=null;
    try{ url=URL.createObjectURL(d.output('blob')); }catch(e){}
    try{ d.save(nome); }catch(e){ if(url) window.open(url,'_blank'); }
    aviso('✓ Download iniciado.'+(url?' Se não aparecer, <a href="'+url+'" download="'+nome+'" target="_blank">toque aqui para abrir o PDF</a>.':''));
  }).catch(function(){ aviso('Não foi possível gerar o PDF agora. Verifique a internet e tente de novo.'); }).then(function(){ bt.disabled=false; bt.innerHTML=orig; });
}
function pedir(bt){
  var L=lead()||{}, f=document.createElement('div'); f.className='dl-fundo';
  var esc=function(s){ return String(s||'').replace(/"/g,'&quot;'); };
  f.innerHTML='<div class="dl-cx" role="dialog" aria-modal="true" aria-labelledby="dlT"><b class="t" id="dlT">Sem vendedor no seu pé</b><p>Deixe nome e WhatsApp só para liberar o download. É registro de controle: você pesquisa livre, baixa sua simulação e só falo com você se fizer sentido para o seu perfil.</p>'+
    '<label class="c" for="dlN">Nome</label><input id="dlN" type="text" autocomplete="name" maxlength="60" placeholder="Seu nome completo" value="'+esc(L.nome)+'">'+
    '<label class="c" for="dlW">WhatsApp</label><input id="dlW" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="(21) 90000-0000" value="'+esc(L.tel)+'">'+
    '<label class="dl-ok"><input type="checkbox" id="dlOk"'+(L.ok?' checked':'')+'><span>Autorizo Artur Constante (CRECI/RJ 58.783) a registrar meu nome, WhatsApp e esta simulação para controle e, se fizer sentido para o meu perfil, entrar em contato sobre imóveis compatíveis. Posso revogar quando quiser.</span></label>'+
    '<p class="dl-err" id="dlE"></p><div class="dl-bts"><button type="button" class="dl-x">Cancelar</button><button type="button" class="dl-go">Liberar meu PDF</button></div><p class="dl-n">Ao liberar, o PDF baixa na hora. Nada de vendedor em cima: o contato é só registro de controle.</p></div>';
  document.body.appendChild(f);
  var w=f.querySelector('#dlW'), fechar=function(){ f.remove(); document.removeEventListener('keydown',tecla); bt.focus(); }, tecla=function(e){ if(e.key==='Escape') fechar(); };
  document.addEventListener('keydown',tecla); f.addEventListener('click',function(e){ if(e.target===f) fechar(); });
  w.oninput=function(){ var d=w.value.replace(/\\D/g,'').slice(0,11); w.value=d.length>6?'('+d.slice(0,2)+') '+d.slice(2,d.length-4)+'-'+d.slice(-4):d.length>2?'('+d.slice(0,2)+') '+d.slice(2):d; };
  f.querySelector('.dl-x').onclick=fechar;
  f.querySelector('.dl-go').onclick=function(){
    var nome=f.querySelector('#dlN').value.trim(), tel=w.value, dg=tel.replace(/\\D/g,''), ok=f.querySelector('#dlOk').checked, er=f.querySelector('#dlE');
    if(nome.length<2){ er.textContent='Informe seu nome.'; return; }
    if(!((dg.length===10||dg.length===11)&&+dg.slice(0,2)>=11)){ er.textContent='Informe um WhatsApp válido com DDD.'; return; }
    if(!ok){ er.textContent='Marque a autorização para liberar o PDF.'; return; }
    var nl={nome:nome,tel:tel,email:L.email||'',ok:true}; try{ localStorage.setItem('ac_lead',JSON.stringify(nl)); sessionStorage.setItem('ac_lead_ok','1'); }catch(e){}
    if(window.acTrack) window.acTrack('lead',{origem:'pdf_simulacao'});
    fechar(); gerar(bt,nl);
  };
  setTimeout(function(){ (f.querySelector('#dlN').value?w:f.querySelector('#dlN')).focus(); },30);
}
document.addEventListener('click',function(e){ var bt=e.target.closest('[data-pdf]'); if(!bt) return; e.preventDefault(); var L=lead(); if(window.acLeadValido&&window.acLeadValido(L)) gerar(bt,L); else pedir(bt); });
window.acBaixarPDF=function(bt){ bt.click(); };
})();
`;
  return { js, css };
}

export const ICO_DL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>';
