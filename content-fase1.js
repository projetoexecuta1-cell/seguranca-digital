window.COURSE_CONTENT = window.COURSE_CONTENT || {};
Object.assign(window.COURSE_CONTENT, {
  2: {
    duration: "45 a 60 minutos de aula + prática da semana",
    intro: "Quase todo golpe digital começa com um link. A mensagem pode falar de banco, entrega, prêmio, conta bloqueada ou uma promoção imperdível, mas o destino é o que importa: uma página falsa feita para parecer verdadeira. Nesta aula você aprende a ler o endereço de um site letra por letra, a separar o nome oficial das palavras colocadas antes ou depois dele e a entender o que o cadeado HTTPS garante e o que ele não garante. A meta é simples e prática: olhar um link por menos de um minuto e decidir, com calma, se vale clicar ou se é melhor fechar e entrar pelo caminho que você já conhece.",
    sections: [
      {
        h: "1. O endereço do site tem partes, e só uma delas manda",
        body: "<p>Um endereço como <code>www.bancoexemplo.com.br/entrar</code>, precedido de https, parece uma coisa só, mas ele tem partes com funções diferentes. O <strong>https</strong> indica que a conversa entre o seu aparelho e o site é cifrada. O <strong>www</strong> é só um nome comum no começo. A parte que identifica o dono é o <strong>domínio</strong>: neste exemplo, <code>bancoexemplo.com.br</code>. Tudo o que vem depois da primeira barra, como <code>/entrar</code>, é apenas uma página dentro daquele site.</p><p>O truque mais usado é colocar palavras conhecidas antes do domínio verdadeiro. Veja <code>bancoexemplo.seguranca-entrar.com</code>. Parece oficial porque começa com o nome do banco, mas o domínio de verdade é <code>seguranca-entrar.com</code>, e a palavra bancoexemplo é só um enfeite à esquerda, chamado subdomínio. Quem controla <code>seguranca-entrar.com</code> pode criar quantos subdomínios quiser, inclusive com nome de banco, de loja ou de órgão público.</p><p>Regra prática: <strong>leia o endereço da direita para a esquerda até a primeira barra</strong>. Ache o final, como <code>.com</code>, <code>.com.br</code> ou <code>.org.br</code>, e volte duas partes. É ali que está o dono do site. Se esse trecho não for exatamente o nome oficial que você conhece, não importa o quanto o resto pareça bonito.</p>"
      },
      {
        h: "2. Ler letra por letra: os disfarces mais comuns",
        body: "<p>Página falsa vive de pressa e de leitura rápida. Por isso os endereços imitam o original com diferenças pequenas, feitas para passar despercebidas no celular, onde o endereço aparece cortado. Os disfarces mais comuns são estes:</p><ul><li><strong>Letra trocada ou repetida:</strong> <code>bancoexenplo.com.br</code> ou <code>banncoexemplo.com.br</code>.</li><li><strong>Letra parecida:</strong> trocar a letra <em>l</em> pelo número <em>1</em>, ou a letra <em>o</em> pelo número <em>0</em>, como em <code>lojaexemp10.com</code>.</li><li><strong>Palavra extra colada:</strong> <code>bancoexemplo-seguro.com</code>, <code>bancoexemplooficial.com</code> ou <code>entrar-bancoexemplo.com</code>. O nome oficial é só <code>bancoexemplo.com.br</code>; qualquer palavra a mais já é outro dono.</li><li><strong>Final diferente:</strong> o site verdadeiro termina em <code>.com.br</code> e a cópia termina em <code>.xyz</code>, <code>.top</code> ou <code>.site</code>. Final estranho não prova golpe sozinho, mas combinado com pedido de senha ou de Pix, é sinal forte para parar.</li><li><strong>Endereço encurtado:</strong> links curtos escondem o destino. Você clica sem saber para onde vai. Em mensagem inesperada, trate link encurtado como porta fechada: não abra.</li></ul><p>Um exercício mental ajuda: compare <code>correiosexemplo.com.br</code> com <code>correios-exemplo-rastreio.com</code>. A segunda opção tem palavras a mais e final diferente. Não é o mesmo site, mesmo que a página copie cores, logo e textos. Copiar a aparência de um site é fácil; o que o golpista não consegue copiar é o domínio oficial.</p>"
      },
      {
        h: "3. O cadeado HTTPS protege a conversa, não prova honestidade",
        body: "<p>Muita gente aprendeu que site com cadeado é site seguro. Isso é só metade da verdade. O cadeado significa que a conexão é cifrada: ninguém no meio do caminho, como uma rede de wi-fi pública, consegue ler facilmente o que você digita. Isso é importante e você deve estranhar página de banco ou de loja sem HTTPS.</p><p>Mas o cadeado <strong>não diz quem é o dono do site</strong>. Hoje qualquer pessoa consegue um certificado HTTPS gratuito em poucos minutos, inclusive para uma página falsa. Então uma cópia perfeita do seu banco, com cadeado e tudo, pode estar esperando você digitar agência, conta e senha. A cifra protege o caminho até o golpista; ela não protege você do golpista.</p><table><tr><th>O cadeado garante</th><th>O cadeado não garante</th></tr><tr><td>A conversa entre você e o site é cifrada.</td><td>Que o site pertence à empresa que ele diz ser.</td></tr><tr><td>É mais difícil espionar seus dados no caminho.</td><td>Que a empresa é honesta ou que a oferta é real.</td></tr><tr><td>Você está falando com o dono daquele domínio.</td><td>Que aquele domínio é o oficial.</td></tr></table><p>Resumo para guardar: <strong>cadeado sem domínio certo não vale nada</strong>. Primeiro confira o endereço letra por letra; depois, se o domínio estiver certo, o cadeado é um bom sinal a mais.</p>"
      },
      {
        h: "4. Sinais de página falsa além do endereço",
        body: "<p>O endereço é a prova mais forte, mas outros sinais ajudam a confirmar a suspeita. Uma página falsa costuma juntar vários deles ao mesmo tempo:</p><ul><li><strong>Pressa e ameaça:</strong> “sua conta será bloqueada em 30 minutos”, “última chance”, contagem regressiva na tela. Quem quer seu dinheiro com urgência não quer que você pense.</li><li><strong>Pedido fora do normal:</strong> senha completa, código que chegou por SMS, foto do cartão, chave Pix para “desbloquear” algo. Banco de verdade não pede sua senha nem código por link de mensagem.</li><li><strong>Erros de português e imagens tortas:</strong> logo borrado, botões desalinhados, textos traduzidos de forma estranha.</li><li><strong>Preço bom demais:</strong> produto caro por uma fração do valor, só hoje, só neste link. Se a oferta só existe fora do site oficial, desconfie.</li><li><strong>Página que só tem um caminho:</strong> não há menu, não há endereço da empresa, não há como voltar; só um formulário pedindo dados.</li></ul><p>Nenhum sinal sozinho condena uma página, porque site legítimo também pode ter erro de digitação. O que importa é o conjunto, e principalmente a combinação de <strong>mensagem inesperada + link + pedido de dado ou dinheiro</strong>. Essa combinação é a assinatura clássica do golpe.</p>"
      },
      {
        h: "5. O caminho seguro: favoritos, aplicativo e endereço digitado",
        body: "<p>A melhor defesa não é ficar craque em detectar cópia; é <strong>não precisar detectar</strong>. Se você sempre entra no banco pelo aplicativo oficial instalado da loja do celular, e nas lojas e serviços pelos favoritos que você mesmo salvou, o link da mensagem perde o poder. Ele pode ser falso à vontade: você simplesmente não usa.</p><p>Monte esse caminho uma única vez, com calma. Abra o site oficial digitando o endereço que você conhece ou conferindo no cartão, na fatura ou no aplicativo. Depois salve nos favoritos do navegador com um nome claro, como “Banco — oficial”. Da próxima vez, entre pelo favorito, nunca pelo link que chegou.</p><p>Vale o mesmo para rastreio de encomenda, fatura, boleto e suporte. Recebeu mensagem dizendo que há um problema? Feche a mensagem, abra o aplicativo ou o favorito e confira lá dentro. Se o problema for real, ele vai aparecer no canal oficial. Se não aparecer, era isca.</p><p>Para conferir um domínio de empresa brasileira, você pode pesquisar o registro no NIC.br, que cuida dos domínios terminados em <code>.br</code>. E o CERT.br publica orientações e alertas sobre golpes no Brasil. São nomes bons para conhecer e consultar pelo caminho que você mesmo digitar, nunca por link recebido.</p>"
      },
      {
        h: "6. Quando não clicar, e o que fazer se já clicou",
        body: "<p>Não clique quando a mensagem for inesperada e pedir ação rápida com dinheiro, senha ou código. Não clique em link encurtado de desconhecido. Não clique se o domínio tiver palavra a mais, letra trocada ou final estranho. E não clique só para “ver o que é”: algumas páginas tentam baixar arquivo ou empurrar instalação de aplicativo falso.</p><p>Se você já clicou, respire e separe os casos. <strong>Só abriu a página e fechou:</strong> em geral, basta fechar a aba e não baixar nada. <strong>Digitou senha:</strong> entre pelo aplicativo ou favorito oficial e troque a senha na hora; se a mesma senha era usada em outros lugares, troque neles também, começando pelo e-mail. <strong>Digitou dados do cartão ou fez Pix:</strong> ligue para o banco pelo número que está no cartão ou no aplicativo, conte o que aconteceu e peça bloqueio e orientação. Quanto mais rápido, maior a chance de conter o prejuízo.</p><p>Sem vergonha e sem demora: golpe bem feito engana gente experiente. Avisar o banco e a família protege outras pessoas, porque o mesmo link costuma circular para muita gente.</p>"
      }
    ],
    practice: [
      "Pegue três endereços de estudo e sublinhe o domínio de verdade em cada um: www.lojaexemplo.com.br/ofertas; lojaexemplo.ofertas-hoje.com; lojaexemplo-ofertas.com. Confira sua resposta relendo a seção 1.",
      "No navegador do celular, abra o site do seu banco digitando o endereço que você conhece ou entrando pelo aplicativo oficial. Salve nos favoritos com o nome “Banco — oficial”.",
      "Repita o passo anterior para os serviços que você mais usa: e-mail, loja onde compra, rastreio de encomenda e o site do seu plano ou operadora, se tiver.",
      "Abra os favoritos e confira um por um: o endereço salvo é exatamente o oficial, letra por letra? Apague favorito antigo que você não reconhece.",
      "Procure nas suas mensagens um link antigo já recebido e, sem clicar, leia o endereço da direita para a esquerda. Anote o domínio que você encontrou e se ele bate com o oficial.",
      "Desative, se o seu aplicativo de mensagens tiver essa opção, o download automático de arquivos e a abertura automática de prévias de link de desconhecidos.",
      "Crie uma nota no celular chamada “Meus sites oficiais” com o nome de cada serviço e o domínio certo, por exemplo: Banco — bancoexemplo.com.br. Essa nota é sua referência para conferir qualquer link.",
      "Ensine uma pessoa da família a ler um endereço da direita para a esquerda usando um exemplo de estudo. Ensinar fixa o aprendizado."
    ],
    quiz: [
      {
        q: "Você recebe uma mensagem: “Banco Exemplo: conta bloqueada, desbloqueie agora” com o link bancoexemplo.desbloqueio-rapido.com. Qual é o domínio de verdade?",
        options: ["bancoexemplo.com, porque o nome do banco aparece primeiro", "desbloqueio-rapido.com, porque é a parte final antes da barra", "Não dá para saber sem clicar no link"],
        answer: 1,
        why: "O dono do site é a parte final do endereço. A palavra bancoexemplo à esquerda é só um subdomínio, um enfeite que o dono de desbloqueio-rapido.com criou. Não clique; confira sua conta pelo aplicativo oficial."
      },
      {
        q: "Uma página idêntica à do seu banco tem cadeado HTTPS no navegador. O que isso prova?",
        options: ["Que a página é do banco de verdade", "Que a conexão é cifrada, mas a página ainda pode ser uma cópia", "Que é seguro digitar a senha completa"],
        answer: 1,
        why: "O cadeado cifra a conversa entre você e o site, mas qualquer pessoa consegue um certificado para um domínio falso. Quem prova a identidade é o domínio oficial conferido letra por letra."
      },
      {
        q: "Chega um SMS sobre uma encomenda parada, com link encurtado para pagar uma taxa. Qual é a atitude mais segura?",
        options: ["Pagar rápido para a encomenda não voltar", "Clicar só para ver o valor, sem pagar", "Fechar o SMS e conferir o rastreio pelo site ou aplicativo oficial salvo nos favoritos"],
        answer: 2,
        why: "Link encurtado esconde o destino e taxa inesperada por mensagem é isca clássica. Se houver algo real, aparece no canal oficial que você mesmo abrir."
      },
      {
        q: "Qual destes endereços é o oficial, supondo que o site verdadeiro da loja seja lojaexemplo.com.br?",
        options: ["lojaexemplo.com.br", "lojaexemplo-ofertas.com", "lojaexemp10.com.br"],
        answer: 0,
        why: "Palavra a mais depois do nome e troca de letra por número criam domínios diferentes, de outros donos. Só o endereço exato, letra por letra, é o oficial."
      },
      {
        q: "Você clicou em um link suspeito e digitou a senha do e-mail antes de perceber. Qual é o primeiro passo?",
        options: ["Esperar para ver se acontece alguma coisa", "Entrar no e-mail pelo caminho oficial e trocar a senha na hora", "Responder à mensagem pedindo para apagarem seus dados"],
        answer: 1,
        why: "Senha digitada em página falsa deve ser considerada entregue ao golpista. Troque imediatamente pelo canal oficial e, se ela se repetia em outras contas, troque nelas também, começando pelas mais importantes."
      }
    ],
    checklist: [
      "Sei achar o domínio de verdade lendo o endereço da direita para a esquerda.",
      "Sei que palavra conhecida antes do domínio é só enfeite e não prova nada.",
      "Sei que o cadeado HTTPS cifra a conversa, mas não prova que o site é oficial.",
      "Salvei nos favoritos os sites oficiais que mais uso, conferidos letra por letra.",
      "Tenho uma nota com os domínios oficiais para comparar com qualquer link recebido.",
      "Não clico em link encurtado nem em mensagem inesperada pedindo senha, código ou pagamento.",
      "Sei o que fazer se clicar e digitar dados: trocar a senha pelo canal oficial e ligar para o banco pelo número do cartão."
    ],
    project: "Projeto da semana — mapa dos meus sites oficiais. Em um caderno ou nota do celular, monte uma tabela com três colunas: serviço, domínio oficial e como eu entro (aplicativo ou favorito). Inclua pelo menos banco, e-mail, uma loja e um serviço de entrega ou operadora. Para cada linha, abra o serviço pelo caminho oficial, confira o endereço letra por letra e salve o favorito. Depois, pegue cinco links de estudo (você pode inventar imitações a partir dos oficiais, trocando uma letra ou acrescentando uma palavra) e escreva, ao lado de cada um, qual é o domínio de verdade e por que você não clicaria. Termine mostrando a tabela para uma pessoa da família e explicando a leitura da direita para a esquerda. Critério de conclusão: conferir qualquer link em menos de um minuto e saber dizer, sem pressa, quando não clicar."
  },
  3: {
    duration: "45 a 60 minutos de aula + prática da semana",
    intro: "O Pix é rápido, funciona a qualquer hora e, depois de enviado, é difícil de desfazer. Por isso ele virou o alvo preferido de golpes que usam o WhatsApp: conta clonada, foto roubada com número novo, comprovante falso e até ligação fingindo ser a central do banco. Nesta aula você aprende a reconhecer cada um desses truques e, principalmente, monta um roteiro de confirmação da família, com palavra-código, ligação para o número conhecido e conferência dentro do aplicativo do banco. A ideia não é desconfiar de todo mundo; é ter um passo combinado antes de qualquer dinheiro sair da conta.",
    sections: [
      {
        h: "1. Por que o golpe do Pix funciona: pressa, emoção e confiança",
        body: "<p>O golpe raramente vence pela tecnologia; ele vence pelo momento. A mensagem chega quando você está ocupado, cansado ou preocupado, e traz um problema urgente: um filho que trocou de número e precisa pagar uma conta, um cliente que já fez o Pix e quer a mercadoria, um banco avisando de compra suspeita. A pressa serve para pular a conferência.</p><p>Três ingredientes aparecem quase sempre. <strong>Urgência:</strong> “preciso agora”, “só tenho este número hoje”. <strong>Emoção:</strong> medo de perder dinheiro, vergonha de duvidar de um parente, vontade de ajudar. <strong>Confiança emprestada:</strong> a foto é da pessoa conhecida, o nome está salvo, o comprovante parece igual ao do banco.</p><p>Entender isso muda a defesa. Você não precisa adivinhar se a mensagem é falsa; basta seguir uma regra combinada antes: <strong>pedido de dinheiro por mensagem sempre passa por confirmação fora da conversa</strong>. Quem é de verdade entende e espera. Quem está aplicando golpe tenta impedir a conferência, e essa tentativa já é um sinal.</p>"
      },
      {
        h: "2. Conta clonada e foto roubada: dois golpes diferentes",
        body: "<p>Existem duas formas principais de fingir ser alguém no WhatsApp, e vale saber separar.</p><p><strong>Conta clonada de verdade:</strong> o golpista assume o número da pessoa, geralmente enganando a vítima para entregar o código de verificação que chega por SMS. Aí as mensagens vêm do número certo, com o histórico certo. A defesa aqui é nunca entregar código de verificação para ninguém, nem para quem diz ser suporte do aplicativo. Esse código é a chave da conta.</p><p><strong>Foto roubada com número novo:</strong> o golpista pega a foto pública de alguém, cria uma conta com outro número e manda mensagem dizendo “troquei de número, salva aí”. Em seguida pede Pix para uma emergência. A defesa é simples: número novo pedindo dinheiro é sempre suspeito. Ligue para o número antigo que você já tinha salvo, ou fale com a pessoa por outro canal conhecido, antes de qualquer transferência.</p><p>Sinais que ajudam nos dois casos: a conversa evita ligação de voz e vídeo, o pedido é para uma conta de terceiro com nome diferente, a história muda quando você faz perguntas simples e a pessoa insiste que você não conte para mais ninguém da família. Segredo e pressa juntos são bandeira vermelha.</p>"
      },
      {
        h: "3. Comprovante falso: imagem não é dinheiro na conta",
        body: "<p>Quem vende pela internet conhece este golpe: o “comprador” manda a foto de um comprovante de Pix, pede para entregar o produto ou liberar o serviço, e o dinheiro nunca cai. Comprovante é uma imagem, e imagem se edita em minutos: nome, valor, data e até o código da transação podem ser inventados ou copiados de um comprovante antigo.</p><p>A única prova de que o Pix chegou é <strong>o saldo e o extrato dentro do aplicativo do seu banco</strong>, abertos por você, no seu aparelho. Não vale a tela que a outra pessoa mostra, não vale notificação que você não conferiu, não vale “o banco está demorando para compensar”: Pix entre contas costuma cair em segundos, e se não caiu, trate como não pago.</p><ul><li>Abra o aplicativo do banco pelo ícone oficial, nunca por link da conversa.</li><li>Confira o extrato: valor, nome de quem enviou e horário.</li><li>Só entregue produto, serviço ou troco depois de ver o valor no seu extrato.</li><li>Desconfie de quem paga “a mais” e pede devolução da diferença: o pagamento inicial pode ser falso e a sua devolução, real.</li></ul><p>Frase para guardar e repetir sem constrangimento: “Assim que cair no meu extrato, eu libero”. Quem pagou de verdade não se ofende com conferência.</p>"
      },
      {
        h: "4. Falso suporte e falsa central do banco",
        body: "<p>Outro roteiro comum é a ligação ou mensagem de quem se apresenta como suporte do WhatsApp, do banco ou da operadora. A pessoa diz que sua conta foi invadida, que há uma compra suspeita ou que é preciso “validar” o aparelho. Durante a conversa, ela pede o código que chegou por SMS, pede para você instalar um aplicativo de acesso remoto ou orienta você a fazer um Pix de “teste” ou de “segurança” para outra conta.</p><p>Grave as regras que quebram esse roteiro:</p><ul><li><strong>Banco não pede senha, código de verificação nem Pix de segurança por telefone ou mensagem.</strong> Se pedirem, desligue.</li><li><strong>Suporte de aplicativo não liga pedindo código.</strong> Código que chega por SMS é só para você digitar no aplicativo oficial.</li><li><strong>Não instale aplicativo a pedido de quem ligou</strong>, principalmente os que permitem ver ou controlar sua tela. Com a tela aberta, o golpista acompanha você entrar no banco.</li><li><strong>Quem ligou para você não prova quem é.</strong> O número que aparece na tela pode ser imitado. Desligue e ligue você mesmo para o número que está no cartão, na fatura ou dentro do aplicativo.</li></ul><p>O truque funciona porque a pessoa do outro lado parece profissional e conhece alguns dados seus, que podem ter vazado de cadastros antigos. Conhecer seu nome e parte do seu documento não prova que ela é do banco.</p>"
      },
      {
        h: "5. O roteiro de confirmação da família",
        body: "<p>Defesa boa é defesa combinada antes do susto. Monte com sua família um roteiro curto, escrito, que todos conhecem. Ele tem três peças.</p><p><strong>Palavra-código da família:</strong> uma palavra ou frase combinada pessoalmente, que não esteja em rede social nem seja óbvia, como nome de cachorro publicado em foto. Se alguém pedir dinheiro por mensagem, você pergunta a palavra-código. Quem não souber, não recebe. Troque a palavra se ela vazar ou se muita gente souber.</p><p><strong>Ligação para o número conhecido:</strong> diante de pedido de Pix, ligue para o número antigo salvo nos seus contatos, não para o número que mandou a mensagem. Se for “número novo”, a confirmação tem que vir pelo número velho ou por uma ligação de vídeo em que você veja e ouça a pessoa com calma.</p><p><strong>Conferência no aplicativo do banco:</strong> antes de enviar, confira nome completo de quem vai receber e compare com a pessoa que você conhece. Conta em nome de terceiro para “resolver emergência de parente” é sinal clássico de golpe. E depois de receber um Pix, só considere pago o que estiver no seu extrato.</p><p>Combine também uma regra de tempo: nenhum Pix urgente por mensagem é feito na hora. Espere alguns minutos, respire e confirme. Golpista odeia espera porque a história dele desmonta com duas perguntas.</p>"
      },
      {
        h: "6. Se o Pix já foi enviado: agir rápido e sem vergonha",
        body: "<p>Se você percebeu depois de enviar, o tempo importa mais que a culpa. Ligue imediatamente para o seu banco pelo número oficial e conte que foi vítima de golpe, pedindo o registro da contestação e a tentativa de bloqueio do valor na conta de destino. Bancos têm mecanismos para tentar reter o dinheiro quando o aviso é rápido, mas nada é garantido; por isso a velocidade conta.</p><p>Guarde as provas: capturas da conversa, número que pediu, comprovante do Pix, nome e dados da conta que recebeu, horários. Registre um boletim de ocorrência, que pode ser feito pela delegacia eletrônica do seu estado, e guarde o protocolo. Avise a família e os contatos, porque o golpista costuma tentar o mesmo roteiro com outras pessoas usando seu nome ou o nome de quem foi imitado.</p><p>Também proteja suas contas: se você entregou algum código ou senha durante o golpe, troque senhas pelo canal oficial e ative a verificação em duas etapas no WhatsApp e no e-mail, tema da próxima aula. Vergonha só ajuda o golpista; aviso rápido protege você e os outros.</p>"
      }
    ],
    practice: [
      "Ative a verificação em duas etapas do WhatsApp em Configurações, Conta, Confirmação em duas etapas, e crie um PIN que só você sabe. Não compartilhe esse PIN com ninguém.",
      "Confira a foto e o recado do seu perfil: se a foto é pública para qualquer pessoa, considere deixar visível só para seus contatos, em Configurações, Privacidade.",
      "Escolha com sua família uma palavra-código e combine: pedido de dinheiro por mensagem só anda depois da palavra-código e de uma ligação para o número conhecido.",
      "Escreva o roteiro de confirmação em uma nota do celular com três linhas: palavra-código, ligar para o número antigo, conferir nome e extrato no aplicativo do banco.",
      "Salve nos contatos os números oficiais do seu banco copiados do cartão ou do aplicativo, com nome claro, para nunca depender de número que chega por mensagem.",
      "Abra o aplicativo do banco e encontre onde fica o extrato e o comprovante detalhado de um Pix recebido. É ali que você vai conferir pagamentos, não na imagem enviada.",
      "Simule com uma pessoa da família: ela manda uma mensagem fictícia pedindo Pix de um número desconhecido e você executa o roteiro completo antes de responder.",
      "Compartilhe o roteiro escrito com pelo menos uma pessoa da família e confirme que ela entendeu e salvou."
    ],
    quiz: [
      {
        q: "Um número novo com a foto do seu irmão diz que trocou de celular e pede um Pix urgente para pagar uma conta. Qual é o passo certo?",
        options: ["Enviar logo, porque a foto é dele", "Pedir a palavra-código e ligar para o número antigo que você já tinha salvo", "Enviar metade agora e metade depois de confirmar"],
        answer: 1,
        why: "Foto se copia em segundos e número novo pedindo dinheiro é o roteiro clássico do golpe. A confirmação tem que vir pelo número conhecido e pela palavra-código combinada."
      },
      {
        q: "Um comprador manda a foto de um comprovante de Pix e pede a entrega imediata, mas nada apareceu no seu extrato. O que fazer?",
        options: ["Entregar, porque o comprovante tem seu nome e o valor certo", "Aguardar e só entregar depois de ver o valor no extrato do aplicativo do seu banco", "Entregar e cobrar depois se não cair"],
        answer: 1,
        why: "Comprovante é imagem e pode ser editado. A prova do pagamento é o valor no seu extrato, conferido por você no aplicativo oficial."
      },
      {
        q: "Você recebe uma ligação da “central do banco” avisando de uma compra suspeita e pedindo o código que chegou por SMS para cancelar. Qual é a atitude segura?",
        options: ["Passar o código rápido para cancelar a compra", "Desligar e ligar você mesmo para o número que está no cartão ou no aplicativo", "Passar só parte do código para testar"],
        answer: 1,
        why: "Banco não pede código de verificação por telefone. Quem ligou pode estar imitando o número oficial. Desligue e use o canal que você conhece."
      },
      {
        q: "Uma mensagem do suporte do WhatsApp pede o código de seis dígitos que chegou por SMS para “proteger sua conta”. O que esse código faz?",
        options: ["É a chave que permite entrar na sua conta em outro aparelho; nunca deve ser entregue", "Serve só para confirmar seu nome e pode ser compartilhado", "É um código de desconto do suporte"],
        answer: 0,
        why: "O código de verificação é a chave de entrada da conta. Quem recebe esse código assume seu número e pede dinheiro aos seus contatos se passando por você."
      },
      {
        q: "Você fez um Pix e percebeu minutos depois que era golpe. Qual é a primeira ação?",
        options: ["Esperar o banco perceber sozinho", "Ligar na hora para o banco pelo número oficial, contar o golpe e pedir a contestação e a tentativa de bloqueio", "Mandar mensagem ao golpista pedindo o dinheiro de volta"],
        answer: 1,
        why: "A chance de reter o valor depende da rapidez do aviso ao banco. Depois, guarde as provas, registre ocorrência e avise a família."
      }
    ],
    checklist: [
      "Verificação em duas etapas do WhatsApp ativada com PIN que só eu sei.",
      "Nunca entrego código de verificação que chega por SMS, para ninguém.",
      "Número novo pedindo dinheiro só recebe depois de palavra-código e ligação para o número antigo.",
      "Só considero Pix recebido quando o valor aparece no extrato do meu banco.",
      "Antes de enviar Pix, confiro o nome completo de quem vai receber.",
      "Se a “central do banco” ligar pedindo código ou Pix de segurança, desligo e ligo para o número do cartão.",
      "Roteiro de confirmação escrito e compartilhado com pelo menos uma pessoa da família."
    ],
    project: "Projeto da semana — roteiro de confirmação da família. Escreva em uma página, no caderno ou em nota do celular, o roteiro completo: a palavra-código combinada pessoalmente, a regra de ligar para o número antigo salvo, a conferência do nome de quem recebe e do extrato no aplicativo do banco, e a regra de esperar alguns minutos antes de qualquer Pix pedido por mensagem. Compartilhe o roteiro com pelo menos uma pessoa da família, explique cada passo com um exemplo fictício de golpe e faça uma simulação: a pessoa finge pedir dinheiro de um número desconhecido e você executa o roteiro até o fim. Ajuste o que ficar confuso e guarde a versão final em lugar fácil de achar. Critério de conclusão: roteiro escrito, compartilhado e testado em simulação com pelo menos uma pessoa da família."
  },
  4: {
    duration: "45 a 60 minutos de aula + prática da semana",
    intro: "Senha repetida é como usar a mesma chave na casa, no carro e no cofre: se alguém copiar uma, abre tudo. Vazamentos de sites acontecem toda hora, e a primeira coisa que um criminoso faz com uma senha vazada é testar a mesma senha no e-mail, no banco e nas redes sociais da vítima. Nesta aula você aprende a criar senhas longas e únicas sem precisar decorar dezenas delas, usando um gerenciador de senhas, e a fechar a porta com a verificação em duas etapas e os códigos de recuperação guardados em papel. A meta é clara: nenhuma conta importante com senha repetida ou fraca.",
    sections: [
      {
        h: "1. O que torna uma senha forte de verdade: tamanho e unicidade",
        body: "<p>Durante anos ensinaram que senha boa é uma mistura confusa de letras, números e símbolos, difícil de decorar e fácil de esquecer. Hoje a orientação dos especialistas, incluindo o CERT.br, é outra: <strong>o que mais protege é o tamanho e o fato de a senha ser única</strong>.</p><p>Uma frase longa, feita de palavras sem relação óbvia, é mais forte e mais fácil de lembrar que um código curto e embaralhado. Por exemplo, uma frase inventada como <code>rio azul corre devagar domingo</code> tem muitos caracteres e não aparece em lista de senhas comuns. Compare com <code>Senha@123</code>, que parece complexa, mas segue um padrão que os programas de tentativa conhecem de cor.</p><p>Evite o que qualquer pessoa descobre sobre você: data de nascimento, nome de filho ou de cachorro, time, cidade, sequência no teclado e palavras ligadas ao serviço, como o nome do banco dentro da senha do banco. E fuja das campeãs de vazamento, como <code>123456</code> e variações com o ano atual.</p><p>Mas o ponto decisivo é outro: <strong>cada conta importante precisa de uma senha diferente</strong>. Senha forte repetida em dez lugares continua sendo um ponto único de falha. É aqui que entra o gerenciador.</p>"
      },
      {
        h: "2. Gerenciador de senhas: uma chave-mestra para todas as outras",
        body: "<p>Um gerenciador de senhas é um cofre digital: ele guarda todas as suas senhas cifradas e só abre com uma senha-mestra, a única que você precisa decorar. Ao entrar em um site ou aplicativo, o gerenciador preenche usuário e senha para você. Ele também cria senhas longas e aleatórias para cada conta, do tipo que nenhum ser humano decoraria, e avisa quando uma senha está repetida ou fraca.</p><p>Escolha um gerenciador conhecido, baixado da loja oficial do celular ou do site oficial do fabricante, conferindo o nome do desenvolvedor antes de instalar. Crie a senha-mestra como uma frase longa que só você sabe, que não seja usada em nenhum outro lugar. Essa é a senha mais importante da sua vida digital: capriche nela e não a compartilhe.</p><p>Dois cuidados completam o cofre. Primeiro, ative o desbloqueio por impressão digital ou rosto no seu aparelho, se ele tiver, para o uso do dia a dia ficar rápido sem enfraquecer a senha-mestra. Segundo, entenda que <strong>se você esquecer a senha-mestra, nem a empresa do gerenciador consegue abrir o cofre</strong>, porque a cifra é feita com a sua senha. Por isso a frase-mestra precisa ser memorável para você e, como veremos, ter um apoio guardado em papel em lugar seguro.</p>"
      },
      {
        h: "3. Migrar as contas importantes sem virar uma maratona",
        body: "<p>Você não precisa trocar tudo em um dia. Comece pelas contas que, se invadidas, derrubam as outras. A ordem que faz sentido é esta:</p><ul><li><strong>E-mail principal:</strong> é para onde vão os links de “esqueci minha senha” de quase tudo. Quem controla seu e-mail, controla suas contas.</li><li><strong>Banco e contas de dinheiro:</strong> aplicativo do banco, carteira digital e loja onde o cartão fica salvo.</li><li><strong>WhatsApp e redes sociais:</strong> são a sua identidade para família e clientes, e o alvo dos golpes da aula anterior.</li><li><strong>Conta do celular e da loja de aplicativos:</strong> ela guarda fotos, contatos, backups e compras.</li></ul><p>Para cada conta, o ritual é o mesmo: entre pelo aplicativo ou favorito oficial, abra as configurações de segurança, troque a senha por uma nova gerada pelo gerenciador e salve no cofre. Se o serviço mostrar onde sua conta está conectada, encerre sessões de aparelhos que você não reconhece.</p><p>Faça duas ou três contas por dia. Em uma semana, o essencial está migrado, e as contas menores você ajusta quando for usá-las, sempre salvando a senha nova no gerenciador em vez de inventar outra variação da antiga.</p>"
      },
      {
        h: "4. Verificação em duas etapas: a segunda fechadura",
        body: "<p>A verificação em duas etapas, também chamada de 2FA, pede uma segunda prova além da senha: um código temporário, uma confirmação no aplicativo ou uma chave física. Mesmo que alguém descubra sua senha, sem essa segunda prova a porta não abre. É a defesa que mais reduz invasão de conta.</p><p>Existem formas diferentes, da mais forte para a mais fraca. <strong>Aplicativo autenticador:</strong> gera códigos que mudam a cada poucos segundos e funciona sem internet; é a opção recomendada para a maioria das contas. <strong>Confirmação no próprio aplicativo</strong>, como aprovar o acesso em um aparelho já conectado. <strong>Código por SMS:</strong> é melhor que nada, mas pode ser interceptado se o seu número for clonado ou transferido por golpe; use quando for a única opção.</p><p>Ative a verificação em duas etapas primeiro no e-mail, no WhatsApp, nas redes sociais e na conta do celular. No WhatsApp, ela é o PIN de seis dígitos que você já configurou na aula anterior. Guarde esse PIN no gerenciador, junto da conta, para não depender só da memória.</p><p>Regra de ouro que se repete: <strong>código de verificação é para você digitar, nunca para passar a outra pessoa</strong>. Nenhum suporte legítimo pede esse código.</p>"
      },
      {
        h: "5. Códigos de recuperação e o papel que salva",
        body: "<p>Ao ativar a verificação em duas etapas, muitos serviços oferecem <strong>códigos de recuperação</strong>: uma lista de códigos de uso único para você entrar na conta se perder o celular ou trocar de aparelho. Eles são a chave reserva da sua vida digital, e o lugar deles não é uma foto perdida na galeria nem uma conversa de WhatsApp.</p><p>O método simples e seguro é o papel. Anote ou imprima os códigos de cada conta importante, identifique a qual serviço pertencem, coloque em um envelope fechado e guarde em lugar seguro da casa, junto de documentos importantes. Papel não é invadido pela internet, não pede senha e funciona quando o celular quebra, some ou é roubado.</p><p>Vale o mesmo cuidado para a senha-mestra do gerenciador: se você tem medo de esquecê-la nos primeiros meses, escreva em papel guardado no mesmo envelope, sem escrever na frente para qual cofre ela serve. Com o uso diário, a frase fica na memória e o papel vira só reserva.</p><p>Avise uma pessoa de confiança onde fica o envelope, para uma emergência de verdade. E, se um dia usar um código de recuperação, gere uma lista nova depois, porque cada código só funciona uma vez.</p>"
      },
      {
        h: "6. Hábitos que mantêm o cofre fechado",
        body: "<p>Senha forte e 2FA resolvem a maior parte, mas alguns hábitos diários completam a proteção:</p><ul><li><strong>Não digite senha em link recebido.</strong> Entre pelo aplicativo ou favorito oficial, como você aprendeu na aula de links. O gerenciador ajuda aqui: ele só preenche a senha no endereço certo, então, se ele se recusar a preencher, desconfie da página.</li><li><strong>Bloqueie a tela do celular</strong> com PIN, desenho, impressão digital ou rosto, e deixe o bloqueio automático em tempo curto. Celular desbloqueado na mão de outra pessoa anula quase tudo.</li><li><strong>Não anote senhas em conversa, nota sem proteção ou foto.</strong> Lugar de senha é o gerenciador; lugar de código de recuperação é o envelope.</li><li><strong>Desconfie de pedido de senha “para ajudar”.</strong> Nem banco, nem suporte, nem “técnico” precisa da sua senha para resolver problema algum.</li><li><strong>Revise de tempos em tempos</strong> o relatório do gerenciador, que aponta senhas repetidas, fracas ou vazadas, e corrija uma por vez.</li></ul><p>Segurança boa não é um evento, é uma rotina curta. Com o cofre montado, manter fica fácil: cada conta nova já nasce com senha única gerada e, quando o serviço oferece, verificação em duas etapas ativada.</p>"
      }
    ],
    practice: [
      "Escolha um gerenciador de senhas conhecido e instale pela loja oficial do celular, conferindo nome e desenvolvedor antes de baixar.",
      "Crie a senha-mestra como uma frase longa e só sua, que não seja usada em nenhum outro lugar. Ative o desbloqueio por impressão digital ou rosto, se o aparelho tiver.",
      "Cadastre no gerenciador, primeiro, o seu e-mail principal e troque a senha dele por uma nova gerada pelo gerenciador, entrando pelo canal oficial.",
      "Ative a verificação em duas etapas do e-mail usando aplicativo autenticador, se disponível, e guarde os códigos de recuperação em papel.",
      "Migre o aplicativo do banco e as contas de dinheiro: senha nova e única salva no cofre, sem anotar em outro lugar.",
      "Ative a verificação em duas etapas no WhatsApp e nas redes sociais que você usa, salvando PINs e códigos no gerenciador.",
      "Coloque os códigos de recuperação em um envelope identificado, guarde junto de documentos importantes e avise uma pessoa de confiança onde ele fica.",
      "Abra o relatório de segurança do gerenciador e liste as senhas repetidas ou fracas que ainda existem, para corrigir duas ou três por dia."
    ],
    quiz: [
      {
        q: "Qual senha é mais forte para uma conta importante?",
        options: ["Senha@123, porque mistura letra, símbolo e número", "Uma frase longa inventada, usada só naquela conta", "Sua data de nascimento com o nome do cachorro"],
        answer: 1,
        why: "Tamanho e unicidade protegem mais que mistura curta e previsível. Dados pessoais são fáceis de descobrir, e padrão conhecido é testado primeiro pelos programas de tentativa."
      },
      {
        q: "Um site onde você tinha conta vazou senhas, e a sua senha lá era a mesma do e-mail. Qual é o risco?",
        options: ["Nenhum, porque o vazamento foi de outro site", "Criminosos testam a senha vazada no seu e-mail e em outros serviços", "O risco existe só se o site for de banco"],
        answer: 1,
        why: "Testar senhas vazadas em outros serviços é o ataque mais comum. Por isso cada conta importante precisa de senha única, guardada no gerenciador."
      },
      {
        q: "Para que serve a verificação em duas etapas?",
        options: ["Para entrar mais rápido nas contas", "Para exigir uma segunda prova além da senha, barrando quem só descobriu a senha", "Para compartilhar a conta com a família"],
        answer: 1,
        why: "Mesmo com a senha na mão, o invasor fica barrado sem o código temporário ou a confirmação no seu aparelho. É a segunda fechadura da conta."
      },
      {
        q: "Onde guardar os códigos de recuperação das contas importantes?",
        options: ["Em uma foto na galeria do celular", "Em uma conversa de WhatsApp com você mesmo", "Em papel, em envelope guardado em lugar seguro da casa"],
        answer: 2,
        why: "Código de recuperação serve justamente para quando o celular some ou quebra. Papel em lugar seguro não é invadido pela internet e continua acessível na emergência."
      },
      {
        q: "Você abre uma página parecida com a do seu e-mail e o gerenciador de senhas não preenche nada. O que isso pode indicar?",
        options: ["Que o gerenciador quebrou e você deve digitar a senha na mão", "Que o endereço pode ser falso, pois o gerenciador só preenche no site certo", "Que é hora de trocar de gerenciador"],
        answer: 1,
        why: "O gerenciador reconhece o domínio oficial. Se ele não preenche, confira o endereço letra por letra e entre pelo favorito ou aplicativo oficial."
      }
    ],
    checklist: [
      "Gerenciador de senhas instalado da loja oficial e protegido por frase-mestra longa e única.",
      "E-mail principal com senha única gerada pelo gerenciador e verificação em duas etapas ativa.",
      "Banco e contas de dinheiro sem senha repetida ou fraca.",
      "WhatsApp e redes sociais com verificação em duas etapas ativa.",
      "Códigos de recuperação guardados em papel, em envelope em lugar seguro.",
      "Tela do celular bloqueada com PIN, impressão digital ou rosto e bloqueio automático curto.",
      "Nenhuma senha anotada em conversa, foto ou nota sem proteção.",
      "Relatório do gerenciador revisado e lista de correções em andamento."
    ],
    project: "Projeto da semana — migração das contas importantes. Monte uma lista das suas contas em ordem de importância: e-mail principal, banco e dinheiro, WhatsApp e redes sociais, conta do celular e loja de aplicativos, e depois as demais. Para cada conta da lista, entre pelo canal oficial, troque a senha por uma nova gerada pelo gerenciador, salve no cofre, ative a verificação em duas etapas quando o serviço oferecer e anote os códigos de recuperação em papel. Trabalhe em ritmo sustentável, duas ou três contas por dia, marcando o que já foi feito. Ao final da semana, abra o relatório do gerenciador e confirme que não restou senha repetida ou fraca nas contas importantes. Critério de conclusão: nenhuma conta importante com senha repetida ou fraca, 2FA ativo nas contas principais e envelope de códigos guardado em lugar seguro."
  },
  5: {
    duration: "45 a 60 minutos de aula + prática da semana",
    intro: "Baixar um programa é convidar um desconhecido para dentro do seu aparelho. Um aplicativo útil e um arquivo malicioso chegam do mesmo jeito: um botão de baixar e uma promessa. Nesta aula você aprende a conferir a origem antes de baixar, seja um aplicativo da loja, um programa para o computador ou um projeto em um repositório de código, como os que você já viu no GitHub. Você vai olhar site oficial, reputação do projeto, licença, última atualização e os avisos do próprio projeto, para decidir com evidências, e não com promessa, se aquilo merece entrar no seu celular ou computador.",
    sections: [
      {
        h: "1. A pergunta certa antes de baixar: de onde isto veio?",
        body: "<p>Todo arquivo tem uma origem, e é ela que decide o risco. O mesmo programa pode ser seguro no site oficial do fabricante e perigoso em um site de downloads cheio de botões falsos, porque cópias podem vir alteradas, com propaganda agressiva ou com código malicioso escondido.</p><p>Antes de baixar, responda a quatro perguntas. <strong>Quem fez?</strong> Existe uma empresa, pessoa ou comunidade identificável por trás? <strong>Onde estou baixando?</strong> É o site oficial, a loja oficial do celular ou um endereço que chegou por mensagem? <strong>Por que chegou até mim?</strong> Você procurou o programa ou ele apareceu em anúncio, grupo ou vídeo prometendo vantagem? <strong>O que ele pede?</strong> As permissões e acessos combinam com o que ele diz fazer?</p><p>Regra simples para o celular: aplicativo se instala pela loja oficial do aparelho, conferindo nome e desenvolvedor, porque existem cópias com nome e ícone parecidos. Arquivo de instalação enviado por mensagem, grupo ou link de vídeo, fora da loja, é o caminho mais usado para espalhar aplicativo falso de banco e de entrega. Se alguém insistir para você instalar por fora da loja, trate como sinal de golpe até prova em contrário.</p>"
      },
      {
        h: "2. Site oficial e os botões falsos de baixar",
        body: "<p>No computador, o caminho seguro é o site oficial do fabricante, digitado por você ou salvo nos favoritos, como na aula de links. Sites de download de terceiros costumam encher a página de botões verdes escrito “baixar agora”, e só um deles, quando muito, é o arquivo certo. Os outros instalam instaladores próprios que empurram programas extras.</p><p>Sinais de página de download suspeita: muitos botões de baixar competindo, contagem regressiva, aviso falso de vírus pedindo instalação urgente, promessa de versão paga de graça e endereço com palavra a mais em relação ao oficial. Programa pago oferecido de graça fora do site do fabricante quase sempre cobra de outro jeito: propaganda, roubo de dados ou o aparelho virando parte de rede de ataques.</p><p>Quando baixar do site oficial, confira o nome do arquivo e, durante a instalação, leia as telas com calma. Desmarque ofertas de programas extras, barras de navegador e “otimizadores”. Instalador apressado, clicando em avançar sem ler, é como assinar contrato sem olhar as letras pequenas.</p>"
      },
      {
        h: "3. Repositórios de código: o que olhar antes de confiar",
        body: "<p>Repositório é a pasta pública de um projeto de código, muito comum em plataformas como o GitHub. É onde você encontra programas abertos, listas, ferramentas e também projetos abandonados ou maliciosos disfarçados de úteis. Antes de baixar qualquer coisa de um repositório, faça uma leitura de cinco minutos:</p><ul><li><strong>Descrição e documentação:</strong> o projeto explica o que faz, para quem serve e como instalar? Projeto sério tem um texto de apresentação claro, geralmente chamado README. Projeto sem explicação nenhuma pede confiança cega.</li><li><strong>Quem mantém:</strong> a conta do autor tem outros projetos, histórico e nome reconhecível, ou foi criada ontem só para aquilo? Comunidade ativa, com várias pessoas participando, pesa a favor.</li><li><strong>Última atualização:</strong> projeto parado há anos pode ter falhas de segurança conhecidas e não corrigidas. Veja a data dos últimos envios de código e se as questões abertas recebem resposta.</li><li><strong>Reputação:</strong> quantas pessoas usam, marcam como favorito e relatam problemas? Comentários e questões abertas mostram se o projeto funciona e como o autor trata quem encontra erro.</li><li><strong>Avisos do próprio projeto:</strong> leia os recados no topo da descrição. Às vezes o próprio autor avisa que o projeto é experimental, que não deve ser usado com dados reais ou que foi descontinuado. Ignorar o aviso do autor é risco assumido sem necessidade.</li></ul><p>Nenhum item sozinho decide. Um projeto pequeno e novo pode ser honesto, e um projeto famoso pode ter uma cópia falsa com nome parecido. O conjunto de evidências é que sustenta a decisão.</p>"
      },
      {
        h: "4. Licença: o que você pode fazer com aquilo",
        body: "<p>Licença é o texto que diz o que o autor permite fazer com o projeto: usar, copiar, modificar, vender, desde que cite a origem, e assim por diante. Em repositórios sérios, a licença aparece em arquivo próprio e também indicada na página do projeto.</p><p>Para a sua segurança e para o seu aprendizado, três leituras importam. <strong>Existe licença?</strong> Sem licença, em regra você não tem permissão clara para usar e redistribuir o código, mesmo que ele esteja visível. <strong>A licença combina com o seu uso?</strong> Algumas permitem uso comercial, outras pedem que trabalhos derivados mantenham a mesma licença, outras exigem só o crédito ao autor. <strong>Você entendeu o básico?</strong> Se pretende publicar um site ou produto usando código de outra pessoa, respeitar a licença é o que separa reaproveitar de apropriar.</p><p>Licença não é garantia de segurança, porque ela trata de direitos, não de qualidade do código. Mas projeto sem licença, sem autor identificável e sem documentação junta três sinais fracos ao mesmo tempo. Para estudo pessoal, prefira projetos com licença clara e conhecida.</p>"
      },
      {
        h: "5. Permissões e comportamento: o programa pede o que precisa?",
        body: "<p>Depois da origem, olhe o pedido. Um aplicativo de lanterna não precisa ler seus contatos; um editor de foto não precisa acessar suas mensagens; um jogo simples não precisa controlar acessibilidade do aparelho. Permissão exagerada é sinal de que o programa quer mais do que entrega, seja para vender dados, seja para golpe.</p><p>Algumas permissões merecem atenção redobrada no celular: <strong>acessibilidade</strong>, que pode ler a tela e tocar por você; <strong>instalar aplicativos de fontes desconhecidas</strong>, que abre a porta para arquivos fora da loja; <strong>ler mensagens SMS</strong>, onde chegam códigos de verificação; e <strong>aparecer sobre outros aplicativos</strong>, truque usado para desenhar tela falsa de banco por cima da verdadeira.</p><p>Negue o que não fizer sentido e veja se o aplicativo continua funcionando para o essencial. Programa honesto explica por que pede cada acesso e aceita um não. Programa que trava tudo até você liberar tudo está te pressionando, e pressão, você já sabe, é linguagem de golpe.</p><p>O mesmo vale para arquivo recebido: documento que pede para ativar macros, planilha que manda baixar outro programa e arquivo compactado com senha enviada na mesma mensagem são clássicos de entrega de código malicioso. Na dúvida, não abra e confirme com quem enviou por outro canal.</p>"
      },
      {
        h: "6. Decidir com evidências: baixar, esperar ou não baixar",
        body: "<p>No fim, toda decisão de download cai em três caixas. <strong>Baixar:</strong> origem oficial conferida, autor identificável, projeto mantido, licença clara, permissões coerentes. <strong>Esperar e pesquisar mais:</strong> faltam informações, o projeto é novo, os comentários são poucos; você procura opiniões fora da página do projeto e volta depois. <strong>Não baixar:</strong> origem duvidosa, promessa boa demais, pressão para instalar por fora da loja, avisos do autor ignorados pela propaganda, permissões abusivas.</p><p>Um hábito que protege muito é manter o aparelho atualizado e com a proteção que já vem nele ativada, além de fazer cópia de segurança dos arquivos importantes. Se algo der errado, atualização reduz as falhas conhecidas e a cópia de segurança transforma desastre em inconveniente.</p><p>E guarde a frase que resume a aula: <strong>promessa não é evidência</strong>. Quem quer que você baixe algo tem que mostrar origem, autor, histórico e licença. Se a única prova é um vídeo animado e um botão piscando, a decisão segura é não baixar.</p>"
      }
    ],
    practice: [
      "Abra a loja oficial do seu celular, procure um aplicativo que você já usa e confira nome exato e desenvolvedor. Compare com uma cópia parecida que aparecer na busca, sem instalar.",
      "Revise os aplicativos instalados e anote três que você não reconhece ou não usa mais. Desinstale os que não fazem falta.",
      "Nas configurações de privacidade, veja quais aplicativos têm acesso a contatos, mensagens e acessibilidade. Retire o acesso de quem não precisa dele para funcionar.",
      "Confira se a instalação de aplicativos de fontes desconhecidas está desligada ou restrita no seu celular.",
      "Escolha um repositório de código qualquer, de um tema que te interessa, e leia a descrição completa, procurando autor, última atualização e avisos do projeto.",
      "Localize a licença desse repositório e resuma em uma frase o que ela permite: usar, modificar, vender, citar o autor.",
      "Leia as questões abertas e os comentários recentes do projeto e anote se o autor responde e se há relatos de problema grave.",
      "Escreva um parecer curto desse repositório, com o modelo do projeto da semana, antes de decidir baixar qualquer arquivo dele."
    ],
    quiz: [
      {
        q: "Um vídeo promete um aplicativo de banco “atualizado” e manda o arquivo de instalação por mensagem, fora da loja oficial. Qual é a decisão segura?",
        options: ["Instalar, porque o vídeo mostrou funcionando", "Não instalar e usar só o aplicativo baixado da loja oficial, conferindo o desenvolvedor", "Instalar e apagar depois de usar"],
        answer: 1,
        why: "Arquivo de instalação fora da loja é o caminho clássico do aplicativo falso de banco. Banco se usa pelo aplicativo oficial da loja, com desenvolvedor conferido."
      },
      {
        q: "Em um repositório de código, qual conjunto de sinais pesa a favor de confiar?",
        options: ["Descrição clara, autor identificável, atualização recente e licença visível", "Promessa de ganho rápido e botão de baixar piscando", "Nenhuma documentação, mas muitos elogios de contas novas"],
        answer: 0,
        why: "Confiança vem de evidências: quem mantém, há quanto tempo, com que documentação e sob qual licença. Promessa e elogio sem histórico não provam nada."
      },
      {
        q: "Um aplicativo de lanterna pede acesso aos seus contatos, às mensagens SMS e à acessibilidade do aparelho. O que isso indica?",
        options: ["Que o aplicativo é completo e profissional", "Permissões exageradas para a função; negue e considere não usar", "Que o celular está com defeito"],
        answer: 1,
        why: "Permissão tem que combinar com a função. Acessibilidade e leitura de SMS são acessos sensíveis, usados em golpes para ler códigos e controlar a tela."
      },
      {
        q: "Um projeto de código não tem licença nenhuma indicada. O que isso significa para você?",
        options: ["Que pode usar e vender livremente, porque está público", "Que não há permissão clara de uso e redistribuição, mesmo com o código visível", "Que o projeto é automaticamente seguro"],
        answer: 1,
        why: "Código visível não é código livre. Sem licença, falta a permissão do autor para usar e redistribuir; para estudo e publicação, prefira projetos com licença clara."
      },
      {
        q: "O autor de um repositório avisa no topo da descrição que o projeto é experimental e não deve ser usado com dados reais. Um grupo divulga o projeto como solução pronta para ganhar dinheiro. Em quem acreditar?",
        options: ["No grupo, porque muita gente está compartilhando", "No aviso do próprio autor, e tratar a divulgação como promessa sem evidência", "Em ninguém; baixar e testar com a conta do banco"],
        answer: 1,
        why: "O aviso do autor é evidência direta sobre o estado do projeto. Divulgação animada em grupo é promessa, e promessa não substitui conferência de origem e de riscos."
      }
    ],
    checklist: [
      "Só instalo aplicativo pela loja oficial, conferindo nome e desenvolvedor.",
      "Não instalo arquivo enviado por mensagem ou link de vídeo fora da loja.",
      "Antes de baixar programa, confiro se estou no site oficial do fabricante.",
      "Em repositório, leio descrição, autor, última atualização e avisos do projeto.",
      "Confiro a licença antes de usar ou republicar código de outra pessoa.",
      "Nego permissões que não combinam com a função do aplicativo.",
      "Instalação de fontes desconhecidas desligada ou restrita no celular.",
      "Decido baixar ou não baixar com evidências anotadas, não com promessa."
    ],
    project: "Projeto da semana — parecer de um repositório. Escolha um repositório de código de um tema que te interessa, de preferência um que você cogitaria usar em um site ou estudo. Sem baixar nem executar nada, escreva um parecer curto respondendo: o que o projeto é e para que serve; quem mantém e há sinais de comunidade ativa; quando foi a última atualização; qual é a licença e o que ela permite; quais avisos o próprio autor faz; o que dizem as questões abertas e os comentários recentes; e quais riscos você enxerga para o seu aparelho e seus dados. Termine com a decisão fundamentada: baixar, esperar e pesquisar mais, ou não baixar, explicando quais evidências pesaram. Guarde o parecer junto das suas notas do curso; ele vira modelo para as próximas decisões. Critério de conclusão: parecer escrito com decisão baseada em evidências, não em promessa."
  }
});
