/*
  CONTEÚDOS DO CALENDÁRIO — Bolachas do advento · Rota da Bairrada
  ------------------------------------------------------------------
  Para alterar um dia, basta editar o texto entre aspas e gravar (Commit).
  O site atualiza-se cerca de 1 minuto depois.

  Campos de cada dia:
    dia          número do dia (1 a 25)
    titulo       título da janela
    carta        frase «Querido Pai Natal, …»
    bolacha      forma da bolacha: arvore, copo, bicicleta, garrafa ou leitao
    tipo         postal | sabor | oferta | motivos | adivinha | sondagem | video | brinde | normal
    local        concelho/local (opcional, aparece na etiqueta com o pin)
    foto         nome do ficheiro na pasta photos/ (ex.: 'vinha.jpg'); vazio = mostra a bolacha
    legenda      texto da etiqueta sobre a fotografia
    link         endereço do botão "Planear a visita" / "Oferecer" (vazio = sem botão)
    curiosidade  texto do "Sabias que…" (tipo sabor)
    motivos      lista de 3 motivos (tipo motivos)
    pergunta     pergunta da sondagem (tipo sondagem; o voto é feito nas stories)
*/
window.DIAS = [
  { dia: 1, titulo: 'Postal da Bairrada', carta: 'Querido Pai Natal, este Natal, gostava que te demorasses um bocadinho mais por aqui. Há lugares que merecem ser descobertos sem pressa.', bolacha: 'arvore', tipo: 'postal', local: '', foto: 'paisagem.jpg', legenda: 'Vinhas da Bairrada', link: '' },
  { dia: 2, titulo: 'Sabores com história', carta: 'Querido Pai Natal, quero que proves todos os meus sabores.', bolacha: 'copo', tipo: 'sabor', local: '', foto: '', legenda: '', link: '', curiosidade: '' },
  { dia: 3, titulo: 'Uma experiência para oferecer', carta: 'Querido Pai Natal, este Natal, podes colocar uma experiência da Rota da Bairrada no sapatinho de uma criança… Aqui também se pensa nos nossos pequenos exploradores!', bolacha: 'arvore', tipo: 'oferta', local: '', foto: '', legenda: 'Prova de sumos e iogurtes', link: '' },
  { dia: 4, titulo: 'Rota das Cegonhas', carta: 'Querido Pai Natal, quero levantar os olhos ao céu e contar ninhos de cegonha pelo caminho.', bolacha: 'bicicleta', tipo: 'normal', local: 'Oliveira do Bairro', foto: '', legenda: 'Rota das Cegonhas', link: '' },
  { dia: 5, titulo: 'Há lugares que parecem mágicos', carta: 'Querido Pai Natal, quero descobrir um lugar onde o tempo parece parar.', bolacha: 'arvore', tipo: 'motivos', local: '', foto: '', legenda: '', link: '', motivos: [] },
  { dia: 6, titulo: 'A Bairrada que talvez não conheças', carta: 'Querido Pai Natal, quero conhecer aqueles lugares da Bairrada que ainda não aparecem nos meus roteiros.', bolacha: 'bicicleta', tipo: 'adivinha', local: '', foto: '', legenda: '', link: '' },
  { dia: 7, titulo: 'Mais brindes com amigos', carta: 'Querido Pai Natal, para o ano, quero fazer mais brindes com os meus amigos nos bares de espumante da Bairrada!', bolacha: 'garrafa', tipo: 'normal', local: 'Anadia', foto: '', legenda: '', link: '' },
  { dia: 8, titulo: 'Mais mergulhos no Atlântico!', carta: 'Querido Pai Natal, quero mergulhar mais vezes na Praia da Vagueira… mesmo quando a água estiver gelada!', bolacha: 'bicicleta', tipo: 'normal', local: 'Vagos', foto: '', legenda: 'Praia da Vagueira', link: '' },
  { dia: 9, titulo: 'Mais desculpas para reunir à mesa!', carta: 'Querido Pai Natal, quero mais almoços demorados, mesas cheias e leitão da Bairrada!', bolacha: 'leitao', tipo: 'normal', local: '', foto: '', legenda: '', link: '' },
  { dia: 10, titulo: 'Mais finais de tarde assim!', carta: 'Querido Pai Natal, quero mais finais de tarde entre vinhas, com tempo para apreciar a paisagem.', bolacha: 'copo', tipo: 'normal', local: '', foto: 'vinha.jpg', legenda: 'Experiências na vinha', link: '' },
  { dia: 11, titulo: 'Conhecer mais adegas!', carta: 'Querido Pai Natal, quero descobrir mais produtores, conhecer as suas histórias e provar coisas novas.', bolacha: 'garrafa', tipo: 'normal', local: 'Anadia', foto: 'pato.jpg', legenda: 'Adega Luís Pato', link: '' },
  { dia: 12, titulo: 'Perder-me na natureza!', carta: 'Querido Pai Natal, quero mais passeios sem pressa e mais caminhos por descobrir.', bolacha: 'arvore', tipo: 'normal', local: 'Mealhada', foto: '', legenda: 'Mata Nacional do Buçaco', link: '' },
  { dia: 13, titulo: 'Que nunca faltem os doces!', carta: 'Querido Pai Natal, quero continuar a encontrar espaço para mais uma sobremesa. Mesmo depois de uma grande refeição!', bolacha: 'copo', tipo: 'sondagem', local: '', foto: '', legenda: '', link: '', pergunta: 'Qual é o teu doce favorito da região?' },
  { dia: 14, titulo: 'Mais festas e festivais!', carta: 'Querido Pai Natal, quero uma agenda cheia de eventos, música, encontros e bons momentos na Bairrada!', bolacha: 'garrafa', tipo: 'normal', local: 'Cantanhede', foto: '', legenda: 'Pink & White Spring Fest', link: '' },
  { dia: 15, titulo: 'Mais escapadinhas!', carta: 'Querido Pai Natal, quero trocar a rotina por mais fins de semana a descobrir a região.', bolacha: 'arvore', tipo: 'normal', local: 'Anadia', foto: 'alzira.jpg', legenda: 'Casa da Alzira', link: '' },
  { dia: 16, titulo: 'Mais quilómetros bem passados!', carta: 'Querido Pai Natal, quero descobrir a Bairrada de buggy, ao meu ritmo e sem olhar tanto para o relógio.', bolacha: 'bicicleta', tipo: 'video', local: '', foto: '', legenda: '', link: '' },
  { dia: 17, titulo: 'Pinturas com vinho', carta: 'Querido Pai Natal, este ano podes oferecer uma prenda original, feita por ti próprio e com o melhor da Bairrada!', bolacha: 'copo', tipo: 'oferta', local: '', foto: '', legenda: 'Pintura de postais com vinho', link: '' },
  { dia: 18, titulo: 'Aprender sempre mais!', carta: 'Querido Pai Natal, quero continuar a descobrir os segredos dos vinhos e espumantes da Bairrada.', bolacha: 'garrafa', tipo: 'sondagem', local: 'Anadia', foto: 'barricas.jpg', legenda: 'Ser enólogo por um dia · Aliança', link: '', pergunta: 'Que aroma reconheces primeiro num espumante?' },
  { dia: 19, titulo: 'Mais aventuras na água!', carta: 'Querido Pai Natal, quero trocar o sofá por um passeio de moliceiro, uma aventura nas salinas ou um dia junto à água.', bolacha: 'bicicleta', tipo: 'normal', local: 'Aveiro', foto: '', legenda: '', link: '' },
  { dia: 20, titulo: 'Mais tempo para cuidar de mim!', carta: 'Querido Pai Natal, quero mais momentos de descanso, bem-estar e tranquilidade.', bolacha: 'arvore', tipo: 'normal', local: 'Anadia', foto: 'curia.jpg', legenda: 'Palace Hotel da Curia', link: '' },
  { dia: 21, titulo: 'Viver mais a vindima!', carta: 'Querido Pai Natal, quero sentir o ritmo das vindimas e conhecer de perto quem dá vida aos nossos vinhos.', bolacha: 'copo', tipo: 'normal', local: '', foto: 'vindima.jpg', legenda: 'Vindimas na Bairrada', link: '' },
  { dia: 22, titulo: 'Mais histórias para ouvir!', carta: 'Querido Pai Natal, para o próximo ano, quero perder-me pelas ruas de Coimbra, descobrir histórias antigas e ouvir o fado que tão bem lhe pertence.', bolacha: 'garrafa', tipo: 'normal', local: 'Coimbra', foto: '', legenda: '', link: '' },
  { dia: 23, titulo: 'O Maior Pai Natal', carta: 'Querido Pai Natal, para o ano quero voltar a sentir a magia do Maior Pai Natal do Mundo.', bolacha: 'arvore', tipo: 'normal', local: 'Águeda', foto: '', legenda: '', link: '' },
  { dia: 24, titulo: 'O maior presente é descobrir!', carta: 'Querido Pai Natal, obrigado por te teres demorado por cá. Para o ano, vem com mais tempo.', bolacha: 'bicicleta', tipo: 'video', local: '', foto: '', legenda: '', link: '' },
  { dia: 25, titulo: 'Um Natal com sabor a Bairrada', carta: 'Obrigado a associados, parceiros, visitantes e seguidores. Um brinde à região e a tudo o que nos une. Feliz Natal!', bolacha: 'copo', tipo: 'brinde', local: '', foto: '', legenda: '', link: '' }
];
