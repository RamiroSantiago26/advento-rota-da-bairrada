/*
  CONTEÚDOS DO CALENDÁRIO — Bolachas do Advento · Rota da Bairrada
  ------------------------------------------------------------------
  Para alterar um dia, edita o texto entre aspas e grava (Commit).
  O site atualiza-se cerca de 1 minuto depois.
  Se um texto tiver uma aspa simples ('), escreve \' .

  Campos de cada dia:
    dia        número do dia (1 a 25)
    titulo     título da janela
    carta      frase «Querido Pai Natal, …»
    bolacha    forma da bolacha: arvore, copo, bicicleta, garrafa, leitao
               (ou o nome de outra imagem na pasta img/, ex.: bolacha-25)
    tipo       normal | postal | motivos | adivinha | brinde
    local      etiqueta com o pin (concelho / instituição). Vazio = sem etiqueta
    fotos      nomes das imagens na pasta photos/, SEM extensão
               (aceita .jpg, .jpeg, .png ou .webp). Várias = vão alternando.
               Vazio = mostra a bolacha do dia.
    legenda    texto da etiqueta branca sobre a fotografia
    info       texto extra (curiosidade, descrição…). Opcional
    infoTitulo título curto antes do texto extra. Opcional
    motivos    lista de motivos (tipo motivos)
    pergunta / opcoes / resposta   (tipo adivinha)
    ctas       botões: [{ texto: '…', link: 'https://…' }]. O 1.º é o principal.
*/

/* ESTATÍSTICAS (GoatCounter). Nome da conta, ex.: 'rotadabairrada'. Vazio = desligado. */
window.ESTATISTICAS = '';

const RB = 'https://www.rotadabairrada.pt/pt/';

window.DIAS = [
  { dia: 1, titulo: 'Postal da Bairrada', bolacha: 'arvore', tipo: 'normal',
    carta: 'Querido Pai Natal, este Natal, gostava que te demorasses um bocadinho mais por aqui. Há lugares que merecem ser descobertos sem pressa.',
    local: '', fotos: ['rota-da-bairrada-bolacha-advento-1-1', 'rota-da-bairrada-bolacha-advento-1-2'], legenda: 'Postal da Bairrada',
    ctas: [{ texto: 'Descobre mais sobre o território', link: RB + 'territorio' }] },

  { dia: 2, titulo: 'Sabores com história', bolacha: 'copo', tipo: 'normal',
    carta: 'Querido Pai Natal, quero que proves todos os meus sabores.',
    local: 'Anadia', fotos: ['rota-da-bairrada-bolacha-advento-2'], legenda: 'Os Amores da Curia',
    infoTitulo: 'Os Amores da Curia',
    info: 'São um doce tradicional da Bairrada, da Curia, no concelho de Anadia: pastéis estaladiços de massa folhada fina, recheados com doce de ovos-moles e polvilhados com açúcar pilé ou em pó.',
    ctas: [{ texto: 'Descobrir iguarias da região', link: RB + 'territorio' }] },

  { dia: 3, titulo: 'Uma experiência para oferecer', bolacha: 'presente', tipo: 'normal',
    carta: 'Querido Pai Natal, este Natal, podes colocar uma experiência da Rota da Bairrada no sapatinho de uma criança… Aqui também se pensa nos nossos pequenos exploradores!',
    local: 'Rota da Bairrada', fotos: ['rota-da-bairrada-bolacha-advento-3'], legenda: 'Bairrada para Exploradores',
    ctas: [{ texto: 'Reservar um Bairrada para Exploradores', link: RB + 'o-que-fazer/bairrada-para-exploradores' }] },

  { dia: 4, titulo: 'Uma ideia para explorar a natureza', bolacha: 'bicicleta', tipo: 'normal',
    carta: 'Querido Pai Natal, para o ano quero descobrir um trilho novo!',
    local: 'Oliveira do Bairro', fotos: ['rota-da-bairrada-bolacha-advento-4'], legenda: 'Rota das Cegonhas',
    infoTitulo: 'A Rota das Cegonhas',
    info: 'A Rota das Cegonhas (PR1) é um percurso pedestre circular em Oliveira do Bairro, na zona da Murta e do Vale do Cértima, focado na natureza e na observação de aves.',
    ctas: [{ texto: 'Descobrir esta rota', link: 'https://www.lab.trilhosecaminhadas.pt/pr1-rota-das-cegonhas-olb/' },
           { texto: 'Descobrir o município de Oliveira do Bairro', link: RB + 'show-municipio/oliveira-do-bairro' }] },

  { dia: 5, titulo: 'Há lugares que parecem mágicos', bolacha: 'arvore', tipo: 'motivos',
    carta: 'Querido Pai Natal, quero ver o sol a pôr-se num lago onde o tempo parece parar.',
    local: '', fotos: ['rota-da-bairrada-bolacha-advento-5'], legenda: 'Pateira de Fermentelos',
    infoTitulo: 'Três motivos para visitar a Pateira de Fermentelos',
    motivos: [
      'É o maior lago natural da Península Ibérica, mesmo aqui, no coração da Bairrada.',
      'Passeia-se nas tradicionais "bateiras", os barcos de madeira típicos da lagoa, por entre caniçais e salgueiros.',
      'É um santuário de natureza protegido pela Rede Natura 2000, onde vivem lontras, toupeiras-de-água e aves raras como o milhafre-preto.'
    ],
    ctas: [{ texto: 'Descobrir a Pateira de Fermentelos', link: RB + 'onde-ir/pateira-de-fermentelos' }] },

  { dia: 6, titulo: 'A Bairrada que talvez não conheças', bolacha: 'meia', tipo: 'adivinha',
    carta: 'Querido Pai Natal, para o próximo ano, quero visitar um lugar pela primeira vez.',
    local: '', fotos: ['rota-da-bairrada-bolacha-advento-6'], legenda: 'Palheiros da Tocha',
    pergunta: 'Consegues adivinhar onde estamos?',
    opcoes: ['Praia de São Jacinto (Aveiro)', 'Palheiros da Tocha (Cantanhede)', 'Praia da Vagueira (Vagos)'],
    resposta: 1,
    info: 'Estas casas de madeira eram os "palheiros" dos pescadores da arte xávega. Serviam para guardar as redes, salgar o peixe e dar abrigo durante a safra, de abril a outubro. Ao contrário de outras praias do litoral, a Tocha conservou até mais tarde o aspeto original destas construções, assentes em estacas à vista e inclinadas para fora. Hoje muitas foram recuperadas como casas de férias, sem perder a identidade da aldeia.',
    ctas: [{ texto: 'Descobrir os Palheiros da Tocha', link: RB + 'onde-ir/palheiros-da-tocha' }] },

  { dia: 7, titulo: 'Mais brindes com amigos', bolacha: 'garrafa', tipo: 'normal',
    carta: 'Querido Pai Natal, para o ano, quero fazer mais brindes com os meus amigos nos eventos da Bairrada!',
    local: 'Anadia · FVV', fotos: ['rota-da-bairrada-bolacha-advento-7'], legenda: 'Bares de espumante · FVV',
    infoTitulo: 'Feira da Vinha e do Vinho',
    info: 'Todos os anos, em junho, Anadia enche o Vale Santo e os espumantes da Bairrada estão lá para acompanhar. A feira nasceu em 2004, como animação do Euro 2004, e hoje junta produtores, mais de uma centena de expositores, concertos e milhares de pessoas a brindar.',
    ctas: [{ texto: 'Descobrir o município de Anadia', link: RB + 'show-municipio/anadia' }] },

  { dia: 8, titulo: 'Mais mergulhos no Atlântico!', bolacha: 'pai-natal', tipo: 'normal',
    carta: 'Querido Pai Natal, quero mergulhar mais vezes na Praia da Vagueira… mesmo quando a água estiver gelada! E fazer um brinde à beira-mar.',
    local: 'Vagos', fotos: ['rota-da-bairrada-bolacha-advento-8-1', 'rota-da-bairrada-bolacha-advento-8-2'], legenda: 'Praia da Vagueira',
    infoTitulo: 'Praia da Vagueira',
    info: 'É a praia mais popular da região e distingue-se pela pesca com Arte-Xávega: os barcos atravessam a rebentação para lançar as redes, que depois são puxadas para a areia por bois ou tratores, e quem está a ver pode dar uma ajuda. Se o tempo e a maré deixarem, o peixe acabado de chegar vai direto para o mercado e para os restaurantes. No verão, temos um espaço onde podes comprar produtos da região.',
    ctas: [{ texto: 'Descobrir a Praia da Vagueira', link: RB + 'onde-ir/praia-da-vagueira' },
           { texto: 'Descobrir o município de Vagos', link: RB + 'show-municipio/vagos' }] },

  { dia: 9, titulo: 'Mais desculpas para reunir à mesa!', bolacha: 'leitao', tipo: 'normal',
    carta: 'Querido Pai Natal, quero mais almoços demorados, mesas cheias e leitão da Bairrada!',
    local: '', fotos: ['rota-da-bairrada-bolacha-advento-9'], legenda: 'Leitão da Bairrada',
    infoTitulo: 'O Leitão da Bairrada',
    info: 'Ganhou fama a partir da segunda metade do século XIX, com a chegada do comboio e das primeiras casas dedicadas ao leitão ao longo das estradas. Assa devagar, num espeto, em forno a lenha, e vai sendo pincelado com o próprio molho até a pele ficar estaladiça. Na Mealhada é uma das «4 Maravilhas da Mesa», a par da água, do pão e do vinho.',
    ctas: [{ texto: 'Descobrir onde comer', link: RB + 'onde-comer' }] },

  { dia: 10, titulo: 'Mais finais de tarde assim!', bolacha: 'pinheiro', tipo: 'normal',
    carta: 'Querido Pai Natal, quero mais finais de tarde entre vinhas, com tempo para apreciar a paisagem.',
    local: '', fotos: ['rota-da-bairrada-bolacha-advento-10'], legenda: 'Experiências na vinha',
    infoTitulo: 'Experiências na vinha',
    info: 'Há muitas formas de viver a vinha na Bairrada. Escolhe a tua e deixa a tarde acabar entre vinhas.',
    ctas: [{ texto: 'Reservar experiências na vinha', link: RB + 'o-que-fazer?category=experiencias-na-vinha' }] },

  { dia: 11, titulo: 'Conhecer mais adegas!', bolacha: 'garrafa', tipo: 'normal',
    carta: 'Querido Pai Natal, quero descobrir mais produtores, conhecer as suas histórias e provar coisas novas.',
    local: '', fotos: ['rota-da-bairrada-bolacha-advento-11'], legenda: 'Caves e adegas',
    infoTitulo: 'O primeiro espumante',
    info: 'O primeiro espumante da Bairrada nasceu em 1890, em Anadia, na Escola Prática de Viticultura, pelas mãos do engenheiro José Maria Tavares da Silva. A Bairrada é região demarcada desde 1979. Hoje a Rota da Bairrada reúne +40 caves, adegas e produtores associados nos quais podes provar espumantes da região.',
    ctas: [{ texto: 'Levar a Bairrada para casa', link: 'https://loja.rotadabairrada.pt/' }, { texto: 'Descobrir caves e adegas', link: RB + 'onde-ir?category=as-caves-e-adegas' }] },

  { dia: 12, titulo: 'Perder-me na natureza!', bolacha: 'pinheiro', tipo: 'normal',
    carta: 'Querido Pai Natal, quero mais passeios sem pressa e mais caminhos por descobrir.',
    local: 'Mealhada', fotos: ['rota-da-bairrada-bolacha-advento-12'], legenda: 'Mata Nacional do Buçaco',
    infoTitulo: 'Mata Nacional do Buçaco',
    info: 'Em 1628, os Carmelitas Descalços fundaram aqui o único «deserto» carmelita de Portugal e rodearam a mata com um muro de mais de 5 km. No século XVII, bulas papais proibiam a entrada de mulheres e ameaçavam de excomunhão quem fizesse mal às árvores. Em 2026, tornou-se a primeira Floresta Terapêutica certificada da Península Ibérica, uma de apenas quatro no mundo.',
    ctas: [{ texto: 'Descobrir o município da Mealhada', link: RB + 'show-municipio/mealhada' }] },

  { dia: 13, titulo: 'Que nunca faltem os doces!', bolacha: 'meia', tipo: 'normal',
    carta: 'Querido Pai Natal, quero continuar a encontrar espaço para mais uma sobremesa. Mesmo depois de uma grande refeição!',
    local: 'Mealhada', fotos: ['rota-da-bairrada-bolacha-advento-13'], legenda: 'Morgado do Bussaco',
    infoTitulo: 'Morgado do Bussaco',
    info: 'Camadas finas e estaladiças, intercaladas com doce de ovos e cobertas de nozes. É um doce da Mealhada e a sobremesa emblemática do Palace Hotel do Bussaco. E há mais para provar na região: a Barriga de Freira de Anadia, os Pastéis de Santa Clara de Coimbra e os Ovos Moles de Aveiro, o primeiro doce português a ser certificado.',
    ctas: [{ texto: 'Descobrir iguarias da região', link: RB + 'territorio' }] },

  { dia: 14, titulo: 'Mais festas e festivais!', bolacha: 'sino', tipo: 'normal',
    carta: 'Querido Pai Natal, quero uma agenda cheia de eventos, música, encontros e bons momentos na Bairrada!',
    local: 'Cantanhede', fotos: ['rota-da-bairrada-bolacha-advento-14'], legenda: 'Pink & White Spring Fest',
    infoTitulo: 'Pink & White Spring Fest',
    info: 'Em maio, os Paços do Concelho de Cantanhede enchem-se para receber a primavera com os melhores brancos, rosés e espumantes da região, com petiscos, masterclasses e música.',
    ctas: [{ texto: 'Descobrir o município de Cantanhede', link: RB + 'show-municipio/cantanhede' }] },

  { dia: 15, titulo: 'Mais escapadinhas!', bolacha: 'presente', tipo: 'normal',
    carta: 'Querido Pai Natal, quero trocar a rotina por mais fins de semana a descobrir a região.',
    local: '', fotos: ['rota-da-bairrada-bolacha-advento-15'], legenda: 'Onde ficar',
    infoTitulo: 'Bem-receber',
    info: 'Há +15 alojamentos associados da Rota da Bairrada para escolher. Em todos, a mesma maneira bairradina de receber: com tempo, à mesa e com vontade de te mostrar a região.',
    ctas: [{ texto: 'Descobrir onde ficar', link: RB + 'onde-ficar' }] },

  { dia: 16, titulo: 'Mais quilómetros bem passados!', bolacha: 'bicicleta', tipo: 'normal',
    carta: 'Querido Pai Natal, quero descobrir a Bairrada de buggy, ao meu ritmo e sem olhar tanto para o relógio.',
    local: '', fotos: ['rota-da-bairrada-bolacha-advento-16'], legenda: 'De buggy pela Bairrada',
    infoTitulo: 'StoryBuggies',
    info: 'Ao volante de um buggy todo-o-terreno, a partir de Vila Nova de Monsarros, descobres vinhas e termas da Bairrada, a Mata do Buçaco e os seus moinhos.',
    ctas: [{ texto: 'Reservar experiência', link: RB + 'onde-ir/storybuggies' }] },

  { dia: 17, titulo: 'Experimentar pinturas com vinho!', bolacha: 'copo', tipo: 'normal',
    carta: 'Querido Pai Natal, este ano podes oferecer uma prenda original, feita por ti próprio e com o melhor da Bairrada!',
    local: '', fotos: ['rota-da-bairrada-bolacha-advento-17'], legenda: 'Pintura de postais com vinho',
    infoTitulo: 'Pintura com vinho',
    info: 'Quem diria que o vinho dava boa tinta? Escolhes um postal com uma paisagem da região e pintas com um pincel molhado em vinho, gota a gota para levar contigo.',
    ctas: [{ texto: 'Reservar experiência', link: RB + 'o-que-fazer/pintura-de-postal-com-vinho-bairrada' }] },

  { dia: 18, titulo: 'Aprender sempre mais!', bolacha: 'garrafa', tipo: 'normal',
    carta: 'Querido Pai Natal, quero continuar a descobrir os segredos dos vinhos e espumantes da Bairrada.',
    local: 'Rota da Bairrada', fotos: ['rota-da-bairrada-bolacha-advento-18'], legenda: 'Jogo de Aromas',
    infoTitulo: 'Bairrada em Aromas',
    info: 'Na antiga sala de espera da 3.ª classe da estação da Curia, cada prateleira tem o nome de uma casta e três garrafas com os seus aromas principais. Cheiras, sentes e tentas adivinhar. A regra é simples: quem acertar menos aromas paga uma garrafa de espumante!',
    ctas: [{ texto: 'Reservar experiência', link: RB + 'o-que-fazer/jogo-de-aromas' }] },

  { dia: 19, titulo: 'Mais aventuras na água!', bolacha: 'arvore', tipo: 'normal',
    carta: 'Querido Pai Natal, quero trocar o sofá por um passeio de moliceiro, uma aventura nas salinas ou um dia junto à água.',
    local: 'Aveiro', fotos: ['rota-da-bairrada-bolacha-advento-19'], legenda: 'Ria de Aveiro',
    infoTitulo: 'O barco moliceiro',
    info: 'Nasceu para apanhar o moliço, as plantas aquáticas da Ria que serviam de adubo aos campos. Os quatro painéis pintados à mão, dois na proa e dois na popa, contam histórias, cenas do dia a dia e muito humor popular. Em dezembro de 2025, a arte de construir o moliceiro entrou na lista da UNESCO de Património Cultural Imaterial que precisa de salvaguarda urgente.',
    ctas: [{ texto: 'Descobrir o município de Aveiro', link: RB + 'show-municipio/aveiro' }] },

  { dia: 20, titulo: 'Mais tempo para cuidar de mim!', bolacha: 'meia', tipo: 'normal',
    carta: 'Querido Pai Natal, quero mais momentos de descanso, bem-estar e tranquilidade.',
    local: 'Anadia', fotos: ['rota-da-bairrada-bolacha-advento-20'], legenda: 'Termas da Curia',
    infoTitulo: 'Termas da Curia',
    info: 'No tempo dos romanos, estas águas já eram conhecidas como Aquae Curiva. Em 1900, Albano Coutinho fundou a Sociedade das Águas da Curia e a aldeia tornou-se uma estância termal da moda. A fonte com o seu nome, de 1914, ainda lá está, e o Curia Palace, inaugurado em 1926, guarda o ambiente dos anos 20.',
    ctas: [{ texto: 'Descobrir as Termas da Curia', link: RB + 'onde-ir/termas-da-curia' }] },

  { dia: 21, titulo: 'Viver mais a vindima!', bolacha: 'copo', tipo: 'normal',
    carta: 'Querido Pai Natal, quero sentir o ritmo das vindimas e conhecer de perto quem dá vida aos nossos vinhos.',
    local: '', fotos: ['rota-da-bairrada-bolacha-advento-21'], legenda: 'Vindimas na Bairrada',
    infoTitulo: 'Vindimas e caves',
    info: 'A vindima é só o começo, porque o resto da história conta-se nas caves e adegas. A Rota da Bairrada tem mais de 80 experiências em caves e adegas de vários produtores: visitas guiadas, provas de espumante, almoços na adega com o produtor e workshops, para viver o vinho da Bairrada o ano inteiro.',
    ctas: [{ texto: 'Descobrir experiências nas caves', link: RB + 'o-que-fazer?category=o-terroir' }] },

  { dia: 22, titulo: 'Quero mais histórias para ouvir!', bolacha: 'sino', tipo: 'normal',
    carta: 'Querido Pai Natal, para o próximo ano, quero perder-me pelas ruas de Coimbra, descobrir histórias antigas e ouvir o fado que tão bem lhe pertence.',
    local: 'Coimbra', fotos: ['rota-da-bairrada-bolacha-advento-22'], legenda: 'Coimbra',
    infoTitulo: 'Coimbra',
    info: 'A Universidade foi fundada em 1290 por D. Dinis e fixou-se em Coimbra em 1537. Na Biblioteca Joanina, os morcegos que dormem atrás das estantes comem, à noite, os insetos que estragariam os livros. E a Canção de Coimbra começou por ser cantada só por estudantes e doutores.',
    ctas: [{ texto: 'Descobrir o município de Coimbra', link: RB + 'show-municipio/coimbra' }] },

  { dia: 23, titulo: 'Maior Pai Natal!', bolacha: 'pai-natal', tipo: 'normal',
    carta: 'Querido Pai Natal, para o ano quero voltar a sentir a magia do Maior Pai Natal do Mundo.',
    local: 'Águeda', fotos: ['rota-da-bairrada-bolacha-advento-23'], legenda: 'Maior Pai Natal do Mundo',
    infoTitulo: 'O Pai Natal gigante',
    info: 'O Pai Natal de Águeda tem 21 metros, a altura de um prédio de sete andares, e acende-se com cerca de 250 mil luzes LED. Foi reconhecido pelo Guinness em 2016. E a poucos passos, no Posto de Turismo, está o mais pequeno Pai Natal do mundo: uma nano-escultura no buraco de uma agulha, que só se vê ao microscópio.',
    ctas: [{ texto: 'Descobrir o município de Águeda', link: RB + 'show-municipio/agueda' }] },

  { dia: 24, titulo: 'O maior presente é descobrir!', bolacha: 'presente', tipo: 'normal',
    carta: 'Querido Pai Natal, para o ano quero descobrir estas terras de bem-viver.',
    local: '', fotos: [], legenda: '',
    ctas: [{ texto: 'Ver vídeo da Bairrada', link: 'https://www.youtube.com/watch?v=R9RFW4m1aTo' },
           { texto: 'Visitar bairrada.pt', link: 'https://bairrada.pt/' }] },

  { dia: 25, titulo: 'Desejamos um Natal com sabor a Bairrada ❤️', bolacha: 'bolacha-25', tipo: 'brinde',
    carta: 'Querido Pai Natal, obrigado por te teres demorado por cá. A todos os associados, parceiros, visitantes e seguidores que fizeram este caminho connosco: um brinde à região e a tudo o que nos une. Feliz Natal!',
    local: 'Rota da Bairrada', fotos: ['rota-da-bairrada-bolacha-advento-25'], ajuste: 'contain', legenda: '',
    ctas: [] }
];
