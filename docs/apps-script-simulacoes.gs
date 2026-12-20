/**
 * Registro das simulacoes do site (acao: 'simulacao')
 * ---------------------------------------------------
 * ONDE COLAR: no projeto Apps Script "Fotos do site" (o mesmo do APP_WEB),
 * 1) cole a funcao registrarSimulacao_ abaixo no final do arquivo principal;
 * 2) no doPost, junto dos outros "if (dados.acao === '...')", adicione:
 *
 *      if (dados.acao === 'simulacao') return registrarSimulacao_(dados);
 *
 *    (ajuste o nome da variavel se no seu doPost ela nao se chamar "dados")
 * 3) salve e publique uma NOVA VERSAO da implantacao do App da Web
 *    (Implantar > Gerenciar implantacoes > editar > Nova versao), mantendo a mesma URL /exec.
 *
 * A aba "Simulacoes do site" ja existe na planilha "Imoveis - Site Artur Constante"
 * com o cabecalho pronto. O ID do registro evita duplicar se o navegador reenviar.
 */
function registrarSimulacao_(d) {
  var PLANILHA_ID = '1aDVzqU9Y0TnDg-3-fZcvMtgu8Oh4qKIlm237MpFMYDQ';
  var aba = SpreadsheetApp.openById(PLANILHA_ID).getSheetByName('Simulações do site');
  if (!aba) return json_({ ok: false, erro: 'aba' });

  var nome = String(d.nome || '').trim();
  var whats = String(d.whatsapp || '').replace(/\D/g, '');
  if (nome.length < 2 || (whats.length !== 10 && whats.length !== 11)) {
    return json_({ ok: false, erro: 'dados' });
  }

  // deduplicacao pelo ID do registro (coluna L)
  if (d.id && aba.getLastRow() > 1) {
    var ids = aba.getRange(2, 12, aba.getLastRow() - 1, 1).getValues();
    for (var i = 0; i < ids.length; i++) {
      if (String(ids[i][0]) === String(d.id)) return json_({ ok: true, duplicado: true });
    }
  }

  aba.appendRow([
    d.dataHora || new Date().toLocaleString('pt-BR'),
    nome,
    whats,
    d.tipo || '',
    d.imovel || '',
    d.codigo || '',
    d.resumo || '',
    d.valor || '',
    d.entrada || '',
    d.parcela || '',
    d.origem || '',
    d.id || ''
  ]);
  return json_({ ok: true });
}

// Se o projeto ainda nao tiver um helper json_, descomente:
// function json_(o) {
//   return ContentService.createTextOutput(JSON.stringify(o))
//     .setMimeType(ContentService.MimeType.JSON);
// }
