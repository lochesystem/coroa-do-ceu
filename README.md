# Coroa do Céu • Twin Tails
### Alfa 0.21.0

[Jogar no navegador](https://lochesystem.github.io/coroa-do-ceu/?v=0.21.0) · [Servidor das salas](https://coroa-do-ceu.onrender.com/health)

Dispute uma única coroa na Baía da Coroa. Decole, atravesse o marcador dourado e sobreviva por cinco minutos. O piloto que acertar o tiro fatal fica com a coroa. O tempo reinicia a cada transferência, exceto quando a sala escolhe **Tempo herdado**. Em caso de colisão fatal a coroa fica livre. Quem cai vê a cena por fora e volta à garagem em cinco segundos.

## Martelo 07 • 0.21.0

Em Aeronaves, escolha 07 Martelo. O quinto modelo tem casco de 165 HP e rolagem de 75°/s. As turbinas ficam sob as asas. A cabine possui ajuste de assento independente e comandos reversíveis. Em salas com o Martelo, todos devem usar uma versão compatível.

Os arquivos Jet4 e Cabin4 usam o índice 4 da frota. Para gerar o exterior, use `blender -b -P tools/martelo.py`. Para a cabine, use `blender -b -P tools/fleet.py -- --martelo`. Valide as folgas com `blender -b --python-exit-code 1 -P tools/clearance.py`.

## Guia interativo no Quest • 0.20.5

Em voo, segure Y por 0,6 segundo. Solte Y, teste os botões e veja os destaques no desenho de cada controle. Solte os comandos e toque novamente em Y para retomar. Um toque rápido em Y durante o voo continua abrindo o menu, onde também há a opção Controles. Quando aberto pelo menu, Y volta ao menu.

O desenho acompanha a mão do manche e a opção de retenção. Para voltar a pilotar com as alavancas físicas, segure-as novamente. O guia pausa o treino, os percursos e as partidas locais. Em salas online, o voo continua e você ainda pode ser atingido.

## Velocidade • 0.20.4

As quatro aeronaves chegam a 1.700 km/h em voo nivelado com a potência em 100%. Nitro e Impulso elevam a meta a 5.100 km/h sem acumular. A aceleração e a rolagem variam por modelo. A saída automática usa 84%. Reduza a potência antes das curvas fechadas. Os bots conservam o ritmo anterior de combate.

Rode `node speed-test.mjs` para verificar aceleração, frenagem, tiros e colisões na ponte.

## HUD de cabine em VR • 0.20.3

O fundo do placar passa de 60% a 26% de opacidade em voo. Volta a ganhar contraste na decolagem, ao mudar o placar e nos segundos finais. No Esquadrão, VOCÊ identifica a equipe à esquerda. Os avisos de equipamento aparecem no visor apenas com o item disponível. O instrumento físico continua indicando a reserva de nitro.

## Visibilidade • 0.20.2

A névoa marítima está mais transparente nos rasantes. Os 48 bancos continuam nas três arenas. A redução de densidade também vale para a aquisição de alvos e a visão dos bots. As bordas das nuvens ficaram mais leves, enquanto seus núcleos ainda permitem despistar adversários. O vento e a turbulência preservam a intensidade anterior.

## Equipes, bots e desempenho • 0.20.1

Em Jogar, escolha Casual (padrão) ou Veterano. Em Multiplayer, quem cria a sala pode alternar entre as duas dificuldades ou desligar os bots. No Casual os bots demoram a reagir a pilotos humanos, antecipam menos o movimento, encurtam as rajadas e só disparam a metralhadora contra eles abaixo de 650 m. Veterano mantém o comportamento anterior. As armas dos jogadores têm o mesmo dano nos dois níveis.

O placar destaca seu time à esquerda. Confira também o aviso na sala, na saída do hangar e na pausa. As aeronaves distantes usam uma malha compartilhada por modelo, com dois limites de distância (simplificação além de 390 m e retorno abaixo de 345 m). O oceano usa uma grade mais leve acima de 420 m e recupera os detalhes abaixo de 350 m. Em VR o painel de instrumentos é atualizado até 36 vezes por segundo e o monitor do espectador até 30 vezes por segundo. A mira e a câmera do piloto seguem o ritmo de renderização.

Rode `node detail-test.mjs` para conferir silhuetas e comparar tiros dos bots numa trajetória controlada. Teste online local com `node battle-room.mjs` e o servidor em execução.

## Combate • 0.20.0

Em **Jogar**, escolha o modo e decole. Em **Multiplayer**, o anfitrião alterna a opção **Modo** antes de criar a sala. Sem bots, é preciso ter pelo menos dois pilotos.

- **Esquadrão** • Azul contra Laranja. A equipe do jogador aparece primeiro. Cada traço aceso representa um piloto vivo. A bolha com + indica aliado e o losango indica adversário. Derrube os rivais ao mesmo tempo ou lidere em abates aos cinco minutos. O retorno demora 5, 8, 11, 14, 17 e até 20 s.
- **Último Sobrevivente** • Uma vida. A 3:00 e 1:00 do fim o domo encolhe. Fora dele perde-se 9% do casco máximo por segundo e 20% no último minuto. No fim, vencem os sobreviventes por abates, fração do casco e proximidade do centro, nessa ordem.
- **Observação** • No Quest, use X/A ou aponte para os botões. No GameSir use LB/RB, no teclado as setas laterais e no celular toque em Anterior ou Próximo. No Esquadrão só é possível seguir aliados vivos.

[Prompt e critérios de aceite](docs/Combate-0200.md). Rode `node battle-test.mjs` e, com o servidor local ativo, `node battle-room.mjs`.

## Mãos livres em VR • 0.19.1

A palma acompanha o centro do controle e o eixo da mão segue a direção de apontar, preservando a rotação do pulso. As poses encaixadas permanecem independentes.

## Luvas e inspeção em VR • 0.19.0

Em **Aeronaves**, o painel fica à esquerda. Aponte qualquer controle para a plataforma, segure o gatilho e arraste ao redor do centro. A borda muda de ciano para dourado durante a rotação. Solte e pegue de novo para continuar o giro. A primeira mão a segurar a base controla a rotação.

Escolha **Explorar hangar** para ocultar o menu e atravessar livremente o espaço de exposição. O analógico esquerdo desloca o piloto em relação ao olhar. O direito sobe, desce e vira em passos de 30°. X retorna ao ponto inicial. B ou Y restaura o painel. A nave fica na base enquanto você se move. O modo de inspeção é exclusivo do VR.

As luvas usam 15 articulações por mão. O gatilho dobra o indicador, o botão de empunhadura fecha os demais dedos e o contato com os botões move o polegar. A pose de pegada depende do controle escolhido. As sombras de contato nas alavancas e no interior usam aproximações locais, sem renderizar um segundo mapa de sombras para cada olho. Os materiais usam as texturas de superfície de finishes.js.

Edite [Pilot.blend](assets/Pilot.blend) ou regenere o modelo com `blender -b --python-exit-code 1 -P tools/pilot.py`. O gerador substitui o arquivo de trabalho e o GLB. Execute `node pilot-test.mjs` para conferir as articulações e o giro da base.

## Atmosfera viva • 0.18.0

Os 48 bancos de nuvens e neblina se deslocam com o relógio da partida nas três arenas. Na baía, passe sob a ponte para ver a névoa marítima. Suba a 1.500 m para observar a cobertura por cima. As aberturas mudam durante o voo. O vento varia com posição e altura. O indicador mostra a componente lateral em relação à cabine. O marcador dourado acompanha a trajetória em relação ao solo. A velocidade do painel continua sendo relativa ao ar.

O vento perde força perto do chão e durante a saída automática. As encostas expostas geram correntes ascendentes. Rajadas e a esteira atrás de outro piloto desviam mais a Andorinha que a Condor. A esteira aproxima os últimos 205 m pela direção atual do líder. O sistema não desloca a câmera do headset.

Uma coluna de nuvem densa interrompe a perseguição e a aquisição de alvos. A coroa continua sinalizada e um míssil lançado mantém a orientação. O jogo estima a visibilidade com volumes suaves, sem depender da qualidade gráfica local. Não há chuva nem relâmpagos.

O arquivo de densidade e iluminação é gerado por `python tools/cloud-volume.py` com NumPy e SciPy. A renderização usa um lote de volumes, até seis amostras por raio em celulares e Quest e onze em desktop. Sombras no terreno e no oceano usam a projeção aproximada dos bancos. Execute `node weather-test.mjs`, `node trials-test.mjs` e, com o servidor ativo, `node testflight.mjs`. O piloto dos testes de circuito calcula a correção de vento até o próximo aro. Os critérios de pontuação permanecem os mesmos.

## Física de voo • 0.17.0

No voo livre, incline as asas e puxe o manche para fechar a curva. A sustentação gira com as asas e a trajetória pode perder altura. O símbolo dourado indica a direção do deslocamento quando se afasta da mira. Se aparecer ESTOL, alivie o manche e recupere velocidade. Reserve altura para sair de mergulhos, especialmente com a Condor.

[Prompt, equações, parâmetros e ensaios](docs/Prompt-Fisica-0170.md)

## Turbinas e encaixes • 0.16.0

[Condor com motores traseiros](docs/condor-0160.jpg)

A Condor ganhou dois motores elevados na parte traseira da fuselagem, com entradas de ar livres e suportes próprios. Os quatro aviões têm rotores de 13 pás na saída. A Condor também tem rotores nas entradas. A rotação visual aumenta com a velocidade e é limitada para reduzir a impressão de giro invertido. O brilho foi reduzido em voo normal para preservar a leitura das pás.

Depois de gerar os modelos, execute `blender -b --python-exit-code 1 -P tools/clearance.py` para verificar interseções entre peças móveis e a estrutura fixa, e também entre pares de peças móveis. O teste usa posições discretas e não detecta sobreposição entre peças fixas da mesma malha. Execute `node airframe-test.mjs` para conferir eixos, rotações e alinhamento dos efeitos de propulsão.

## Superfícies móveis • 0.15.0

Em **Aeronaves**, observe a sequência de verificação da rolagem, arfagem, guinada e flaps a cada nove segundos. Durante o voo, o manche e o leme movem as peças. Os flaps recolhem conforme o avião acelera. A Andorinha também usa canards e a Arraia mistura rolagem e arfagem nos elevons.

Os ângulos são visuais e não modificam os controles, a física ou o protocolo de rede. Outros pilotos, fantasmas e replays sem comandos gravados usam a variação de orientação para estimar os movimentos. A verificação de solo é uma demonstração.

Para regenerar os quatro modelos com os eixos de articulação, execute `blender -b -t 3 -P tools/fleet.py -- --jets-only`. Valide com `node airframe-test.mjs`.

## Portão do hangar • 0.14.2

O portão sobe suavemente nos últimos 2,4 segundos da contagem. Os sinalizadores liberam a pista na largada. A mesma animação acompanha a contagem de retorno ao hangar.

## Texturas de manutenção • 0.14.1

[Uniformes](docs/equipe-0141.jpg) · [Caixas de ferramentas](docs/caixa-0141.jpg)

Equipe, caixas e suprimentos compartilham uma textura gerada na abertura do jogo. As cores de cada item e os sinais de decolagem foram preservados.

## Oficinas • 0.14.0

[As quatro oficinas](docs/oficinas-0140.jpg) · [Antes e depois](docs/hangar-0140.jpg) · [Equipe de pista em movimento](docs/equipe-0140.mp4)

Em **Aeronaves**, troque de avião para ver as cores, os emblemas e o equipamento da oficina. Andorinha usa azul, Falcão vermelho, Condor amarelo e Arraia turquesa. Na saída, acompanhe os bastões dos sinalizadores. Eles passam do vermelho ao verde quando a pista é liberada.

O piso, as paredes e o portão têm texturas de uso e acabamento metálico. Luminárias, reflexos e sombras de contato dão profundidade à oficina. Só a base mais próxima exibe a equipe e o equipamento detalhado. Os mecânicos são decorativos e não alteram as colisões. O vídeo usa uma câmera de demonstração próxima à equipe.

Para reconstruir as peças no Blender, execute `blender -b -t 2 -P tools/workshop.py` na raiz. Para testar as oficinas, execute `node workshop-test.mjs`.

## Replay compartilhável • 0.13.0

Ao terminar uma das 30 fases, inclusive por impacto ou tempo esgotado, abra **Gravar replay**. No Quest, **Sair do VR e gravar replay** encerra a sessão imersiva e abre os controles no navegador. Escolha a visão do piloto ou a terceira pessoa e toque em **Gerar vídeo**. Voos feitos em VR usam a posição e a orientação registradas do óculos em uma imagem 2D. A câmera externa segue o avião. O replay reconstrói o cenário e o som do jogo, sem gravar o microfone, as mãos ou as notificações.

Mantenha a página visível até aparecer a prévia. Use **Compartilhar** e escolha o WhatsApp no menu do aparelho ou **Baixar** para anexar o arquivo manualmente. Se o aplicativo não aceitar WebM como vídeo, envie como documento. Salve o arquivo antes de trocar a câmera ou sair do editor. A tentativa fica em memória enquanto estiver nos resultados e não substitui o fantasma do melhor tempo.

A exportação usa 1280 × 720 com o perfil gráfico leve. O caminho WebCodecs gera 30 quadros por segundo do voo e sincroniza o áudio separadamente. Prioriza MP4 com H.264 e AAC e aceita WebM com VP8 e Opus. Sem codificação quadro a quadro, o jogo tenta captura em tempo real com MediaRecorder, sujeita ao desempenho do aparelho. Os componentes de montagem de arquivos têm [licenças MIT](LICENSE-muxers.txt).

## Contrarrelógio com fantasma • 0.12.0

[Menu e voltas nos Fiordes e na Caldeira](docs/fantasma-0120.jpg)

Em **Circuito de aros**, use **Trocar arena** para alternar entre Baía da Coroa, Fiordes da Aurora e Caldeira Rubra. Cada mapa tem 10 percursos, 30 estrelas e progressão independente. A seleção de arena também vale para o voo livre e o combate.

O botão **Fantasma** mostra ou oculta o melhor voo gravado naquela fase. O jogo grava as conclusões válidas mesmo com a exibição desligada. O avião translúcido repete a trajetória e a orientação do voo, sem colisões. Os dois rastros encurtam ao se aproximar. A diferença no último aro é positiva quando você está atrás e negativa quando está à frente.

O navegador guarda as trajetórias localmente. Recordes da versão anterior mantêm tempo, pontos e estrelas. Como não tinham trajetória, o primeiro voo concluído após a atualização vira o fantasma e só é substituído por uma gravação mais rápida. O tempo do fantasma aparece abaixo do botão, separado do recorde histórico. Se faltar espaço para a trajetória, ela só fica disponível na sessão.

## Circuito de aros • 0.11.2

[Antes e depois](docs/aros-0112.jpg). O diâmetro de passagem diminuiu um terço nas dez fases. Começa com 208 m e diminui 8 m por fase até 136 m. A abertura visível e a área de pontuação usam o mesmo raio. Os trajetos, tempos de classificação e recordes anteriores foram preservados.

## Manche lateral • 0.11.1

[Conferir as quatro cabines](docs/manches-0111.jpg). Andorinha, Condor e Arraia agora seguem a posição do Falcão. O jogo lê o encaixe do modelo, espelha os comandos para canhotos e aplica os ajustes de altura e distância de cada aeronave.

## Cabines • 0.11.0

[Antes e depois da Andorinha](docs/cabine-0110.jpg) · [As quatro cabines](docs/cabines-0110.jpg)

As capturas mostram a câmera do piloto simulada no navegador. As quatro aeronaves mantêm o assento e os pivôs de controle. Removemos as chaves decorativas e os mostradores fixos. O painel agora indica o nitro junto à potência e mantém o calor da metralhadora no modo de combate.

Para gerar só os interiores, rode `blender -b -t 2 -P tools/fleet.py -- --cabins-only`. O Blender grava coordenadas UV e oclusão nos vértices. O cliente gera as texturas de cor, rugosidade e relevo uma vez e compartilha os mapas entre as aeronaves. A luz indireta é aproximada com iluminação hemisférica e reflexos do céu e da superfície de cada arena.

## Arenas • 0.10.0

Abra **Arenas** na tela inicial ou escolha o cenário em **Jogar**, **Treino livre** ou **Multiplayer**. A seleção tem prévia em 3D e fica salva no navegador. Nas salas online, o anfitrião define o mapa antes de criar a sala. O Circuito de Aros tem rotas próprias em cada arena.

- **Baía da Coroa** mantém a cidade, a ponte, o arco e as rotas dos barcos.
- **Fiordes da Aurora** tem vales de gelo, passagens transversais e um canal sinuoso.
- **Caldeira Rubra** tem ilhas vulcânicas, crateras e mar aberto ao pôr do sol.

[Fiordes da Aurora](docs/fiordes.jpg) · [Caldeira Rubra](docs/caldeira.jpg)

A grade do domo usa projeção estereográfica para evitar a concentração de linhas no topo. As nuvens perdem opacidade nas bordas da textura e perto da vertical. A camada alta do céu usa ruído contínuo com escalas rotacionadas.

As novas arenas usam a mesma triangulação no navegador e no servidor. Execute `node arenas-test.mjs` para validar alturas, colisões, decolagens, caixas e bots. Com o servidor local iniciado, execute `node testserver.mjs ws://127.0.0.1:8080 1` para os Fiordes e repita com 2 para a Caldeira.

## Circuito de aros • 0.9.0

No menu inicial, abra **Circuito de aros**, escolha a aeronave e toque em **Decolar**. Os dez percursos solo de cada arena partem do hangar após três segundos de contagem. O mapa mostra a rota e os três tempos de classificação. Uma estrela libera o percurso seguinte. Os melhores tempos, pontuações e estrelas ficam salvos no navegador deste dispositivo.

O aro dourado é o alvo atual. Os azuis antecipam a rota e o verde marca a chegada. Se perder um aro, siga a seta para voltar. Cada passagem vale 100 pontos, ou 150 se passar pelos 35% centrais do raio. A chegada rende mais 10 pontos por segundo restante até o limite de uma estrela. O tempo determina as estrelas. Um impacto encerra a tentativa após o replay. No menu de pausa, é possível recomeçar no hangar.

Use o manche e a manete no Quest, os analógicos no GameSir ou as setas e A/D no PC. No celular sem controle, arraste na metade direita para usar o leme. O turbo continua disponível. As armas ficam desativadas.

![Circuito de aros na Baía da Coroa](docs/circuito.jpg)

Execute `node trials-test.mjs` para validar os dez trajetos com as quatro aeronaves, as metas de tempo, as colisões e a pontuação.

## Suavização do multiplayer • 0.8.1

O servidor prepara uma atualização por sala e confirma o instante do último comando processado. O cliente usa network.js para reaplicar movimentos pendentes e corrigir posição e rotação gradualmente. A previsão para após 250 ms sem pacotes. Colisões, tiros, coletas e resultados continuam sob controle do servidor. A primeira conexão pode demorar enquanto o serviço do Render inicia.

Execute `node network-test.mjs` para comparar as correções por quadro com a versão 0.8.0 em voo reto a 200 m/s. O teste simula atrasos variáveis nos dois sentidos a 60, 72 e 90 Hz. Mede regularidade de movimento, sem medir FPS ou latência real do headset.

## Perseguição e armamento • 0.8.0

No Quest, deixe o manche neutro e toque em **B** para seguir o rival visível mais próximo à frente, até 1.200 m. Acelere e atire manualmente. Toque em B de novo ou mova o manche ou leme para assumir o controle. No celular, toque em **SEGUIR**. A assistência desliga se detectar um obstáculo à frente e não desvia por conta própria.

O painel mostra dois espaços independentes. **A** usa o utilitário indicado. Para disparar o míssil, alinhe o alvo a menos de 850 m, segure o **gatilho esquerdo** por cerca de 1,3 s e solte quando aparecer **TRAVADO**. No modo canhoto, use o gatilho direito. A perseguição é opcional. No treino livre você já começa com escudo e míssil.

## Patrulha da baía • 0.7.2

As seis lanchas navegam aos pares em três circuitos contínuos. As mais rápidas cruzam o vão central da ponte a 15 m/s. Outras contornam o farol a 11 m/s e percorrem a costa oeste a 13 m/s. A espuma acompanha a direção do casco.

A simulação calcula as rotas pelo tempo da partida. Aviões, projéteis e câmeras consultam as mesmas posições. O replay usa o instante gravado. Salas conectadas a um servidor anterior mantêm as posições fixas até a atualização do servidor. Execute `node boats-test.mjs` para verificar rotas e colisões.

## Rasantes e armamento • 0.7.1

No treino livre, voe baixo sobre o mar. A espuma e as gotas crescem com a velocidade e a proximidade das ondas. Use a câmera externa para ver o rastro nas curvas. A pressão começa acima de 306 km/h e desaparece a 57 m da superfície. O míssil Lança tem propulsão e rastro próprios. As rajadas usam traçantes, clarão na boca da arma e faíscas no alvo. A atualização é visual e mantém a simulação do servidor.

Para testar, execute `node tests.mjs` e `node effects-test.mjs`. Para reconstruir o modelo na raiz do projeto, use `blender -b -P tools/missile.py`.

## Luz, som e controles • 0.7.0

Em **Opções**, ajuste Música, Efeitos e Motores de 0 a 100% com os botões de menos e mais. O volume de Motores inicia em 30% e inclui o som do turbo. No Quest, X aciona a pós-combustão assim que é pressionado. A centralização fica a cargo do headset ou do ajuste de assento.

Em tela, **Luz e sombras** alterna entre Leve, Cinema e Ultra. O modo Leve usa os materiais PBR, o mapa de normais das rochas, a oclusão pré-calculada e a névoa exponencial. O modo Cinema adiciona sombras solares estáticas com filtro PCF, oclusão por amostragem de profundidade, raios solares em espaço de tela, bloom e curva ACES Filmic. O buffer usa HDR e MSAA de até 4 amostras conforme suporte do dispositivo. O modo Ultra aumenta o limite do buffer de 2,35 para 4,15 megapixels e suaviza o fundo no menu do hangar. A vinheta fica restrita à vista externa com pós-processamento. O celular inicia no modo Leve e o WebXR sempre usa o modo Leve.

Consulte o [prompt de revisão visual](docs/prompt-visual.md) para reproduzir a comparação. Com o servidor local rodando, execute `node testflight.mjs` para verificar a rolagem e o turbo com dois clientes.

## Voo livre e turbo • 0.6.0

**Rolagem livre** vem ativa inclusive na primeira abertura depois da atualização. A preferência pode ser alterada em Opções. Centralizar o manche interrompe o giro e conserva a inclinação. A decolagem assistida só eleva o nariz até o primeiro comando de direção. A correção junto ao domo e o estol continuam ativos.

Para usar o turbo, alcance 245 km/h e mantenha o comando pressionado. A barra dura três segundos. A recarga começa após um segundo e leva oito segundos do vazio até a carga completa. Quando esgotar, solte antes de acionar de novo. O Impulso da caixa tem prioridade e poupa o reservatório. O desfoque radial pode ser desligado em Opções e fica sempre desativado no WebXR.

As turbinas em propulsion.js usam pulsos luminosos ao longo dos jatos. A malha do relevo e o teto do arco usam os mesmos dados do servidor. Para recriar o atlas de seis nuvens iluminadas, execute `python tools/clouds.py` com NumPy, SciPy e Pillow. O cliente distribui 56 nuvens em três camadas com movimento e paralaxe. A iluminação foi pré-calculada para economizar processamento durante o voo.

## Mar da baía • 0.5.0

Em **Treino livre**, decole da pista 1 e desça em direção ao vão central da ponte. Observe a espuma nas cristas e a mudança de cor nas margens do farol.

O módulo `ocean.js` combina cinco ondas de Gerstner, quebra por compressão do jacobiano horizontal, espuma de contato, reflexos aproximados do céu e da ponte e absorção por canal de cor. A profundidade visual usa o relevo e a distância até a terra. A malha concentra os vértices perto da câmera e os dois olhos compartilham a mesma superfície. Não há uma segunda renderização da cena para o reflexo.

Os seis barcos usam quatro amostras da superfície por casco. As ondas são visuais e não alteram a câmera, o controle ou a simulação de colisões. A referência de colisão no mar continua em zero, inclusive no multiplayer. A flutuação usa o relógio local.

## Baía da Coroa • 0.4.0

A ponte suspensa está diante da pista 1. Há um canal navegável sob o tabuleiro e um vão entre as duas linhas de cabos. Entre em **Treino livre** para percorrer a cidade, o arco central, o farol e as ilhas.

### Modelagem e exportação

Na raiz do projeto, com as dependências instaladas, execute em sequência

```sh
node tools/bay-input.mjs
blender -b -t 8 -P tools/bay.py
node tests.mjs
npm run build
```

A rotina usa o Blender 4.3.2 e sobrescreve Baia-da-Coroa.blend e as exportações em assets/bay. Guarde edições manuais com outro nome. O arquivo reúne a maquete em escala real, 51 torres, oito bases, seis barcos, quatro tipos de árvores e as malhas simplificadas. Para inspecionar as cores no Blender, use cor por vértice ou visualização de materiais.

O jogo carrega cinco pacotes GLB comprimidos com gzip e uma malha compacta de terreno. Relevo.bin guarda as dimensões da malha em dois uint32, as coordenadas na grade em dois uint16, a altitude em float32 e os índices dos triângulos em uint16, em little-endian. O teste verifica a altura dos vértices e o centro de cada triângulo contra sim.js. Mantenha a grade e a diagonal de cada célula ao editar.

Para reduzir o custo no VR, o navegador distribui instâncias da vegetação conforme a distância. Os navios oscilam no mar. Céu, oceano animado, domo, sombras aproximadas, luz das janelas, porta em movimento e efeitos de combate são controlados no cliente. A cena do Blender contém uma superfície de água de referência. A posição de colisão dos navios é fixa. Copas, construções e estruturas usam volumes aproximados, sem colisão individual para todos os detalhes decorativos.

## Hangar da versão 0.3.0

Em **Aeronaves**, escolha um modelo, use os botões de giro e entre em **Experimentar cabine**. A posição de cada assento da versão anterior é preservada.

| Modelo | Exterior | Cabine |
|---|---|---|
| Andorinha | Asas avançadas, canards e uma turbina | Arco curvo, velocímetro com escala linear e luz azul |
| Falcão | Interceptador com nariz longo e duas derivas inclinadas | Manche lateral, barras vermelhas e estrutura facetada |
| Condor | Duas turbinas altas, asas largas e suportes externos | Estrutura reforçada e instrumentos circulares âmbar |
| Arraia | Asa integrada à fuselagem com borda traseira recortada | Arco recuado, faixas espelhadas e acabamento verde |

Os arquivos editáveis ficam em **assets/Jet0.blend** a **Jet3.blend** e **assets/Cabin0.blend** a **Cabin3.blend**, na ordem acima. Para gerar as malhas novamente, execute `blender -b -P tools/fleet.py` na raiz com Blender 4.3.2. Esse processo sobrescreve os oito projetos e os respectivos GLBs. Salve alterações manuais antes de gerar novamente. Cada cabine exporta Grip e Power separadamente. O jogo os reposiciona nos pivôs calibráveis do piloto. Se mudar as dimensões, ajuste também airframes em sim.js.

## Primeiro voo

1. Abra **Aeronaves**, escolha Andorinha, Falcão, Condor ou Arraia e experimente a cabine.
2. Em **Treino livre**, comece com um míssil e um escudo. Aprenda a curva e a mira contra alvos móveis. Este modo não termina por tempo.
3. Em **Jogar**, dispute a coroa contra sete pilotos automáticos. Em **Multiplayer**, crie uma sala, envie o código de quatro caracteres ou copie o convite. Combine os aviões antes de entrar. Espere os amigos chegarem e inicie a partida. A primeira conexão pode demorar se o serviço gratuito estiver adormecido.
4. Caixas vermelhas dão míssil, azuis escudo, amarelas impulso, verdes reparo e violetas contramedidas. Voe perto do centro da caixa. Use o comando de troca se já estiver carregando um utilitário.
5. O ponto pequeno à frente de um alvo em movimento indica onde antecipar os tiros. Evite manter o disparo até o limite de calor.

| Ação | PC | Controle no padrão Gamepad | Quest Touch destro |
|---|---|---|---|
| Subir e rolar | Puxar mouse ou seta para baixo, deslocar para os lados | Analógico esquerdo | Puxar e inclinar o manche, ou analógico direito |
| Potência e leme | W/S e A/D | Analógico direito | Manete e analógico esquerdo |
| Turbo | Segurar Shift | Segurar A | Segurar X |
| Metralhadora | Clique esquerdo ou F | RT | Gatilho direito |
| Míssil | Botão direito | LT | Gatilho esquerdo |
| Utilitário e troca | Espaço e E | RB e X | A e segurar B na caixa |
| Perseguir ou voltar ao manual | T | B | Toque curto em B |
| Câmera | V e Alt para olhar | Y e LB para olhar | Olhar livre, centralização do Quest |
| Menu | P ou Esc | Start | Y |

Segure o comando do míssil até completar a trava e solte. Em tela tátil, jogue na horizontal. Arraste na esquerda para pilotar e use a barra POT para acelerar. Segure TURBO acima de ITEM para ativar a pós-combustão. Arraste fora dos botões no lado direito para olhar ao redor.

## Acrobacias

Ganhe altitude e velocidade. Com o manche centralizado, puxe e segure para completar um loop vertical. Neutralize ao reencontrar o horizonte. Para girar, incline o manche para o lado e solte na posição desejada. Para fazer uma curva com as asas inclinadas, puxe o manche. Aplique rolagem oposta para nivelar o avião. Para recuperar as curvas assistidas, desative **Rolagem livre**. No teclado use as setas para o giro ou loop e A/D para o leme.

O cliente e o servidor integram a orientação em quatérnios e consultam os mesmos triângulos do terreno. O teste de impacto percorre o deslocamento com pontos nas asas, fuselagem, nariz e cauda. Árvores, embarcações, hangares e construções usam volumes aproximados. As aeronaves não colidem entre si. A câmera de replay tenta manter uma linha de visão desimpedida até o avião, desacelera na aproximação e mostra o impacto antes do retorno.

## VR sentado

Use navegador WebXR com WebGL 2. Ao entrar, olhe para a frente e use a centralização do Quest se necessário. Abra **Aeronaves → Experimentar cabine**. Ajuste assento e alcance em centímetros. Aproxime os controles das empunhaduras e use grip. Com a opção de toque habilitada, aperte o grip uma vez para segurar e outra para soltar. As mãos usam o espaço da cabine. O comando não depende do sentido do olhar. As preferências ficam no dispositivo. Quem preferir pode jogar pelos analógicos.

O replay aparece em uma tela estável no hangar em VR. Em Opções é possível pular automaticamente o replay, mudar a mão dominante, reduzir a sensibilidade e manter a rolagem assistida. A pausa online mantém a partida em andamento.

## Desenvolvimento

Use Node 22 ou posterior. Execute npm ci e npm run build. Inicie o servidor com npm start e, em outro terminal, execute python -m http.server 8340. Abra http://localhost:8340. O cliente em localhost usa a porta 8080 para o WebSocket. O Pages usa o serviço independente no Render. Não exponha um servidor de desenvolvimento na internet.

- sim.js contém o passo fixo de 60 Hz, regras, terreno, colisões e bots. server.mjs mantém salas temporárias em memória e distribui estados a 20 Hz. Depois de uma desconexão, o cliente tenta recuperar o assento por até cinco segundos. Reiniciar o processo encerra as salas.
- client.js contém interface, controles, WebXR, previsão local e histórico de replay. world.js monta as malhas da arena e aplica os efeitos. audio.js mistura uma composição original de 60 segundos por trechos e efeitos sintetizados.
- assets contém os modelos Blender e GLB. Jet e Cabin de 0 a 3 correspondem à ordem do hangar. Para reconstruir no Blender 4.3, a partir da raiz use blender -b -P tools/fleet.py. As peças de interação, os mostradores e as mãos são montados no navegador.
- A referência de interação foi F-Zone VR, revisão 1af80333178e4dcf9cf51d32d239bcd825a42a6d. Este jogo tem código e arte próprios.
- node tests.mjs verifica as 32 combinações de jato e garagem, abate, transferência, retorno e relógio de cinco minutos. Com o servidor local ativo, use node testserver.mjs e node reconnect.mjs. Para testar as salas públicas use node testserver.mjs wss://coroa-do-ceu.onrender.com.

## Limites desta alfa

A arena usa erosão simplificada por transporte de sedimentos, reflexos de um panorama gerado em memória, janelas com paralaxe, terreno procedural, cores por inclinação e altura, atmosfera e ondas por shaders, espuma aproximada, instanciamento, grade hexagonal e partículas. A água, as nuvens e a destruição são estilizadas. Faltam a simulação volumétrica completa, fratura real das peças, animação detalhada das superfícies de voo, interiores urbanos completos e parte dos efeitos de clima e do áudio espacial previstos no conceito. Os quatro painéis têm a mesma área central para o radar. Os mostradores auxiliares físicos e os interruptores laterais são decorativos.

O multiplayer é por convite, sem fila pública ou conta. A simulação é arcade, com aproximações de colisão. O serviço foi testado com dois clientes, não com oito jogadores humanos. Faltam medições sustentadas no Quest, calibração física do manche em diferentes alturas, teste com GameSir real e avaliação de equilíbrio das partidas longas. Não há certificação de 72 Hz.
