// Jornada do comprador: resumo breve dos guias, uma página para cada tema (arturconstante.com/artigos/).
// Mesmas regras de artigos.mjs, com mais alguns tipos de quadro:
//   {trio:'Título', itens:[['nome','texto']], num:true}   {tempo:'Título', itens:[['nome','texto']]}
//   {barras:'Título', itens:[['nome','detalhe','valor',largura em %,'ouro']]}   {aviso:['Título','texto']}
// [1] no texto vira link para a fonte de mesmo número.

const drive = (id, w = 1600) => `https://lh3.googleusercontent.com/d/${id}=w${w}`;
const art = (s, t) => `<a href="/artigos/${s}/">${t}</a>`;
const AVISO = 'Consultas em dezembro de 2026. Taxas, preços e regras mudam: confirme com o banco, a prefeitura e o cartório antes de decidir. Material educativo. Não é aconselhamento jurídico, contábil ou financeiro individual, nem proposta de crédito ou de venda.';
const EXEMPLO = 'Os exemplos são hipotéticos. ';

export const GUIAS = {

planejamento: {
  slug: 'planejamento', tema: 'comprador', passo: 1, nome: 'Planejamento', cta: 'analise',
  foto: '/assets/artigos/planejamento.jpg', foco: '60% 50%',
  titulo: 'Planejamento', sub: 'Seu próximo imóvel começa com seus números',
  lead: 'Quanto você pode pagar, quanto precisa juntar e por onde começar, antes da primeira visita.',
  icones: [['calculadora', 'Parcela'], ['moedas', 'Entrada'], ['calendario', 'Plano']],
  faixa: 'Com os números na mão, você visita menos imóveis, negocia com mais segurança e sabe a hora de dizer não.',
  dest: [['calculadora', 'Quanto por mês', 'Uma parcela que deixa espaço para viver'], ['moedas', 'Quanto guardado', 'Entrada, custos da compra e reserva'], ['banco', 'De onde vem', 'Poupança, FGTS e financiamento']],
  linhas: [
    [{ sec: 'A parcela que cabe na vida', p: ['A CAIXA informa que a prestação pode chegar a 30% da renda familiar bruta [1]. Esse é um teto do banco, não uma meta sua.', 'Desconte as dívidas que você já paga e pense no mês inteiro: lazer, imprevistos e o que você quer continuar guardando. Com renda variável, planeje pelos meses fracos, não pelos bons.'] },
     { barras: 'Três leituras para a mesma família', itens: [['Teto de referência', '30% de uma renda bruta de R$ 15.000', 'R$ 4.500', 100], ['Teto com dívidas', 'descontando R$ 900 do carro', 'R$ 3.600', 80], ['Parcela confortável', 'a que ainda permite guardar dinheiro', 'R$ 3.400', 75.6, 'ouro']] }],
    [{ html: 'pilha' },
     { sec: 'A entrada é só o primeiro andar', p: ['Para um imóvel de R$ 340.000, muita gente junta os R$ 68 mil da entrada e acha que chegou lá. Faltam os custos da compra, a mudança e a reserva de emergência.', `A reserva não entra na compra: ela fica guardada para depois das chaves. Veja cada custo no artigo ${art('custos', 'Custos')}.`] }],
    [{ sec: 'O FGTS pode ajudar', p: ['As principais condições publicadas pela CAIXA [2]:'], lista: ['Ter ao menos 3 anos de trabalho sob o regime do FGTS.', 'Não ter financiamento ativo no SFH, o sistema de crédito para moradia.', 'Não ter imóvel residencial onde mora ou trabalha.', 'Comprar para morar, com imóvel avaliado em até R$ 2,25 milhões.'] },
     { sec: 'Antes da primeira visita', lista: ['Sei qual renda consigo comprovar.', 'Sei quanto pago de dívidas por mês.', 'Tenho a reserva separada da entrada.', 'Simulei em pelo menos dois bancos.'] }]
  ],
  fontes: [['CAIXA. Financiamento de imóveis.', 'https://www.caixa.gov.br/voce/habitacao/financiamento-de-imoveis/Paginas/default.aspx'], ['CAIXA. Utilização do FGTS na casa própria.', 'https://www.caixa.gov.br/voce/habitacao/Paginas/utilizacao-fgts.aspx']],
  nota: EXEMPLO + AVISO
},

custos: {
  slug: 'custos', tema: 'comprador', passo: 2, nome: 'Custos', cta: 'analise',
  foto: drive('1-qcQtw3vk2H0Ll4xqxBN2Fs2PjtJo_tT'), credito: 'Imagem ilustrativa: Almar Ipanema', foco: '30% 40%',
  titulo: 'Custos', sub: 'O valor de comprar vai além do imóvel',
  lead: 'O que se paga além do preço, quando se paga e como não ser pego de surpresa.',
  icones: [['contrato', 'Imposto'], ['museu', 'Cartório'], ['casa', 'Todo mês']],
  faixa: 'O anúncio mostra um número. A compra tem vários. Quem descobre depois costuma ter duas saídas ruins: tomar um crédito caro ou adiar a compra com a proposta já assinada.',
  dest: [['chave', 'Para comprar', 'Imposto, cartório, banco e mudança'], ['casa', 'Para morar', 'Parcela, condomínio, IPTU e manutenção'], ['contrato', 'O que vem junto', 'Dívidas antigas, taxas e correções']],
  linhas: [
    [{ tabela: 'Para comprar, além da entrada', cab: ['Imóvel de R$ 340.000', 'Cheio', 'Com desconto'], linhas: [['ITBI, 3% no Rio', 'R$ 10.200', 'R$ 10.200'], ['Dois registros em cartório', 'R$ 8.169', 'R$ 4.084'], ['Banco e certidões', 'R$ 2.000', 'R$ 2.000'], ['<b>Total</b>', '<b>R$ 20.369</b>', '<b>R$ 16.284</b>']], nota: 'Exemplo hipotético, com R$ 272.000 financiados e a tabela do Rio em 2026. Os R$ 2.000 são uma suposição.' },
     { sec: 'Pergunte pelo desconto', p: ['A lei prevê redução de 50% nos emolumentos do cartório na primeira compra residencial financiada pelo SFH, o sistema de crédito para moradia [1]. Peça antes de pagar.', 'O ITBI do Rio é de 3% sobre o valor de mercado [2]. Há regras de isenção para alguns empreendimentos do Centro e do Porto: confirme na prefeitura antes de pedir a guia.'] }],
    [{ barras: 'Para morar, por mês', itens: [['Parcela, com seguros e tarifa', '', 'R$ 3.384', 100, 'ouro'], ['Condomínio', '', 'R$ 450', 13.3], ['IPTU, lixo e taxa de incêndio', '', 'R$ 160', 4.7], ['Reserva para manutenção', '', 'R$ 150', 4.4]], nota: 'Exemplo hipotético para um apartamento de 60 m². Total: R$ 4.144 por mês.' },
     { sec: 'Compare o custo, não só o preço', p: ['Entre dois imóveis do mesmo preço, um pode custar bem mais. Um condomínio R$ 300 mais caro soma R$ 18.000 em cinco anos, sem contar reajustes.', 'Peça o boleto atual e as três últimas atas. Nelas aparecem obras e cotas extras.'] }],
    [{ tabela: 'O que pode vir junto com o imóvel', cab: ['O custo', 'Como funciona', 'O que pedir'], linhas: [['Dívida de condomínio', 'Acompanha o imóvel e pode ser cobrada de quem comprou [3].', 'Declaração de quitação'], ['IPTU atrasado', 'Passa para o comprador, salvo prova de quitação.', 'Certidão de débitos na prefeitura'], ['Correção pelo INCC', 'Reajusta o que falta pagar durante a obra.', 'Índice e data-base no contrato'], ['Laudêmio e foro', 'Aparecem em terrenos da União, como em parte da orla.', 'Matrícula e certidão da SPU']] }],
    { aviso: ['Antes de assinar,', 'combine por escrito quem paga cada custo. O que não está no contrato costuma virar discussão.'] }
  ],
  fontes: [['Lei 6.015/1973, art. 290.', 'https://planalto.gov.br/CCIVIL_03/LEIS/L6015consolidado.htm'], ['Prefeitura do Rio. Lei 6.250/2017: ITBI de 3%.', 'https://www.rio.rj.gov.br/web/guest/exibeconteudo?id=7609140'], ['STJ. REsp 1.299.081/SP: cotas de condomínio.', 'https://www.stj.jus.br/websecstj/cgi/revista/REJ.cgi/ATC?seq=24178695&tipo=51&nreg=2011030052']],
  nota: AVISO
},

financiamento: {
  slug: 'financiamento', tema: 'comprador', passo: 3, nome: 'Financiamento', cta: 'analise',
  foto: drive('1ciIqmJrF_NGKjD2za3HfYfLjCbBtaQIz'), credito: 'Imagem ilustrativa: Almar Ipanema', foco: '62% 50%',
  titulo: 'Financiamento', sub: 'Entenda o dinheiro por trás da compra',
  lead: 'Como a parcela se forma, quanto o crédito custa e o que comparar antes de assinar.',
  icones: [['calculadora', 'Parcela'], ['grafico', 'Juros'], ['troca', 'Comparação']],
  faixa: 'O problema é assinar olhando só para a parcela. Ela diz se a conta cabe no mês, mas não diz quanto a compra vai custar.',
  dest: [['calculadora', 'Juros e dívida', 'No começo, a maior parte da parcela é juros'], ['barras', 'SAC ou Price', 'Duas formas de pagar a mesma dívida'], ['contrato', 'CET', 'O custo completo, em uma só taxa']],
  linhas: [
    [{ sec: 'Do que é feita a parcela', p: ['Uma parte paga a dívida. A outra paga o aluguel do dinheiro. Na primeira parcela do exemplo, 77% são juros. Com o tempo, essa conta se inverte.', 'Entram ainda os seguros obrigatórios, a tarifa do banco e, em muitos contratos, a correção pela TR.'] }, { html: 'parcelas' }],
    [{ tabela: 'SAC ou Price?', cab: ['Mesma dívida', 'SAC', 'Price'], linhas: [['Primeira parcela', 'R$ 3.234', 'R$ 2.577'], ['Última parcela', 'R$ 762', 'R$ 2.577'], ['Total de juros', 'R$ 447.386', 'R$ 655.706']], nota: 'Simulação hipotética: R$ 272.000, 360 meses, 11,5% ao ano efetivos, sem seguros, tarifa nem TR.' },
     { sec: 'Qual combina com você', lista: ['<b>SAC:</b> a parcela começa maior e cai. Para quem consegue pagar mais no início e quer gastar menos com juros.', '<b>Price:</b> a parcela fica estável. Para quem precisa de um começo mais leve, tem entrada maior e pretende antecipar pagamentos.'] }],
    [{ sec: 'Compare pelo CET', p: ['O Custo Efetivo Total reúne juros, tarifas, tributos e seguros em uma só taxa [1]. Um banco pode anunciar juros menores e sair mais caro. Peça o CET por escrito, sempre com o mesmo valor, prazo e sistema.'] },
     { sec: 'Como pagar menos', lista: ['Antecipe quando puder. Reduzir o prazo costuma economizar mais juros; reduzir a parcela alivia o mês.', 'Use o FGTS para amortizar, se você e o contrato cumprirem as regras.', 'Leve a proposta de outro banco ao seu e renegocie.'] }],
    { aviso: ['E se a parcela atrasar?', 'O imóvel é a garantia da dívida e pode ir a leilão [2]. Procure o banco antes disso.'] }
  ],
  fontes: [['CMN. Resolução 4.881/2020 (CET).', 'https://www.bcb.gov.br/content/estabilidadefinanceira/especialnor/Resolu%C3%A7%C3%A3o4881.pdf'], ['Lei 9.514/1997, arts. 26 e 27.', 'https://www.planalto.gov.br/ccivil_03/leis/l9514.htm']],
  nota: EXEMPLO + AVISO
},

escolha: {
  slug: 'escolha', tema: 'comprador', passo: 4, nome: 'Escolha', cta: 'imoveis',
  foto: drive('1o223q2ZtmNcR8c7ts1EsSRiMbwwY0la7', 3000), credito: 'Imagem ilustrativa: Alma Ipanema', foco: '92% 50%',
  titulo: 'Escolha', sub: 'O imóvel certo para o seu momento',
  lead: 'Como cruzar a sua fase de vida com o estágio, o lugar e o estado do imóvel.',
  icones: [['familia', 'Momento'], ['caminhos', 'Lugar'], ['predio', 'Imóvel']],
  faixa: 'Quem escolhe só pela emoção costuma descobrir os defeitos depois da mudança. Quem escolhe só pela planilha pode comprar bem e morar mal.',
  dest: [['familia', 'O seu momento', 'Quem vai morar e por quanto tempo'], ['obra', 'O estágio', 'Na planta, em obras ou pronto'], ['caminhos', 'O lugar', 'Bairro, rua e preço do metro quadrado']],
  linhas: [
    [{ sec: 'Comece pelo seu momento', p: ['Não existe imóvel bom para todo mundo. Existe o que combina com a sua renda, a sua rotina e os seus próximos anos.', 'Se a ideia é mudar em um ou dois anos, vale comparar com o aluguel: imposto e cartório pesam mais quando o tempo é curto.'] },
     { card: 'Faça três listas', itens: [['check', 'Essencial', 'Sem isso, não serve. No máximo cinco itens.'], ['estrela', 'Desejável', 'Melhora a vida, mas dá para viver sem.'], ['troca', 'Dispensável', 'Bonito na visita, pouco usado depois.'], ['calendario', 'E o prazo', 'Quantos anos você quer ficar.']] }],
    [{ tabela: 'Na planta, em obras ou pronto?', cab: ['', 'Na planta', 'Em obras', 'Pronto'], linhas: [['Quando você mora', 'Em alguns anos', 'Em meses ou poucos anos', 'Logo após a compra'], ['A favor', 'Prazo para juntar a entrada', 'Menos espera, ainda com prazo', 'Você vê o imóvel real'], ['Atenção', 'Atraso, correção e crédito negado nas chaves', 'Menos tempo para pagar a parte da obra', 'Reforma, dívidas e defeitos antigos']] }],
    [{ tabela: 'O metro quadrado tem três preços', cab: ['R$ por m²', 'Vendido', 'Anunciado', 'Lançamento'], linhas: [['Leblon', '22,5 mil', '29,0 mil', '60,1 mil'], ['Copacabana', '11,6 mil', '14,2 mil', '32,3 mil'], ['Barra da Tijuca', '12,7 mil', '14,6 mil', '17,2 mil'], ['Centro', '7,4 mil', '8,5 mil', '14,2 mil*']], nota: 'Vendido: mediana declarada no ITBI, de nov. 2025 a out. 2026 [1]. Anunciado: FipeZAP, nov. 2026 [2]; no Centro, portais em dez. 2026 [3]. Lançamento: imóveis deste site em dez. 2026, preço inicial dividido pela menor área. *Poucos empreendimentos: use como indicação.' },
     { sec: 'Compare do jeito certo', p: ['Compare novo com novo e usado com usado, sempre pela <b>área privativa</b>. A área total inclui áreas comuns e faz o metro quadrado parecer mais barato.', 'Teste o bairro antes do imóvel: vá de dia, à noite e no domingo, e faça o trajeto com trânsito.'] }],
    [{ img: '/assets/artigos/planta-da-visita.png', alt: 'Planta de um apartamento de dois quartos com oito pontos numerados para conferir na visita' },
     { sec: 'Oito pontos para ver na visita', lista2: ['<b>Luz e vento:</b> de que lado bate o sol da tarde?', '<b>Barulho:</b> faça dois minutos de silêncio.', '<b>Paredes e teto:</b> manchas e trincas.', '<b>Água:</b> chuveiro e torneiras juntos.', '<b>Elétrica:</b> quadro e tomadas.', '<b>Medidas:</b> leve a trena.', '<b>Portas e piso:</b> ouça se está oco.', '<b>O prédio:</b> fachada, elevador e avisos.'] }]
  ],
  fontes: [['Radar Invexo, com dados de ITBI da Prefeitura do Rio.', 'https://radar.invexo.com.br/bairros'], ['Fipe. Índice FipeZAP de venda, nov. 2026.', 'https://downloads.fipe.org.br/indices/fipezap/fipezap-202611-residencial-venda.pdf'], ['A Corrida dos Bairros. Anúncios, dez. 2026.', 'https://acorridadosbairros.com.br/rj/rio-de-janeiro/']],
  nota: AVISO
},

conquista: {
  slug: 'conquista', tema: 'comprador', passo: 5, nome: 'Conquista', cta: 'imoveis',
  foto: drive('1cbdbI-9YNBvtu7RTJzfepC6X5kZiLV7n'), credito: 'Imagem ilustrativa: All Jardim Oceânico', foco: '60% 45%',
  titulo: 'Conquista', sub: 'Da proposta às chaves, sem pular etapas',
  lead: 'Como negociar, conferir, assinar e registrar, até o imóvel ser seu de verdade.',
  icones: [['contrato', 'Proposta'], ['check', 'Conferência'], ['chave', 'Chaves']],
  faixa: 'Aqui o comprador assina papéis, transfere valores altos e assume prazos, muitas vezes pela primeira vez. Quase todo problema grave começa quando alguém pula uma etapa.',
  dest: [['contrato', 'Proponha com limite', 'Preço, prazo e condições por escrito'], ['check', 'Confira antes de pagar', 'Matrícula, dívidas e vendedor'], ['museu', 'Registre', 'Só o registro muda o dono']],
  linhas: [
    [{ sec: 'A proposta abre a conversa', p: ['Defina o seu limite antes de negociar, não durante. Não existe desconto padrão: depende do tempo de anúncio, da pressa do vendedor e do preço de imóveis parecidos.', 'Proposta assinada compromete, a não ser que o próprio texto diga o contrário [1]. Escreva o prazo e as condições, como a aprovação do crédito.'] }, { html: 'regua' }],
    [{ sec: 'Confira antes de pagar o sinal', lista: ['<b>Matrícula atualizada:</b> dono, financiamento em aberto e penhoras.', '<b>IPTU e condomínio:</b> certidão e declaração de quitação.', '<b>Atas e convenção:</b> obras aprovadas e regras de uso.', '<b>Quem vende:</b> identidade, estado civil e poder para assinar.', '<b>Corretor:</b> se o CRECI está ativo.'] },
     { card: 'Sinais de alerta', alerta: true, lista: ['Preço muito abaixo dos vizinhos.', 'Pressa para receber antes do contrato.', 'Conta em nome de outra pessoa.', 'Matrícula antiga ou só em foto.', 'Pedido para declarar um valor menor.'] }],
    [{ tempo: 'Quando o imóvel passa a ser seu', itens: [['Contrato', 'Preço, prazos, condições e o que acontece com o sinal.'], ['ITBI', 'O imposto, pago à prefeitura.'], ['Escritura', 'Ou o contrato do banco.'], ['Registro', 'Na matrícula. Agora o dono é você.'], ['Chaves', 'Vistoria, contas no seu nome e documentos guardados.']] }],
    { aviso: ['Quem não registra não é dono.', 'Assinar, pagar e receber as chaves não transfere a propriedade. Pela lei, isso só acontece com o registro na matrícula [1]. Até lá, uma dívida do vendedor ainda pode alcançar o imóvel.'] },
    [{ sec: 'Se for para alugar', p: ['Compare o retorno que sobra, não o do anúncio. Um aluguel que promete 6,2% ao ano pode render 4,2% depois de um mês vazio, administração, manutenção e custos da compra. Exemplo hipotético, antes do imposto de renda.'] },
     { sec: 'Se for para temporada', p: ['Leia a convenção. Em maio de 2026, o STJ decidiu que estadias curtas em prédio residencial exigem o aval de dois terços dos condôminos [2]. O tema voltará a julgamento, com efeito para todo o país [3]. Confira antes de comprar.'] }]
  ],
  fontes: [['Código Civil, arts. 427 e 1.245.', 'https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm'], ['STJ. Estadia de curta duração, 7 maio 2026.', 'https://www.stj.jus.br/sites/portalp/Paginas/Comunicacao/Noticias/2026/07052026-Oferta-de-imovel-em-plataformas-como-Airbnb-exige-aprovacao-do-condominio--define-Segunda-Secao.aspx'], ['STJ. Tema 1.443, 17 set. 2026.', 'https://www.stj.jus.br/sites/portalp/Paginas/Comunicacao/Noticias/2026/17092026-Airbnb-afetacao-de-repetitivo-sobre-locacao-de-curta-temporada-em-condominios-suspende-processos-em-todo-o-pais.aspx']],
  nota: AVISO
},

visita: {
  slug: 'antes-da-visita', tema: 'comprador', nome: 'Antes da visita', cta: 'visita',
  foto: drive('15h0O4xpSXoXxGA3eyFFRT3uHvfU0MLAp'), credito: 'Imagem ilustrativa: Amaré Arpoador', foco: '22% 50%',
  titulo: 'Antes da visita', sub: 'Um encontro que vale o tempo dos dois',
  lead: 'Um guia rápido para chegar à visita certa, na hora certa e bem preparado.',
  icones: [['coracao', 'Intenção'], ['calculadora', 'Preparo'], ['calendario', 'Hora marcada']],
  faixa: 'Você não precisa ter certeza do imóvel. Precisa ter certeza da intenção.',
  dest: [['coracao', 'Sinceridade', 'Contar em que momento você está'], ['calculadora', 'Números prontos', 'A análise feita antes da visita'], ['calendario', 'Presença confirmada', 'Ou um aviso, se os planos mudarem']],
  linhas: [
    [{ trio: 'Seis passos antes de visitar', num: true, itens: [['Seja sincero com você', 'Quero comprar ou estou só olhando? As duas respostas são boas.'], ['Converse em casa', 'Combine antes o bairro, o tamanho e o prazo.'], ['Saiba quanto tem', 'Some o dinheiro guardado e o FGTS. Separe a reserva.'], ['Faça a análise no site', 'Veja o valor do imóvel e a parcela dentro do seu perfil de compra.'], ['Conheça pela ficha', 'Fotos, preço, custos e simulação. Escolha até três imóveis.'], ['Marque e apareça', 'Confirme a presença. Se os planos mudarem, um aviso já basta.']] }],
    [{ html: 'momentos' }],
    [{ sec: 'Quem está do outro lado', p: ['Muitos corretores trabalham sem salário fixo [1] e, em regra, só recebem quando o negócio acontece [2]. Cada clique no anúncio tem um custo, e cada visita pede preparo: combinar a chave, rever os dados e ir até o imóvel.', 'Muitas imobiliárias também seguem uma fila. Quem atende um curioso volta para o fim dela e pode perder a vez para quem queria comprar. Uma frase na entrada resolve: <b>“Hoje vim só conhecer”</b>.'] }, { html: 'vez' }],
    [{ card: 'O que me ajuda', lista: ['Saber em que momento você está.', 'Receber a sua análise antes da visita.', 'Ter a sua confirmação, ou um aviso.', 'Saber se outro corretor já atende você.'] },
     { card: 'O que você recebe', lista: ['Todas as informações, boas ou ruins.', 'Análise gratuita, sem cadastro.', 'Preço, custos e simulação à vista no site.', 'Visita com hora marcada e sem pressa.'] }],
    { aviso: ['No site, a curiosidade é sempre bem-vinda.', 'Olhe os imóveis, compare preços e simule na hora que quiser. Quando a intenção de comprar for real, me chame: vamos conversar com calma, com os seus números na mesa.'] }
  ],
  fontes: [['Lei 6.530/1978, art. 6º: corretor associado.', 'https://www2.camara.leg.br/legin/fed/lei/1970-1979/lei-6530-12-maio-1978-365766-normaatualizada-pl.html'], ['Código Civil, art. 725: quando a comissão é devida.', 'https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm']],
  nota: 'Há corretores contratados com salário, e cada imobiliária define a sua ordem de atendimento. Material educativo.'
}
};
