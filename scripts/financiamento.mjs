// Central de Financiamento Imobiliário (arturconstante.com/financiamento).
// As tabelas de cartório, o ITBI e o teto do SFH vêm do próprio index.html (mesma conta do site).
// Regras: juros padrão 12,3% a.a. (mínimo 9%), prazo até 35 anos, parcela até 30% da renda, entrada mínima 20%.

const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const IC = {
  sac: '<path d="M4 20V5M4 20h16M7 8h3v12M12 11h3v9M17 14h3v6"/>',
  price: '<path d="M4 20V5M4 20h16M6 13h14"/><circle cx="9" cy="13" r="1.4"/><circle cx="15" cy="13" r="1.4"/>',
  entrada: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>',
  itbi: '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 12h6M9 16h4"/>',
  amort: '<path d="M4 12a8 8 0 1 0 2.3-5.7M4 4v4h4"/><path d="M12 8v4l3 2"/>',
  comp: '<path d="M4 6h7v14H4zM13 10h7v10h-7z"/>',
  renda: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
  planta: '<path d="M6 21V4M3 7h17M6 4l10 3M6 4L3 7M17 7v5M15 12h4v3h-4zM3 21h8"/>',
  zap: '<path d="M12 2a10 10 0 00-8.7 15l-1.3 5 5.1-1.3A10 10 0 1012 2z" fill="currentColor" stroke="none"/>',
};
const ico = k => svg(IC[k]);

const FERRAMENTAS = [
  ['simulador', 'sac', 'Simulador SAC', 'sac'],
  ['simulador', 'price', 'Simulador Price', 'price'],
  ['entrada', 'entrada', 'Cálculo de entrada'],
  ['itbi', 'itbi', 'ITBI e registro'],
  ['amortizacao', 'amort', 'Amortização'],
  ['comparador', 'comp', 'Comparador'],
  ['renda', 'renda', 'Renda necessária'],
  ['planta', 'planta', 'Compra na planta'],
];

const CSS = `
.fn{background:#f9f6f0;color:#0e1a2b;padding:122px 0 70px}
.fn .w{width:min(1240px,100% - 11vw);margin:0 auto}
.fn-mig{font-size:12.5px;color:#7d7f86;margin-bottom:14px}.fn-mig a{color:#7a5a1f;text-decoration:none}.fn-mig a:hover{text-decoration:underline}
.fn h1{font-family:var(--serif);font-weight:600;font-size:clamp(34px,4vw,52px);line-height:1.05;letter-spacing:-.01em;color:#0e1a2b;margin:0 0 12px}
.fn-lead{font-size:16px;line-height:1.65;color:#4a4e57;max-width:720px;margin:0 0 26px}
.fn-chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 34px}
.fn-chips a{display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:8px 14px;border:1px solid #e2dacb;border-radius:99px;background:#fff;color:#0e1a2b;font-size:13px;font-weight:500;text-decoration:none;transition:.2s}
.fn-chips a:hover{border-color:#c9a66b;background:#fdf9f1}.fn-chips svg{width:16px;height:16px}
.fn svg{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.fn-card{background:#fff;border:1px solid #ebe4d8;border-radius:20px;box-shadow:0 20px 50px -34px rgba(14,26,43,.35);padding:34px;margin-bottom:26px;scroll-margin-top:100px}
.fn-hd{display:flex;align-items:flex-start;gap:14px;margin-bottom:24px}
.fn-hd>i{flex:none;width:44px;height:44px;border-radius:12px;background:#f5efe3;color:#7a5a1f;display:flex;align-items:center;justify-content:center}.fn-hd>i svg{width:22px;height:22px}
.fn-hd small{display:block;font-size:10.5px;letter-spacing:.22em;text-transform:uppercase;font-weight:700;color:#9a7a3f;margin-bottom:4px}
.fn-hd h2{font-family:var(--serif);font-weight:600;font-size:clamp(26px,2.4vw,32px);line-height:1.1;margin:0}
.fn-hd p{margin:6px 0 0;font-size:14.5px;line-height:1.6;color:#5a5e66;max-width:720px}
.fn-g{display:grid;grid-template-columns:minmax(0,340px) minmax(0,1fr);gap:40px;align-items:start}
.fn-in{display:grid;gap:14px}
.fn-in label,.fn-lb{display:block;font-size:12.5px;font-weight:600;color:#3d414a;margin-bottom:6px}
.fn-in input,.fn-in select{width:100%;height:46px;border:1px solid #d9d2c5;border-radius:10px;background:#fff;padding:0 14px;font:500 15px var(--sans);color:#0e1a2b;outline:0;transition:border-color .2s,box-shadow .2s}
.fn-in input:focus,.fn-in select:focus{border-color:#c9a66b;box-shadow:0 0 0 3px rgba(201,166,107,.2)}
.fn-2{display:grid;grid-template-columns:minmax(0,1fr) 92px;gap:8px}
.fn-3{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.fn-tg{display:grid;grid-template-columns:1fr 1fr;background:#f3eee5;border-radius:10px;padding:4px;gap:4px}
.fn-tg button{height:40px;border:0;border-radius:8px;background:transparent;font:600 13.5px var(--sans);color:#5a5e66;cursor:pointer}
.fn-tg button.on{background:#0e1a2b;color:#fff;box-shadow:0 4px 12px -6px rgba(14,26,43,.6)}
.fn-ck{display:flex!important;gap:10px;align-items:flex-start;font-weight:500!important;line-height:1.4;cursor:pointer}.fn-ck input{width:18px!important;height:18px!important;flex:none;margin:1px 0 0;accent-color:#0e1a2b}
.fn-av{display:block;margin-top:6px;font-size:12px;font-weight:600;color:#8a5a16}.fn-av:empty{display:none}
.fn-dica{font-size:12.5px;line-height:1.5;color:#7d7f86;margin:0}
.fn-res{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.8fr);gap:30px;align-items:center}
.fn-rosca{position:relative;width:min(260px,100%);margin:0 auto}.fn-rosca svg{display:block;width:100%;height:auto;transform:rotate(-90deg)}
.fn-rosca circle{fill:none;stroke-width:15;transition:stroke-dasharray .5s,stroke-dashoffset .5s}
.fn-rosca div{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.fn-rosca b{font-size:clamp(24px,2.4vw,32px);font-weight:600;letter-spacing:-.02em;white-space:nowrap}.fn-rosca span{font-size:12px;color:#7d7f86;margin-top:2px}
.fn-leg{list-style:none;margin:18px 0 0;padding:0;display:grid;gap:8px}
.fn-leg li{display:flex;align-items:center;gap:10px;font-size:13.5px;color:#4a4e57}.fn-leg li i{width:10px;height:10px;border-radius:50%;flex:none}.fn-leg li b{margin-left:auto;font-weight:600;color:#0e1a2b;font-variant-numeric:tabular-nums;white-space:nowrap}
.fn-bars{display:flex;gap:22px;align-items:flex-end;justify-content:center;height:230px;padding-bottom:4px}
.fn-bar{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;width:96px}
.fn-bar small{font-size:11px;color:#7d7f86;text-align:center}.fn-bar b{font-size:14.5px;font-weight:600;margin:2px 0 8px;white-space:nowrap}
.fn-bar>div{width:100%;display:flex;flex-direction:column;border-radius:8px 8px 0 0;overflow:hidden;transition:height .5s}.fn-bar>div span{display:block;transition:height .5s}
.fn-kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1px;background:#ebe4d8;border:1px solid #ebe4d8;border-radius:14px;overflow:hidden;margin-top:26px}
.fn-kpis div{background:#fbf8f2;padding:14px 16px}.fn-kpis small{display:block;font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;font-weight:600;color:#7d7f86;margin-bottom:5px}
.fn-kpis b{font-size:19px;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}.fn-kpis div.d{background:#0e1a2b}.fn-kpis div.d small{color:#c9a66b}.fn-kpis div.d b{color:#fff}
.fn-lin{display:grid;gap:0;border-top:1px solid #ebe4d8}
.fn-lin div{display:flex;justify-content:space-between;gap:16px;padding:12px 2px;border-bottom:1px solid #f0ebe1;font-size:14.5px;color:#4a4e57}.fn-lin div b{color:#0e1a2b;font-weight:600;font-variant-numeric:tabular-nums;text-align:right}
.fn-lin div.t{font-size:16px;color:#0e1a2b;font-weight:600;border-bottom:0}.fn-lin div.t b{font-size:19px}
.fn-big{border-radius:16px;background:#0e1a2b;color:#fff;padding:20px 22px;margin-bottom:16px}.fn-big small{display:block;font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;font-weight:600;color:#c9a66b;margin-bottom:6px}.fn-big b{font-size:clamp(26px,2.6vw,34px);font-weight:600;letter-spacing:-.01em}.fn-big span{display:block;font-size:13px;color:#b9c1cc;margin-top:4px;line-height:1.5}
.fn-big.ok{background:#0e5a63}.fn-big.al{background:#7a4a12}
.fn-graf svg{display:block;width:100%;height:auto;overflow:visible}.fn-graf text{font:11px var(--sans);fill:#7d7f86;stroke:none}
.fn-graf .lg{display:flex;gap:18px;flex-wrap:wrap;font-size:13px;color:#4a4e57;margin-bottom:10px}.fn-graf .lg i{display:inline-block;width:18px;height:3px;border-radius:2px;vertical-align:middle;margin-right:7px}
.fn-tab{width:100%;border-collapse:collapse;font-size:14px;margin-top:18px}.fn-tab th,.fn-tab td{padding:11px 10px;text-align:right;border-bottom:1px solid #f0ebe1;font-variant-numeric:tabular-nums;white-space:nowrap}.fn-tab th:first-child,.fn-tab td:first-child{text-align:left;white-space:normal}.fn-tab thead th{font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#7d7f86;font-weight:600}.fn-tab td b{font-weight:600}.fn-tab .melhor{color:#0e5a63}
.fn-props{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.fn-prop{border:1px solid #ebe4d8;border-radius:14px;padding:16px;display:grid;gap:10px;background:#fcfaf6;position:relative}.fn-prop.melhor{border-color:#0e5a63;box-shadow:0 0 0 2px rgba(14,90,99,.15)}
.fn-prop .sl{position:absolute;top:-11px;right:14px;background:#0e5a63;color:#fff;font-size:10.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;border-radius:99px;padding:4px 10px}
.fn-prop dl{display:grid;grid-template-columns:auto 1fr;gap:6px 12px;margin:6px 0 0;padding-top:10px;border-top:1px solid #ebe4d8;font-size:13px}.fn-prop dt{color:#7d7f86}.fn-prop dd{margin:0;text-align:right;font-weight:600;font-variant-numeric:tabular-nums}
.fn-linha{display:flex;height:16px;border-radius:99px;overflow:hidden;margin:16px 0 8px}.fn-linha span{display:block;height:100%;transition:width .5s}
.fn-linha-lg{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:12.5px;color:#5a5e66}.fn-linha-lg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px;vertical-align:-1px}
.fn-aviso{border-left:3px solid #c9a66b;background:#fff;border-radius:0 14px 14px 0;padding:18px 22px;margin:8px 0 30px;font-size:13.5px;line-height:1.65;color:#5a5e66}.fn-aviso b{color:#0e1a2b}
.fn-cta{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:20px;background:linear-gradient(120deg,#0e1a2b,#1b2d45);color:#fff;border-radius:20px;padding:30px 34px}
.fn-cta h2{font-family:var(--serif);font-weight:600;font-size:clamp(24px,2.4vw,30px);margin:0 0 4px}.fn-cta p{margin:0;color:#c3c9d2;font-size:14.5px}
.fn-cta div:last-child{display:flex;gap:10px;flex-wrap:wrap}
.fn-bt{display:inline-flex;align-items:center;gap:10px;min-height:46px;padding:12px 20px;border-radius:8px;font-size:14px;font-weight:600;text-decoration:none;background:#c9a66b;color:#0e1a2b;transition:.2s}.fn-bt:hover{background:#e6c887}.fn-bt.b{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.35)}.fn-bt.b:hover{background:rgba(255,255,255,.08)}.fn-bt svg{width:16px;height:16px}
@media(max-width:1060px){.fn-res{grid-template-columns:1fr}.fn-props{grid-template-columns:1fr}}
@media(max-width:900px){.fn{padding:104px 0 54px}.fn-g{grid-template-columns:1fr;gap:28px}.fn-card{padding:24px 20px;border-radius:16px}}
@media(max-width:560px){.fn-kpis{grid-template-columns:1fr}.fn-tab{font-size:12.5px}.fn-tab th,.fn-tab td{padding:9px 5px}.fn-bars{height:200px}.fn-chips a{font-size:12.5px;padding:7px 12px}.fn-cta{padding:24px 20px}}
`;

import { ICO_DL } from './download.mjs';

export function paginaFinanciamento({ casca, esc, zap, tabelas, DOWN = { js: '', css: '' } }) {
  if (!/var FAIXAS/.test(tabelas) || !/var REGISTRO/.test(tabelas)) throw new Error('Central de financiamento: não achei as tabelas de cartório no index.html.');
  const falar = esc(zap('Olá, Artur! Usei a Central de Financiamento do seu site e quero uma simulação personalizada.'));
  const dinheiro = (id, rot, v, extra = '') => `<div><label for="${id}">${rot}</label><input id="${id}" type="text" inputmode="numeric" autocomplete="off" data-m value="${v ? 'R$ ' + v.toLocaleString('pt-BR') : ''}"${extra}></div>`;
  const prazo = (id, k = '') => `<div><label for="${id}">Prazo</label><select id="${id}"${k}>${[10, 15, 20, 25, 30, 35].map(a => `<option value="${a * 12}"${a === 35 ? ' selected' : ''}>${a} anos</option>`).join('')}</select></div>`;
  const juros = (id, k = '') => `<div><label for="${id}">Juros ao ano (%)</label><input id="${id}" type="text" inputmode="decimal" value="12,3"${k}><small class="fn-av"></small></div>`;
  const sist = id => `<div><span class="fn-lb">Sistema</span><div class="fn-tg" id="${id}" role="group" aria-label="Sistema de amortização"><button type="button" data-v="sac" class="on" aria-pressed="true">SAC</button><button type="button" data-v="price" aria-pressed="false">Price</button></div></div>`;
  const cab = (n, k, t, p, alvo) => `<div class="fn-hd"><i>${ico(k)}</i><div><small>${n}</small><h2>${t}</h2><p>${p}</p></div><button type="button" class="dl-bt fn-dl" data-pdf="${alvo}" data-pdf-titulo="${n}" data-pdf-tipo="Central de financiamento: ${n}">${ICO_DL}Baixar PDF</button></div>`;
  const prop = (n, nome, j, pz, s) => `<div class="fn-prop fn-in" data-p="${n}"><div><label for="cpN${n}">Proposta</label><input id="cpN${n}" type="text" value="${nome}" maxlength="24"></div><div class="fn-3">${juros('cpJ' + n).replace('value="12,3"', `value="${j}"`)}<div><label for="cpP${n}">Prazo</label><select id="cpP${n}">${[10, 15, 20, 25, 30, 35].map(a => `<option value="${a * 12}"${a * 12 === pz ? ' selected' : ''}>${a} anos</option>`).join('')}</select></div></div>${sist('cpS' + n).replace('class="on" aria-pressed="true">SAC', s === 'sac' ? 'class="on" aria-pressed="true">SAC' : 'aria-pressed="false">SAC').replace('aria-pressed="false">Price', s === 'price' ? 'class="on" aria-pressed="true">Price' : 'aria-pressed="false">Price')}<dl id="cpR${n}"></dl></div>`;

  const corpo = `<style>${CSS}${DOWN.css}.fn-hd .fn-dl{margin-left:auto;flex:none}.fn-todas{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;margin:-14px 0 30px;font-size:13.5px;color:#5a5e66}@media(max-width:700px){.fn-hd{display:grid;grid-template-columns:44px minmax(0,1fr);column-gap:14px}.fn-hd .fn-dl{grid-column:2;justify-self:start;margin:14px 0 0}}</style>
<main class="fn"><div class="w">
  <nav class="fn-mig" aria-label="Você está em"><a href="/">Início</a> › Central de Financiamento</nav>
  <h1>Central de Financiamento Imobiliário</h1>
  <p class="fn-lead">Simule parcelas, entrada, custos de cartório e o caminho do seu financiamento antes de visitar qualquer imóvel. Tudo calculado na hora, com as regras usadas pelos bancos hoje.</p>
  <nav class="fn-chips" aria-label="Simuladores">${FERRAMENTAS.map(([id, k, t, s]) => `<a href="#${id}"${s ? ` data-sis="${s}"` : ''}>${ico(k)}${t}</a>`).join('')}</nav>
  <div class="fn-todas"><span>Cada simulador tem o seu PDF. Prefere tudo num arquivo só?</span><button type="button" class="dl-bt ouro" data-pdf=".fn-card" data-pdf-titulo="Central de Financiamento Imobiliário" data-pdf-tipo="Central de financiamento: todas">${ICO_DL}Baixar todas as simulações</button></div>

  <section class="fn-card" id="simulador" aria-labelledby="t-sim">
    ${cab('Simulador SAC e Price', 'sac', '<span id="t-sim">Quanto fica a sua parcela</span>', 'Informe o imóvel e a entrada. Na <b>SAC</b> a parcela começa maior e diminui todo mês; na <b>Price</b> ela fica igual do início ao fim.', '#simulador')}
    <div class="fn-g">
      <div class="fn-in">
        ${dinheiro('sV', 'Valor do imóvel', 600000)}
        <div><label for="sE">Entrada</label><div class="fn-2"><input id="sE" type="text" inputmode="numeric" data-m value="R$ 120.000" aria-label="Entrada em reais"><input id="sEp" type="text" inputmode="decimal" value="20%" aria-label="Entrada em porcentagem"></div><small class="fn-av" id="sEav"></small></div>
        ${dinheiro('sF', 'FGTS (opcional)', 0, ' placeholder="R$ 0"')}
        <div class="fn-3">${prazo('sP')}${juros('sJ')}</div>
        ${sist('sS')}
      </div>
      <div>
        <div class="fn-res">
          <div><div class="fn-rosca" id="sRosca"></div><ul class="fn-leg" id="sLeg"></ul></div>
          <div class="fn-bars" id="sBars"></div>
        </div>
        <div class="fn-kpis" id="sKpis"></div>
      </div>
    </div>
  </section>

  <section class="fn-card" id="sacprice" aria-labelledby="t-sp">
    ${cab('SAC x Price', 'price', '<span id="t-sp">As duas tabelas lado a lado</span>', 'Com os mesmos dados do simulador acima, veja como a parcela muda ao longo dos anos e quanto você paga de juros em cada sistema.', '#simulador,#sacprice')}
    <div class="fn-graf"><div class="lg"><span><i style="background:#0e1a2b"></i>SAC</span><span><i style="background:#c9a66b"></i>Price</span></div><div id="spGraf"></div></div>
    <table class="fn-tab" id="spTab"></table>
  </section>

  <section class="fn-card" id="entrada" aria-labelledby="t-en">
    ${cab('Cálculo de entrada', 'entrada', '<span id="t-en">Quanto você precisa ter em mãos</span>', 'Os bancos financiam até 80% do imóvel. Além da entrada, o ITBI e o cartório são pagos à vista e não entram no financiamento, nem podem ser pagos com o FGTS.', '#entrada')}
    <div class="fn-g">
      <div class="fn-in">
        ${dinheiro('eV', 'Valor do imóvel', 600000, ' data-k="valor"')}
        ${dinheiro('eG', 'Quanto você tem guardado', 150000)}
        ${dinheiro('eF', 'FGTS (opcional)', 0, ' placeholder="R$ 0"')}
        <label class="fn-ck"><input type="checkbox" id="eSfh"> Primeiro imóvel, financiado pelo SFH (desconto de 50% no cartório)</label>
      </div>
      <div><div class="fn-big" id="eBig"></div><div class="fn-lin" id="eLin"></div></div>
    </div>
  </section>

  <section class="fn-card" id="itbi" aria-labelledby="t-it">
    ${cab('ITBI e registro', 'itbi', '<span id="t-it">Os custos da documentação</span>', 'ITBI de 3% da Prefeitura do Rio, mais escritura e registro pela tabela de emolumentos do TJ-RJ de 2026.', '#itbi')}
    <div class="fn-g">
      <div class="fn-in">
        ${dinheiro('iV', 'Valor do imóvel', 600000, ' data-k="valor"')}
        <label class="fn-ck"><input type="checkbox" id="iSfh"> Primeiro imóvel, financiado pelo SFH (desconto de 50% na escritura e no registro)</label>
        <p class="fn-dica" id="iDica"></p>
      </div>
      <div><div class="fn-linha" id="iLinha"></div><div class="fn-linha-lg" id="iLg"></div><div class="fn-lin" id="iLin" style="margin-top:16px"></div></div>
    </div>
  </section>

  <section class="fn-card" id="amortizacao" aria-labelledby="t-am">
    ${cab('Simulador de amortização', 'amort', '<span id="t-am">Quanto você economiza adiantando parcelas</span>', 'Pagar um valor extra abate o saldo devedor e corta juros. Escolha se prefere terminar antes ou pagar parcelas menores.', '#amortizacao')}
    <div class="fn-g">
      <div class="fn-in">
        ${dinheiro('aV', 'Valor financiado', 480000)}
        <div class="fn-3">${prazo('aP')}${juros('aJ')}</div>
        ${sist('aS')}
        ${dinheiro('aM', 'Valor extra por mês', 500)}
        ${dinheiro('aU', 'Aporte único (ex.: 13º, FGTS)', 0, ' placeholder="R$ 0"')}
        <div><span class="fn-lb">Quero</span><div class="fn-tg" id="aO" role="group" aria-label="Objetivo"><button type="button" data-v="prazo" class="on" aria-pressed="true">Reduzir o prazo</button><button type="button" data-v="parcela" aria-pressed="false">Reduzir a parcela</button></div></div>
      </div>
      <div><div class="fn-big ok" id="aBig"></div><div class="fn-graf" id="aGraf" style="margin:6px 0 14px"></div><div class="fn-lin" id="aLin"></div></div>
    </div>
  </section>

  <section class="fn-card" id="comparador" aria-labelledby="t-cp">
    ${cab('Comparador de financiamento', 'comp', '<span id="t-cp">Compare até três propostas de banco</span>', 'Coloque a taxa e o prazo que cada banco ofereceu. A melhor proposta é a de menor custo total, não necessariamente a de menor parcela.', '#comparador')}
    <div class="fn-in" style="max-width:340px;margin-bottom:20px">${dinheiro('cV', 'Valor financiado', 480000)}</div>
    <div class="fn-props">${prop(1, 'Banco A', '11,49', 420, 'sac')}${prop(2, 'Banco B', '12,3', 420, 'sac')}${prop(3, 'Banco C', '11,9', 360, 'price')}</div>
  </section>

  <section class="fn-card" id="renda" aria-labelledby="t-re">
    ${cab('Calculadora de renda necessária', 'renda', '<span id="t-re">Qual renda o banco pede e quanto você pode comprar</span>', 'Os bancos aceitam que a primeira parcela comprometa até 30% da renda bruta familiar, já descontadas outras parcelas que você paga.', '#renda')}
    <div class="fn-g">
      <div class="fn-in">
        ${dinheiro('rR', 'Renda bruta familiar', 15000)}
        ${dinheiro('rD', 'Outras parcelas que você já paga', 0, ' placeholder="R$ 0"')}
        ${dinheiro('rE', 'Entrada disponível (com FGTS)', 150000)}
        <div class="fn-3">${prazo('rP')}${juros('rJ')}</div>
        ${sist('rS')}
      </div>
      <div><div class="fn-big" id="rBig"></div><div class="fn-lin" id="rLin"></div></div>
    </div>
  </section>

  <section class="fn-card" id="planta" aria-labelledby="t-pl">
    ${cab('Simulador de compra na planta', 'planta', '<span id="t-pl">Do sinal até as chaves</span>', 'Sinal de 10% e parcelas durante a obra até completar 30%. O saldo de 70% é corrigido pelo INCC até a entrega e então financiado.', '#planta')}
    <div class="fn-g">
      <div class="fn-in">
        ${dinheiro('pV', 'Valor do imóvel', 600000, ' data-k="valor"')}
        <div class="fn-3"><div><label for="pM">Meses até as chaves</label><select id="pM">${[12, 18, 24, 30, 36, 42, 48].map(m => `<option${m === 36 ? ' selected' : ''}>${m}</option>`).join('')}</select></div><div><label for="pI">INCC ao ano (%)</label><input id="pI" type="text" inputmode="decimal" value="5"></div></div>
        <div class="fn-3"><div><label for="pS">Sinal (%)</label><input id="pS" type="text" inputmode="decimal" value="10"></div><div><label for="pC">Até as chaves (%)</label><input id="pC" type="text" inputmode="decimal" value="30"></div></div>
        <div class="fn-3">${prazo('pP')}${juros('pJ')}</div>
      </div>
      <div><div class="fn-linha" id="pLinha"></div><div class="fn-linha-lg" id="pLg"></div><div class="fn-lin" id="pLin" style="margin-top:16px"></div></div>
    </div>
  </section>

  <div class="fn-aviso"><b>Simulação estimativa.</b> Os resultados podem mudar conforme o seu perfil de crédito, a entrada, a taxa e as regras de cada banco. Não incluem seguros obrigatórios (MIP e DFI) nem taxa de administração, que somam um pequeno valor à parcela. Prazo e idade somados não passam de 80 anos e 6 meses. Esta página não é proposta nem aprovação de crédito.</div>

  <div class="fn-cta"><div><h2>Quer a simulação do seu caso?</h2><p>Faça a análise gratuita do seu perfil de compra ou fale comigo.</p></div><div><a class="fn-bt" href="/#analise">Fazer minha análise</a><a class="fn-bt b" href="${falar}" target="_blank" rel="noopener">${ico('zap')}Falar com o Artur</a></div></div>
</div></main>
<script>
(function(){
'use strict';
${tabelas}
function faixa(v,t){ for(var i=0;i<FAIXAS.length;i++){ if(v<=FAIXAS[i]) return t[i]; } return null; }
function custos(p,sfh){ var itbi=p*ALIQUOTA_ITBI, esc=faixa(p,ESCRITURA), reg=faixa(p,REGISTRO); if(esc===null||reg===null) return null; if(sfh){ esc/=2; reg/=2; } return {itbi:itbi,esc:esc,reg:reg,doc:itbi+esc+reg}; }
var JMIN=9, JPAD=12.3, COMPROM=0.30, LTV=0.80;
var $=function(id){ return document.getElementById(id); };
function num(t){ var d=String(t||'').replace(/[^\\d]/g,''); return d?+d:0; }
function dec(t){ var v=parseFloat(String(t||'').replace(/[^\\d,.]/g,'').replace(',','.')); return isNaN(v)?0:v; }
function R(n){ return 'R$ '+Math.round(n).toLocaleString('pt-BR'); }
function pct(n){ return (Math.round(n*10)/10).toLocaleString('pt-BR')+'%'; }
function fmt(el){ var v=num(el.value); el.value=v?R(v):''; }
function jur(el){ var v=dec(el.value), av=el.parentNode.querySelector('.fn-av'), baixo=el.value&&v<JMIN; if(av) av.textContent=baixo?'A taxa mínima é de 9% ao ano.':''; return v?Math.max(JMIN,Math.min(30,v)):JPAD; }
function sis(id){ var b=$(id).querySelector('.on'); return b?b.dataset.v:'sac'; }
function im(j){ return Math.pow(1+j/100,1/12)-1; }
/* tabela completa mês a mês, com aporte extra opcional */
function tab(pv,n,j,s,extra,unico,modo){
  var i=im(j), saldo=pv, P=[], tj=0, tp=0, amortFix=pv/n, pmt=i?pv*i/(1-Math.pow(1+i,-n)):pv/n, k=0;
  if(unico>0){ saldo=Math.max(0,saldo-unico); tp+=Math.min(unico,pv); if(modo==='parcela'){ amortFix=saldo/n; pmt=i?saldo*i/(1-Math.pow(1+i,-n)):saldo/n; } }
  while(saldo>0.01&&k<n){
    var rest=n-k, juro=saldo*i, am=s==='sac'?amortFix:pmt-juro;
    if(am>saldo) am=saldo;
    var parc=am+juro; saldo-=am; tj+=juro; tp+=parc;
    var ex=Math.min(extra||0,saldo); if(ex>0){ saldo-=ex; tp+=ex; if(modo==='parcela'&&rest>1){ amortFix=saldo/(rest-1); pmt=i?saldo*i/(1-Math.pow(1+i,-(rest-1))):saldo/(rest-1); } }
    P.push(parc); k++;
  }
  return {P:P,meses:k,juros:tj,total:tp,primeira:P[0]||0,ultima:P[P.length-1]||0};
}
function anos(m){ var a=Math.floor(m/12), r=m%12; return (a?a+(a===1?' ano':' anos'):'')+(a&&r?' e ':'')+(r?r+(r===1?' mês':' meses'):''); }
function lin(id,L){ $(id).innerHTML=L.map(function(x){ return '<div'+(x[2]?' class="t"':'')+'><span>'+x[0]+'</span><b>'+x[1]+'</b></div>'; }).join(''); }
function big(id,t,v,s,cls){ var e=$(id); e.className='fn-big'+(cls?' '+cls:''); e.innerHTML='<small>'+t+'</small><b>'+v+'</b>'+(s?'<span>'+s+'</span>':''); }
function linha(id,lg,partes){ var tot=partes.reduce(function(a,p){return a+p[1];},0)||1; $(id).innerHTML=partes.map(function(p){ return '<span style="width:'+(p[1]/tot*100)+'%;background:'+p[2]+'" title="'+p[0]+'"></span>'; }).join(''); $(lg).innerHTML=partes.map(function(p){ return '<span><i style="background:'+p[2]+'"></i>'+p[0]+'</span>'; }).join(''); }
function curva(id,series,meses){
  var W=Math.max(280,Math.round($(id).clientWidth||640)),H=W<500?170:220,max=0; series.forEach(function(s){ s.P.forEach(function(v){ if(v>max) max=v; }); }); max=max*1.08||1;
  var x=function(k){ return 40+k/(meses-1||1)*(W-50); }, y=function(v){ return 10+(1-v/max)*(H-34); };
  var g='', passo=meses>240?(W<500?120:60):meses>120?36:12;
  for(var t=0;t<=3;t++){ var v=max*t/3; g+='<line x1="40" x2="'+W+'" y1="'+y(v)+'" y2="'+y(v)+'" stroke="#efe9df"/><text x="34" y="'+(y(v)+4)+'" text-anchor="end">'+(v>=1000?Math.round(v/1000)+' mil':Math.round(v))+'</text>'; }
  for(var m=0;m<=meses;m+=passo){ g+='<text x="'+x(Math.min(m,meses-1))+'" y="'+(H-6)+'" text-anchor="middle">'+(m?Math.round(m/12)+' anos':'início')+'</text>'; }
  series.forEach(function(s){ var d='', st=Math.max(1,Math.floor(s.P.length/160)); for(var k=0;k<s.P.length;k+=st) d+=(d?'L':'M')+x(k).toFixed(1)+' '+y(s.P[k]).toFixed(1); d+='L'+x(s.P.length-1).toFixed(1)+' '+y(s.P[s.P.length-1]).toFixed(1); g+='<path d="'+d+'" fill="none" stroke="'+s.c+'" stroke-width="2.6"'+(s.tr?' stroke-dasharray="5 5"':'')+'/>'; });
  $(id).innerHTML='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Evolução da parcela">'+g+'</svg>';
}

/* ---------- 1 · simulador principal ---------- */
var entPorPct=false;
function simular(){
  var V=num($('sV').value), E=num($('sE').value), F=num($('sF').value), n=+$('sP').value, j=jur($('sJ')), s=sis('sS');
  if(entPorPct){ E=Math.round(V*dec($('sEp').value)/100); $('sE').value=E?R(E):''; } else $('sEp').value=V?pct(E/V*100):'';
  var minE=V*(1-LTV), fin=Math.max(0,V-E-F);
  $('sEav').textContent=V&&E+F<minE-1?'Os bancos financiam até 80%: a entrada mínima, somando o FGTS, é de '+R(minE)+'.':'';
  var t=tab(fin,n,j,s), c=custos(V,false)||{doc:V*0.04}, cores=['#c9a66b','#0e1a2b','#4f8fbf','#d9cbb0'];
  var partes=[['Entrada e FGTS',E+F],['Valor financiado',fin],['Juros',t.juros],['ITBI e cartório',c.doc]], tot=partes.reduce(function(a,p){return a+p[1];},0)||1, C=2*Math.PI*52, off=0;
  $('sRosca').innerHTML='<svg viewBox="0 0 120 120">'+partes.map(function(p,k){ var L=p[1]/tot*C, h='<circle cx="60" cy="60" r="52" stroke="'+cores[k]+'" stroke-dasharray="'+Math.max(0,L-1.2)+' '+C+'" stroke-dashoffset="'+(-off)+'"/>'; off+=L; return h; }).join('')+'</svg><div><b>'+R(t.primeira)+'</b><span>'+(s==='sac'?'1ª parcela':'parcela fixa')+'</span></div>';
  $('sLeg').innerHTML=partes.map(function(p,k){ return '<li><i style="background:'+cores[k]+'"></i>'+p[0]+'<b>'+R(p[1])+'</b></li>'; }).join('');
  var hMax=Math.max(V,tot)||1, bar=function(rot,val,seg){ return '<div class="fn-bar"><small>'+rot+'</small><b>'+R(val)+'</b><div style="height:'+(val/hMax*150)+'px">'+seg.map(function(x){ return '<span style="height:'+(x[0]/(val||1)*100)+'%;background:'+x[1]+'"></span>'; }).join('')+'</div></div>'; };
  $('sBars').innerHTML=bar('Valor do imóvel',V,[[V,'#c9a66b']])+bar('Você paga no total',tot,[[t.juros+c.doc,'#0e1a2b'],[V,'#e8dcc3']]);
  $('sKpis').innerHTML='<div class="d"><small>Renda necessária</small><b>'+R(t.primeira/COMPROM)+'</b></div><div><small>'+(s==='sac'?'Última parcela':'Total de parcelas')+'</small><b>'+(s==='sac'?R(t.ultima):t.meses+'x')+'</b></div><div><small>Total de juros</small><b>'+R(t.juros)+'</b></div>';
  /* SAC x Price */
  var a=tab(fin,n,j,'sac'), b=tab(fin,n,j,'price');
  curva('spGraf',[{P:a.P,c:'#0e1a2b'},{P:b.P,c:'#c9a66b'}],n);
  var me=function(x,y){ return x<=y?' class="melhor"':''; };
  $('spTab').innerHTML='<thead><tr><th>Com '+R(fin)+' financiados</th><th>SAC</th><th>Price</th></tr></thead><tbody>'+
    '<tr><td>1ª parcela</td><td'+me(a.primeira,b.primeira)+'><b>'+R(a.primeira)+'</b></td><td'+me(b.primeira,a.primeira)+'><b>'+R(b.primeira)+'</b></td></tr>'+
    '<tr><td>Última parcela</td><td>'+R(a.ultima)+'</td><td>'+R(b.ultima)+'</td></tr>'+
    '<tr><td>Renda necessária</td><td'+me(a.primeira,b.primeira)+'>'+R(a.primeira/COMPROM)+'</td><td'+me(b.primeira,a.primeira)+'>'+R(b.primeira/COMPROM)+'</td></tr>'+
    '<tr><td>Total de juros</td><td'+me(a.juros,b.juros)+'><b>'+R(a.juros)+'</b></td><td'+me(b.juros,a.juros)+'><b>'+R(b.juros)+'</b></td></tr>'+
    '<tr><td>Total pago</td><td>'+R(a.total)+'</td><td>'+R(b.total)+'</td></tr></tbody>';
  /* leva os números para as outras ferramentas que o visitante ainda não mexeu */
  document.querySelectorAll('[data-k="valor"]:not(.mx)').forEach(function(el){ el.value=V?R(V):''; });
  ['aV','cV'].forEach(function(id){ if(!$(id).classList.contains('mx')) $(id).value=fin?R(fin):''; });
  [['aP','aJ','aS'],['rP','rJ','rS'],['pP','pJ']].forEach(function(g){ if(!$(g[0]).classList.contains('mx')) $(g[0]).value=n; if(!$(g[1]).classList.contains('mx')) $(g[1]).value=$('sJ').value; if(g[2]&&!$(g[2]).classList.contains('mx')) marcar($(g[2]),s); });
}
/* ---------- 2 · entrada ---------- */
function entrada(){
  var V=num($('eV').value), G=num($('eG').value), F=num($('eF').value), sfhOk=V<=TETO_SFH, sfh=$('eSfh').checked&&sfhOk;
  $('eSfh').disabled=!sfhOk;
  var minE=V*(1-LTV), c=custos(V,sfh), doc=c?c.doc:V*0.04, dinheiroEnt=Math.max(0,minE-F), precisa=dinheiroEnt+doc, falta=precisa-G;
  if(falta>0) big('eBig','Ainda falta juntar',R(falta),'Você precisa de '+R(precisa)+' em dinheiro e tem '+R(G)+'.','al');
  else big('eBig','Você já tem o suficiente','Sobram '+R(-falta),'Com '+R(G)+' guardados você cobre a entrada mínima e a documentação.','ok');
  lin('eLin',[['Entrada mínima (20%)',R(minE)],['FGTS usado na entrada','− '+R(Math.min(F,minE))],['Entrada em dinheiro',R(dinheiroEnt)],['ITBI e cartório (à vista)',R(doc)+(c?'':' *')],['Total para ter em mãos',R(precisa),1],['Financiamento máximo (80%)',R(V*LTV)]]);
}
/* ---------- 3 · ITBI e registro ---------- */
function itbi(){
  var V=num($('iV').value), sfhOk=V<=TETO_SFH, sfh=$('iSfh').checked&&sfhOk, c=custos(V,sfh);
  $('iSfh').disabled=!sfhOk; $('iDica').textContent=sfhOk?'O desconto vale para o primeiro imóvel residencial financiado pelo SFH, até '+R(TETO_SFH)+'.':'Acima de '+R(TETO_SFH)+' o imóvel sai do SFH e não tem o desconto de 50%.';
  if(!c){ $('iLin').innerHTML='<div><span>Valor acima da tabela do TJ-RJ. Peça o cálculo exato ao cartório.</span></div>'; $('iLinha').innerHTML=''; $('iLg').innerHTML=''; return; }
  linha('iLinha','iLg',[['ITBI',c.itbi,'#0e1a2b'],['Escritura',c.esc,'#c9a66b'],['Registro',c.reg,'#4f8fbf']]);
  lin('iLin',[['ITBI (3%)',R(c.itbi)],['Escritura',R(c.esc)],['Registro de imóveis',R(c.reg)],['Total da documentação',R(c.doc),1],['Sobre o valor do imóvel',pct(V?c.doc/V*100:0)]]);
}
/* ---------- 4 · amortização ---------- */
function amortizacao(){
  var V=num($('aV').value), n=+$('aP').value, j=jur($('aJ')), s=sis('aS'), M=num($('aM').value), U=num($('aU').value), modo=sis('aO');
  var base=tab(V,n,j,s), novo=tab(V,n,j,s,M,U,modo), eco=base.juros-novo.juros;
  big('aBig','Economia em juros',R(Math.max(0,eco)),modo==='prazo'?'Você termina em '+anos(novo.meses)+', '+anos(Math.max(0,base.meses-novo.meses))+' antes.':(function(){ var k=Math.min(59,novo.P.length-1,base.P.length-1); return 'Daqui a 5 anos a parcela será de '+R(novo.P[k])+', em vez de '+R(base.P[k])+'.'; })(),'ok');
  curva('aGraf',[{P:base.P,c:'#c9a66b',tr:1},{P:novo.P,c:'#0e5a63'}],n);
  lin('aLin',[['Prazo sem adiantar',anos(base.meses)],['Prazo adiantando',anos(novo.meses)],['Juros sem adiantar',R(base.juros)],['Juros adiantando',R(novo.juros)],['Total pago adiantando',R(novo.total),1]]);
}
/* ---------- 5 · comparador ---------- */
function comparador(){
  var V=num($('cV').value), r=[1,2,3].map(function(k){ var t=tab(V,+$('cpP'+k).value,jur($('cpJ'+k)),sis('cpS'+k)); return t; }), menor=Math.min.apply(null,r.map(function(t){return t.total;}));
  r.forEach(function(t,i){ var k=i+1, box=document.querySelector('.fn-prop[data-p="'+k+'"]'), m=V&&t.total===menor; box.classList.toggle('melhor',m); var sl=box.querySelector('.sl'); if(m&&!sl){ sl=document.createElement('span'); sl.className='sl'; sl.textContent='Menor custo'; box.appendChild(sl); } if(!m&&sl) sl.remove();
    $('cpR'+k).innerHTML='<dt>1ª parcela</dt><dd>'+R(t.primeira)+'</dd><dt>Última</dt><dd>'+R(t.ultima)+'</dd><dt>Renda necessária</dt><dd>'+R(t.primeira/COMPROM)+'</dd><dt>Total de juros</dt><dd>'+R(t.juros)+'</dd><dt>Custo total</dt><dd>'+R(t.total)+'</dd>'+(m?'':'<dt>A mais</dt><dd>+ '+R(t.total-menor)+'</dd>'); });
}
/* ---------- 6 · renda necessária ---------- */
function renda(){
  var Rr=num($('rR').value), D=num($('rD').value), E=num($('rE').value), n=+$('rP').value, j=jur($('rJ')), s=sis('rS');
  var parc=Math.max(0,Rr*COMPROM-D), i=im(j), fator=s==='sac'?(1/n+i):(i?i/(1-Math.pow(1+i,-n)):1/n), fin=parc/fator, imovel=Math.min(fin+E,E/(1-LTV)), limite=fin+E<=E/(1-LTV)?'a sua renda':'a sua entrada';
  big('rBig','Você pode comprar até',R(Math.max(0,imovel)),'Quem limita hoje é '+limite+'.'+(limite==='a entrada'?' Com mais entrada, o valor sobe.':' Somar a renda de outra pessoa aumenta o valor.'));
  var fUsado=Math.max(0,Math.min(fin,imovel-E)), t=tab(fUsado,n,j,s);
  lin('rLin',[['Parcela máxima (30% da renda'+(D?', menos outras parcelas':'')+')',R(parc)],['Financiamento possível',R(fin)],['Financiamento usado',R(fUsado)],['1ª parcela',R(t.primeira)],['Renda mínima para esse imóvel',R(t.primeira/COMPROM+D),1]]);
}
/* ---------- 7 · compra na planta ---------- */
function planta(){
  var V=num($('pV').value), M=+$('pM').value, I=dec($('pI').value)/100, S=Math.min(100,dec($('pS').value))/100, C=Math.max(S,Math.min(100,dec($('pC').value)))/100, n=+$('pP').value, j=jur($('pJ'));
  var sinal=V*S, obra=V*(C-S), mensal=M?obra/M:0, saldo=V*(1-C), corr=saldo*Math.pow(1+I,M/12), t=tab(corr,n,j,'sac');
  linha('pLinha','pLg',[['Sinal '+pct(S*100),sinal,'#c9a66b'],['Durante a obra '+pct((C-S)*100),obra,'#e6c887'],['Financiado nas chaves '+pct((1-C)*100),saldo,'#0e1a2b']]);
  lin('pLin',[['Sinal na assinatura',R(sinal)],['Parcelas durante a obra',M+'x de '+R(mensal)],['Saldo nas chaves (hoje)',R(saldo)],['Saldo corrigido pelo INCC',R(corr)],['1ª parcela do financiamento (SAC)',R(t.primeira)],['Renda necessária nas chaves',R(t.primeira/COMPROM),1]]);
}

var largura=innerWidth; addEventListener('resize',function(){ if(Math.abs(innerWidth-largura)>40){ largura=innerWidth; agendar(); } });
function tudo(){ simular(); entrada(); itbi(); amortizacao(); comparador(); renda(); planta(); }
function marcar(g,v){ [].forEach.call(g.children,function(b){ var on=b.dataset.v===v; b.classList.toggle('on',on); b.setAttribute('aria-pressed',on); }); }
var raf=0; function agendar(){ cancelAnimationFrame(raf); raf=requestAnimationFrame(tudo); }
document.querySelectorAll('.fn input,.fn select').forEach(function(el){
  el.addEventListener('input',function(){
    if(el.hasAttribute('data-m')){ var p=el.selectionStart, L=el.value.length; fmt(el); try{ var q=Math.max(0,p+el.value.length-L); el.setSelectionRange(q,q); }catch(e){} }
    if(el.closest('#simulador')){ if(el.id==='sEp') entPorPct=true; if(el.id==='sE') entPorPct=false; if(el.id==='sV') entPorPct=true; } else el.classList.add('mx');
    agendar();
  });
  el.addEventListener('change',function(){ if(!el.closest('#simulador')) el.classList.add('mx'); agendar(); });
});
$('sEp').addEventListener('blur',function(){ simular(); });
document.querySelectorAll('.fn-tg').forEach(function(g){ g.addEventListener('click',function(e){ var b=e.target.closest('button'); if(!b) return; marcar(g,b.dataset.v); if(!g.closest('#simulador')) g.classList.add('mx'); tudo(); }); });
document.querySelectorAll('.fn-chips a[data-sis]').forEach(function(a){ a.addEventListener('click',function(){ marcar($('sS'),a.dataset.sis); tudo(); }); });
if(/^#(sac|price)$/.test(location.hash)){ marcar($('sS'),location.hash.slice(1)); setTimeout(function(){ $('simulador').scrollIntoView(); },60); }
tudo();
})();
</script>
<script>${DOWN.js}</script>`;

  return casca({
    titulo: 'Central de Financiamento Imobiliário: simuladores SAC, Price, entrada e ITBI',
    descricao: 'Simule grátis o financiamento do seu imóvel no Rio: SAC e Price, entrada, ITBI e cartório, amortização, comparador de bancos, renda necessária e compra na planta.',
    caminho: '/financiamento/', imagem: '/assets/artigos/analise.jpg', tipo: 'website',
    ld: { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Central de Financiamento Imobiliário', url: 'https://arturconstante.com/financiamento/', applicationCategory: 'FinanceApplication', operatingSystem: 'Web', inLanguage: 'pt-BR', offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' }, author: { '@type': 'Person', name: 'Artur Constante' } },
    barra: `<a class="bt ouro" href="/#analise">Fazer minha análise</a><a class="bt borda" href="${falar}" target="_blank" rel="noopener">Falar com o Artur</a>`,
    corpo,
  });
}
