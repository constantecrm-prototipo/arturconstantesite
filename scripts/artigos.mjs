// Textos do canal Educação Imobiliária (arturconstante.com/artigos/).
// Cada bloco abaixo vira uma página própria: /artigos/<slug>/
// O desenho das páginas fica em artigos-layout.mjs. As fotos ficam em scripts/capas/ (ou link do Drive).
//
// linhas: cada linha da página tem um ou dois quadros, lado a lado:
//   {sec:'Título', p:['parágrafos'], lista:['itens com ✓'], passos:[['Passo','Texto']]}
//   {tabela:'Título', cab:['Coluna'], linhas:[['célula']], nota:'observação'}
//   {card:'RÓTULO', grande:'10%', texto:'...', visual:'nome do gráfico', itens:[['icone','Título','Texto']]}

const drive = id => `https://lh3.googleusercontent.com/d/${id}=w1600`;

export const TEMAS = [
  { id: 'comprador', nome: 'Jornada do comprador', texto: 'Do primeiro cálculo às chaves: cinco temas, na ordem em que eles aparecem na compra, e um guia rápido para a visita.' },
  { id: 'guias', nome: 'Compra na planta e investimento', texto: 'Como funciona o pagamento na planta e como calcular o retorno de um imóvel.' },
  { id: 'temporada', nome: 'Locação por temporada', texto: 'As regiões com maior procura por estadias curtas e o que move a demanda em cada uma.' },
  { id: 'centro', nome: 'Centro do Rio', texto: 'O que está mudando na região e o que isso significa para quem mora ou investe.' }
];

export const ARTIGOS = {

// ===================== GUIAS =====================
planta: {
  slug: 'compra-na-planta', tema: 'guias', nome: 'Compra na planta', cta: 'planta',
  foto: drive('1bb5g54hDdu715_FJgAsHxWZMZ8Dc16Nv'), credito: 'Imagem ilustrativa: Soul Rio Nossa Senhora de Fátima 63, Centro', foco: '50% 45%',
  titulo: 'Compra na planta: do sinal até as chaves',
  lead: 'Comprar na planta é comprar um imóvel que ainda vai ser construído. A grande diferença é o tempo: em vez de ter a entrada toda de uma vez, você divide o pagamento em três etapas.',
  icones: [['contrato', 'Sinal'], ['obra', 'Obra'], ['chave', 'Chaves']],
  faixa: 'Você não precisa ter a entrada toda de uma vez. Ela é dividida enquanto o prédio é construído, e o restante só é financiado quando o imóvel fica pronto.',
  dest: [['contrato', '10% de sinal', 'Reserva a unidade para você'], ['calendario', '20% durante a obra', 'Fluxo de pagamento a combinar'], ['banco', '70% nas chaves', 'Financiados no banco']],
  linhas: [
    [{ sec: 'As três etapas do pagamento', passos: [
        ['Sinal de 10%', 'Pago na assinatura do contrato. É o que reserva a unidade para você.'],
        ['20% durante a obra', 'Pagos direto à construtora até a entrega, com fluxo de pagamento a combinar. Dá para ter mensais menores com parcelas intermediárias, como no 13º ou quando entrar um bônus.'],
        ['70% nas chaves', 'Com o imóvel pronto, você financia o saldo no banco. Também pode usar o FGTS, se tiver direito, ou quitar com recursos próprios.']] },
     { card: 'Regra de referência', antes: 'até as chaves', grande: '30%', texto: 'do valor do imóvel: 10% no sinal e 20% durante a obra. Os outros 70% ficam para a entrega.', visual: 'rosca' }],
    [{ tabelaPlanta: [300000, 500000, 700000, 900000], tabela: 'Exemplos de compra na planta' },
     { sec: 'Seus direitos no contrato', lista: [
        '<b>Arrependimento:</b> se você assinar no estande de vendas ou fora da sede da empresa, tem 7 dias para desistir e receber tudo de volta.',
        '<b>Atraso na entrega:</b> o contrato pode prever uma tolerância de até 180 dias.',
        '<b>Desistência depois desse prazo:</b> a empresa pode reter até 25% do que você pagou, ou até 50% se a obra tiver patrimônio de afetação.'] }],
    [{ sec: 'O que é o INCC', p: ['É o índice que mede a variação do custo da construção. Até as chaves, as parcelas e o saldo costumam ser corrigidos por ele. Na prática, o valor final em reais fica maior que o do contrato, então vale guardar uma margem.'] },
     { sec: 'Pense nas chaves desde o início', p: ['O banco só analisa o seu crédito quando o imóvel fica pronto. Por isso, antes de assinar, confira se a sua renda comporta o financiamento dos 70%. Se não comportar, dá para pagar uma parte maior durante a obra e chegar às chaves com um saldo menor.'] }]
  ],
  nota: 'Conteúdo informativo, com valores estimados. As condições finais dependem do banco, da construtora e do contrato. Este guia não substitui a orientação de um advogado.'
},

analise: {
  slug: 'como-analisar-imovel-para-temporada', tema: 'guias', nome: 'Como analisar', cta: 'temporada',
  foto: '/assets/artigos/analise.jpg', foco: '50% 50%',
  titulo: 'Como analisar um imóvel para locação por temporada',
  lead: 'Para investir em um imóvel destinado à locação por temporada, é fundamental realizar uma análise financeira antes da compra para entender se o negócio realmente será rentável.',
  icones: [['moedas', 'Investimento'], ['calendario', 'Ocupação'], ['grafico', 'Retorno']],
  faixa: 'A compra faz sentido quando a rentabilidade projetada compensa o capital investido, os custos operacionais e os riscos da atividade, oferecendo um retorno competitivo em relação a outras alternativas de investimento.',
  dest: [['moedas', 'Investimento total', 'Aquisição, impostos, cartório, reforma e mobília'], ['calculadora', 'Lucro operacional', 'Faturamento menos todas as despesas'], ['barras', 'Três cenários', 'Pessimista, realista e otimista']],
  linhas: [
    [{ sec: '1. Investimento total', p: ['O primeiro passo é calcular o Investimento Total, considerando não apenas o valor de aquisição do imóvel, mas também ITBI, escritura, registro, reformas, mobília, decoração e demais custos de preparação para hospedagem.'] },
     { card: 'A conta principal', visual: 'conta' }],
    [{ sec: '2. Diária média, ocupação e faturamento', p: ['Em seguida, é necessário estimar a <b>Diária Média (ADR)</b>, que representa o valor médio cobrado por noite, e a <b>Taxa de Ocupação</b>, que indica o percentual de noites em que o imóvel permanece alugado. Com esses dois indicadores, é possível projetar o <b>Faturamento Bruto</b>, ou seja, a receita gerada pelas reservas antes dos descontos.'] },
     { sec: '3. Despesas e lucro operacional', p: ['Desse faturamento, devem ser descontadas todas as despesas operacionais, como condomínio, IPTU, energia, água, internet, limpeza, manutenção, taxas das plataformas, administração e impostos. O resultado é o <b>Lucro Operacional</b>, que permite avaliar quanto o imóvel efetivamente gera antes dos custos de financiamento.'] }],
    [{ tabela: '4. Indicadores de viabilidade', cab: ['Indicador', 'O que mostra'], linhas: [
        ['Yield', 'Percentual de rentabilidade anual em relação ao investimento total.'],
        ['ROI (Return on Investment)', 'Retorno obtido sobre o capital investido.'],
        ['Payback', 'Tempo necessário para recuperar o investimento inicial.'],
        ['Break-even', 'Ponto de equilíbrio, que indica a ocupação mínima necessária para cobrir os custos.'],
        ['Cap Rate', 'Rentabilidade operacional anual em relação ao valor do imóvel.'],
        ['Cash on Cash (CoC)', 'Retorno anual sobre o capital próprio investido, especialmente importante em compras financiadas.'],
        ['RevPAR', 'Receita média por noite disponível, considerando inclusive os períodos em que o imóvel fica desocupado.']] },
     { sec: '5. Três cenários', p: ['Por fim, é indispensável elaborar três projeções: cenário <b>pessimista</b>, <b>realista</b> e <b>otimista</b>, considerando variações na diária média e na taxa de ocupação. Isso permite avaliar os riscos e entender como o investimento se comporta em diferentes períodos do ano.'], visual: 'cenarios' }]
  ]
},

// ===================== LOCAÇÃO POR TEMPORADA =====================
centro: {
  slug: 'investir-no-centro-do-rio', tema: 'temporada', nome: 'Centro', cta: 'temporada',
  foto: '/assets/artigos/centro.jpg', foco: '62% 50%',
  titulo: 'O Centro voltou a pulsar — e o investidor chegou antes',
  lead: 'Durante décadas, o Centro foi sinônimo de escritório que esvazia às seis da tarde. Essa história está sendo reescrita: hoje a região mistura moradia, cultura, gastronomia e turismo, e quem compra agora entra no começo da curva.',
  icones: [['casa', 'Moradia'], ['mascara', 'Cultura'], ['mala', 'Turismo']],
  faixa: 'Quem compra durante a transformação costuma capturar a valorização que quem chega depois só paga.',
  dest: [['predio', 'Reviver Centro', 'Programa municipal que incentiva a conversão de prédios comerciais em residenciais'], ['trem', 'Mobilidade', 'Metrô, VLT, barcas e o Santos Dumont a poucos minutos'], ['moedas', 'Ticket de entrada', 'Metro quadrado ainda abaixo das regiões nobres da cidade']],
  linhas: [
    [{ sec: 'Uma região em plena transformação', p: [
        'Com o Reviver Centro, a Prefeitura passou a estimular retrofits e novos empreendimentos residenciais em áreas que antes eram quase só comerciais. O resultado é visível: lançamentos de studios e compactos, prédios históricos ganhando nova vida e ruas que voltam a ter movimento depois do expediente.',
        'A revitalização da Zona Portuária completou o cenário. O Boulevard Olímpico, o Museu do Amanhã e o Museu de Arte do Rio transformaram a orla da Baía de Guanabara em um dos passeios mais fotografados da cidade.'] },
     { card: 'Quem se hospeda no Centro', itens: [['mala', 'Turista'], ['pasta', 'Viajante corporativo'], ['livro', 'Estudante'], ['ingresso', 'Quem vem para eventos']] }],
    [{ sec: 'Por que o hóspede escolhe o Centro', lista: [
        'Cultura a pé: Theatro Municipal, Biblioteca Nacional, CCBB, Confeitaria Colombo, Arcos da Lapa e Pedra do Sal.',
        'Vida noturna da Lapa e roteiros de samba que atraem turistas o ano inteiro.',
        'Turismo de negócios, congressos e eventos: o Centro concentra sedes de empresas, órgãos públicos e tribunais.',
        'Carnaval com o Sambódromo e os blocos mais tradicionais a poucos minutos.',
        'Chegada fácil: aeroporto Santos Dumont, rodoviária, metrô e VLT ligando tudo.'] },
     { sec: 'O que isso significa para quem investe', p: ['A combinação de preço de entrada mais acessível com demanda variada — turista, viajante corporativo, estudante e quem vem para eventos — é o que faz o Centro se destacar na locação por temporada. Unidades compactas e bem decoradas, com gestão profissional, tendem a ter boa ocupação e giro constante.'] }]
  ]
},

zonasul: {
  slug: 'investir-na-zona-sul', tema: 'temporada', nome: 'Zona Sul', cta: 'temporada',
  foto: '/assets/artigos/zonasul.jpg', foco: '34% 50%',
  titulo: 'Zona Sul: o cartão-postal que nunca sai de temporada',
  lead: 'Copacabana, Ipanema e Leblon são, para boa parte do mundo, a própria imagem do Rio de Janeiro. É exatamente essa fama global que mantém a procura por hospedagem alta em qualquer época do ano.',
  icones: [['sol', 'Praia'], ['globo', 'Turismo'], ['casa', 'Patrimônio']],
  faixa: 'Na Zona Sul, a vista e a praia viram diária. E diária boa vira patrimônio.',
  dest: [['globo', 'Demanda global', 'Destino desejado por turistas do Brasil e do exterior'], ['moedas', 'Diárias fortes', 'Localização de praia sustenta valores acima da média'], ['troca', 'Liquidez', 'Imóveis historicamente procurados para compra e revenda']],
  linhas: [
    [{ sec: 'O endereço que o turista já conhece', p: ['Ninguém precisa explicar onde fica Copacabana. O calçadão, o pôr do sol no Arpoador, o Morro Dois Irmãos visto de Ipanema e a atmosfera charmosa do Leblon fazem da Zona Sul a primeira escolha de quem visita a cidade — e a primeira busca nos aplicativos de hospedagem.'] },
     { card: 'Os picos do calendário', visual: 'calendario' }],
    [{ sec: 'Um calendário cheio de picos', lista: [
        'Réveillon de Copacabana, uma das maiores festas de Ano-Novo do planeta.',
        'Carnaval, com blocos de rua espalhados por todos os bairros da orla.',
        'Verão, férias escolares e feriados prolongados com praias lotadas.',
        'Shows, eventos esportivos e congressos que trazem visitantes o ano inteiro.'] },
     { sec: 'Por que é uma aposta sólida', p: ['Além da demanda turística constante, a Zona Sul tem metrô ligando os bairros, comércio e gastronomia de alto padrão e uma das infraestruturas mais completas da cidade. Para o investidor, isso significa diárias consistentes e um ativo com liquidez histórica — fácil de alugar e fácil de vender.'] }]
  ]
},

barra: {
  slug: 'investir-na-barra-da-tijuca', tema: 'temporada', nome: 'Barra da Tijuca', cta: 'temporada',
  foto: '/assets/artigos/barra.jpg', foco: '50% 50%',
  titulo: 'Barra da Tijuca: espaço, lazer e grandes eventos',
  lead: 'Com uma das maiores orlas da cidade, condomínios completos e o legado olímpico, a Barra da Tijuca virou o endereço preferido de famílias, grupos e de quem vem ao Rio para os grandes eventos.',
  icones: [['familia', 'Espaço'], ['sol', 'Lazer'], ['ingresso', 'Eventos']],
  faixa: 'Na Barra, cada metro quadrado a mais é mais um hóspede — e mais receita por diária.',
  dest: [['ingresso', 'Grandes eventos', 'Parque Olímpico, Riocentro e região dos maiores festivais'], ['familia', 'Mais hóspedes', 'Unidades amplas comportam famílias e grupos'], ['predio', 'Infraestrutura', 'Condomínios com lazer, segurança e serviços']],
  linhas: [
    [{ sec: 'Uma cidade dentro da cidade', p: ['Praias extensas, lagoas, shoppings, restaurantes e condomínios com piscina, academia e segurança. A Barra oferece ao hóspede uma experiência confortável e completa — o tipo de estadia que famílias e grupos procuram e pela qual estão dispostos a pagar.'] },
     { card: 'Mais espaço, mais hóspedes', visual: 'capacidade' }],
    [{ sec: 'O motor dos grandes eventos', lista: [
        'O Parque Olímpico e a Cidade do Rock recebem alguns dos maiores festivais e shows do país.',
        'O Riocentro concentra feiras, congressos e eventos corporativos.',
        'Praias como a da Barra e a da Reserva atraem surfistas e turistas no verão.',
        'Acesso por metrô (Jardim Oceânico) e BRT conecta a região ao restante da cidade.'] },
     { sec: 'Por que funciona para a locação por temporada', p: ['Como a receita de temporada cresce com a capacidade de hóspedes, os apartamentos mais amplos da Barra têm uma vantagem natural: comportam grupos maiores e cobram diárias mais altas. Em datas de grandes eventos, a procura por hospedagem perto do Parque Olímpico costuma disparar.'] }]
  ]
},

// ===================== CENTRO DO RIO =====================
mercado: {
  slug: 'mercado-imobiliario-do-centro', tema: 'centro', nome: 'O mercado', cta: 'centro',
  foto: drive('1WiL4-W3pRQLFwA9IGky47-mAvUQ4cNTX'), credito: 'Imagem ilustrativa: Ciata Residencial, Santo Cristo', foco: '62% 50%',
  titulo: 'O mercado imobiliário do Centro: onde está a oportunidade',
  lead: 'O Centro reúne o que o investidor procura em um só lugar: preço de entrada ainda abaixo das regiões nobres, demanda variada por moradia e hospedagem e um ciclo de transformação urbana que está só começando.',
  icones: [['moedas', 'Preço'], ['familia', 'Demanda'], ['grafico', 'Valorização']],
  faixa: 'Demanda variada é segurança: quando um público diminui, outro ocupa o espaço.',
  dest: [['moedas', 'Entrada acessível', 'Metro quadrado abaixo de Zona Sul e Barra da Tijuca'], ['familia', 'Demanda diversa', 'Moradores, estudantes, executivos e turistas'], ['caminhos', 'Várias estratégias', 'Renda mensal, temporada, coliving ou valorização']],
  linhas: [
    [{ sec: 'Por que o mercado do Centro chama atenção', p: [
        'Durante anos, o Centro foi visto apenas como região comercial. Com o incentivo à moradia, a revitalização da Zona Portuária e a chegada de novos empreendimentos, o bairro passou a ser disputado também por quem quer morar e por quem quer investir. Essa mudança de perfil é o que costuma anteceder os ciclos de valorização.',
        'Ao mesmo tempo, o preço do metro quadrado ainda está abaixo de bairros consolidados como a Zona Sul e a Barra da Tijuca. É essa diferença que cria espaço para ganho: quem compra antes da região se consolidar captura parte da valorização.'] },
     { card: 'Quem procura imóvel no Centro', itens: [
        ['pasta', 'Profissionais', 'que trabalham na região e querem morar perto, sem depender de carro.'],
        ['livro', 'Estudantes e jovens', 'que buscam unidades compactas e bem localizadas.'],
        ['mala', 'Executivos e servidores', 'em viagem, que precisam ficar perto de empresas, tribunais e órgãos públicos.'],
        ['mascara', 'Turistas', 'atraídos pela cultura, pela boemia da Lapa e pelos grandes eventos.']] }],
    [{ tabela: 'Estratégias de investimento', cab: ['Estratégia', 'Como funciona'], linhas: [
        ['Locação tradicional', 'Renda mensal estável com contrato de longo prazo.'],
        ['Locação por temporada', 'Diárias que aproveitam turismo, eventos e viagens a trabalho.'],
        ['Coliving', 'Unidades pensadas para compartilhar áreas comuns, com alta ocupação.'],
        ['Valorização', 'Compra na planta ou durante a transformação, para revenda futura.']] },
     { sec: 'O que observar antes de comprar', p: [
        'Como em qualquer região, a escolha certa faz diferença: a rua e o entorno imediato, a distância das estações de metrô e VLT, o valor do condomínio, a qualidade do projeto e a reputação da construtora. Para quem pensa em temporada, também vale considerar a gestão profissional da unidade.',
        'Na seção <a href="/#oportunidades">Oportunidades</a>, cada imóvel traz simulação de financiamento, custos de aquisição e perspectiva de retorno. Se preferir, eu faço essa análise com você.'] }]
  ]
},

empreendimentos: {
  slug: 'novos-empreendimentos-no-centro', tema: 'centro', nome: 'Novos empreendimentos', cta: 'centro',
  foto: drive('1ZP_0dHqMogXx_1SrW1VqdVkGoBDJ0d6i'), credito: 'Imagem ilustrativa: Farol da Guanabara, Santo Cristo', foco: '50% 92%',
  titulo: 'Novos empreendimentos: o Centro em plena reconstrução',
  lead: 'Prédios comerciais sendo convertidos em residenciais, retrofits de edifícios históricos e lançamentos de studios e compactos: o Centro vive o maior ciclo de transformação imobiliária das últimas décadas.',
  icones: [['troca', 'Conversão'], ['predio', 'Retrofit'], ['obra', 'Lançamentos']],
  faixa: 'Os maiores ganhos costumam ficar com quem compra durante a transformação, não depois dela.',
  dest: [['casa', 'Reviver Centro', 'Programa municipal de incentivo à moradia na região'], ['predio', 'Retrofit', 'Edifícios antigos reinventados com padrão atual'], ['cama', 'Compactos', 'Studios e unidades pensadas para morar e alugar']],
  linhas: [
    [{ sec: 'O que está mudando', p: [
        'Com o programa Reviver Centro, a Prefeitura passou a incentivar a ocupação residencial de uma região que, por muito tempo, esvaziava depois do expediente. Mudanças urbanísticas e benefícios para quem investe na área abriram espaço para conversões de uso, retrofits e novos projetos.',
        'Na região portuária, a revitalização do Porto Maravilha também trouxe novos edifícios residenciais e comerciais, ampliando a oferta em um entorno já renovado.'] },
     { card: 'De comercial a residencial', visual: 'retrofit' }],
    [{ sec: 'Por que olhar para os lançamentos agora', lista: [
        'Entrada durante a transformação, antes da valorização se consolidar.',
        'Plantas compactas e funcionais, alinhadas à demanda por locação tradicional, temporada e coliving.',
        'Condições de pagamento facilitadas direto com as construtoras em muitos lançamentos.',
        'Ticket de entrada ainda abaixo de bairros como Zona Sul e Barra da Tijuca.'] },
     { sec: 'Onde ver os empreendimentos', p: ['Na seção <a href="/#oportunidades">Oportunidades</a> você encontra os empreendimentos que selecionei na região, com simulação de financiamento, custos de aquisição e perspectiva de retorno em short stay para cada um.'] }]
  ]
},

mobilidade: {
  slug: 'mobilidade-no-centro', tema: 'centro', nome: 'Mobilidade', cta: 'centro',
  foto: drive('1hE84mupPvfqvboFGAKPXRCWf2GGyRJQB'), credito: 'Imagem ilustrativa: Saudosa Praça Onze Residencial, Centro', foco: '30% 60%',
  titulo: 'Mobilidade: o ponto mais conectado da cidade',
  lead: 'No Centro, quase tudo chega ou passa por ali. Metrô, VLT, trens, barcas, BRT e um aeroporto a poucos minutos fazem da região o principal nó de transporte do Rio — e isso pesa na decisão de quem mora, trabalha ou se hospeda.',
  icones: [['trem', 'Metrô e VLT'], ['barco', 'Barcas'], ['aviao', 'Aeroporto']],
  faixa: 'Para o hóspede, mobilidade é tempo livre. Para o investidor, é demanda.',
  dest: [['trem', 'Metrô e VLT', 'Estações e linhas cobrindo os principais pontos do bairro'], ['aviao', 'Santos Dumont', 'Aeroporto dentro do Centro, ligado pelo VLT'], ['pe', 'Sem carro', 'Vida prática a pé ou de transporte público']],
  linhas: [
    [{ tabela: 'Todos os modais em um só bairro', cab: ['Modal', 'O que conecta'], linhas: [
        ['Metrô', 'Estações como Carioca, Uruguaiana, Cinelândia, Presidente Vargas e Central ligam o Centro à Zona Sul, à Tijuca e à Barra.'],
        ['VLT Carioca', 'Conecta Rodoviária, Central do Brasil, Praça Mauá, Praça XV e o Aeroporto Santos Dumont.'],
        ['Trens', 'A Central do Brasil é o ponto de partida da malha ferroviária metropolitana.'],
        ['Barcas', 'Da Praça XV saem as travessias para Niterói e Paquetá.'],
        ['BRT', 'O corredor Transbrasil chega à região pelo terminal Gentileza.']] },
     { card: 'No mesmo bairro', grande: '5', depois: 'modais', texto: 'de transporte público, além do Aeroporto Santos Dumont.', visual: 'linhas' }],
    [{ sec: 'O que isso significa para o investimento', p: ['Quem compra no Centro oferece ao morador e ao hóspede algo cada vez mais valorizado: viver sem depender de carro. Isso reduz a importância da vaga de garagem, amplia o público interessado — de estudantes a executivos em viagem — e sustenta a procura tanto na locação tradicional quanto na temporada.'] },
     { sec: 'Quem chega pelo Santos Dumont', p: ['A chegada pelo Santos Dumont, a poucos minutos de VLT, é um diferencial especialmente forte para o viajante corporativo, que valoriza estar perto de reuniões, tribunais, órgãos públicos e sedes de empresas.'] }]
  ]
},

cultura: {
  slug: 'cultura-no-centro', tema: 'centro', nome: 'Cultura', cta: 'centro',
  foto: '/assets/artigos/cultura.jpg', foco: '50% 45%',
  titulo: 'Cultura: o maior acervo da cidade, a poucos passos',
  lead: 'Nenhum outro bairro do Rio concentra tantos museus, teatros, centros culturais e patrimônio histórico. No Centro, a agenda cultural não é programa de fim de semana — é o cotidiano.',
  icones: [['museu', 'Museus'], ['mascara', 'Teatros'], ['musica', 'Samba']],
  faixa: 'Onde a história valoriza o metro quadrado.',
  dest: [['museu', 'Museus', 'Do Museu do Amanhã ao Museu Nacional de Belas Artes'], ['predio', 'Patrimônio', 'Séculos de história em ruas, igrejas e praças'], ['musica', 'Agenda viva', 'Exposições, shows, samba e Carnaval o ano inteiro']],
  linhas: [
    [{ sec: 'Um roteiro inteiro sem sair do bairro', lista: [
        'Theatro Municipal, Biblioteca Nacional e Museu Nacional de Belas Artes, na Cinelândia.',
        'Centro Cultural Banco do Brasil, Paço Imperial e Praça XV, no coração histórico.',
        'Museu do Amanhã, Museu de Arte do Rio e AquaRio, na região portuária revitalizada.',
        'Real Gabinete Português de Leitura e Confeitaria Colombo, entre os cenários mais fotografados da cidade.',
        'Arcos da Lapa, Escadaria Selarón e Pedra do Sal, berços da boemia e do samba carioca.'] },
     { card: 'Cultura a pé', visual: 'arcos', texto: 'Cinelândia, coração histórico, região portuária e Lapa: um roteiro inteiro sem sair do bairro.' }],
    [{ sec: 'Cultura que vira demanda', p: ['Esse patrimônio atrai turistas brasileiros e estrangeiros durante todo o ano, não apenas na alta temporada. Exposições, espetáculos, rodas de samba e o Carnaval — com o Sambódromo e os blocos mais tradicionais por perto — mantêm o fluxo de visitantes constante.'] },
     { sec: 'O diferencial para quem investe', p: ['Para quem investe, isso se traduz em um diferencial que não se replica: um imóvel cercado de atrações a pé tende a ser mais procurado, mais bem avaliado pelos hóspedes e mais resiliente ao longo do tempo.'] }]
  ]
}
};
