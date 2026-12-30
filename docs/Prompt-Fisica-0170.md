# Coroa do Céu • Física de voo 0.17.0

## Prompt de implementação

Parta da versão 0.16.0 (c7cc74d). Faça o piloto sentir o peso da aeronave em curvas, mergulhos, subidas e recuperações. Preserve a liberdade de rotação, a câmera do headset, os comandos GameSir e a leitura das manobras em combate. Use a mesma simulação para piloto offline, servidor e previsão local.

Em unidades SI, separe velocidade vetorial e orientação. Calcule a pressão dinâmica, sustentação perpendicular ao vento relativo, gravidade vertical, empuxo, resistência parasita e arrasto induzido. Limite a sustentação e simule perda progressiva após o ângulo crítico. Dê inércia aos comandos. A inclinação deve desviar a força para o lado e reduzir sua componente vertical. Permita compensar com o manche, sem nivelar automaticamente o avião em modo livre. Diferencie as quatro aeronaves. Mostre a trajetória, carga e aviso de estol sem deslocar a câmera VR.

Valide voo nivelado, inclinação de 90°, voo invertido, loops completos, perda e recuperação de energia, estol, turbo, saída do hangar, captura da coroa, colisões e retorno à partida. Teste dois clientes e estabilidade temporal. Compare as versões em vídeo com os mesmos estados iniciais e entradas, indicando altitude e velocidade medidas. Identifique assistências e limites.

## Referências de cálculo

- [NASA Glenn • Lift Equation](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/lift-equation/)
- [NASA Glenn • Drag Equation](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/drag-equation/)
- [NASA Glenn • Induced Drag Coefficient](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/induced-drag-coefficient/)
- [FAA • Airplane Flying Handbook, capítulo 10](https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/airplane_handbook/11_afh_ch10.pdf)

## Implementação e hipóteses

O modelo de ponto material usa pressão dinâmica q = ρV²/2 e ρ = 1,225 kg/m³. A sustentação L = q S CL atua na direção superior do referencial da trajetória, que gira junto com a rolagem. A força lateral usa q S CY. O peso atua no eixo vertical do mundo com g = 9,80665 m/s². A aceleração normal muda a direção do deslocamento. O empuxo líquido, a componente tangencial do peso e o arrasto mudam o módulo da velocidade. A rotação incremental conserva a velocidade quando só atuam forças perpendiculares.

O coeficiente de arrasto soma 0,023 de resistência parasita, CL²/(π AR e) de arrasto induzido, e termos para derrapagem e estol. AR representa o alongamento da asa e e vale 0,8. CL cresce com inclinação de 5,4 por radiano até 0,28 rad (16°) e depois cai. O piloto comanda um desvio de incidência e derrapagem com resposta de primeira ordem. O compensador calcula a incidência base para o voo reto. A orientação visual inclui o desvio comandado. O ângulo de ataque efetivo inclui também a incidência base. Assim, o nariz e o vetor de velocidade podem apontar em direções diferentes.

| Aeronave | Massa (kg) | Asa (m²) | AR | Resposta (s) | Aceleração máxima sem turbo (m/s²) |
|---|---:|---:|---:|---:|---:|
| Andorinha | 3650 | 23 | 5,4 | 0,095 | 65 |
| Falcão | 5600 | 28 | 4,2 | 0,135 | 76 |
| Condor | 9200 | 55 | 6,1 | 0,245 | 49 |
| Arraia | 4900 | 31 | 3,8 | 0,165 | 60 |

São valores fictícios de balanceamento. O acelerador pede uma velocidade de referência com compensação de arrasto em linha reta e freio aerodinâmico. Há auxílio de decolagem, compensação parcial de curvas no modo assistido e limite de curvatura de 1,6 rad/s. Em subida vertical quase parada, uma pequena perturbação inicia a queda. A carga indicada é L/(mg), sem danos estruturais. A simulação admite cargas altas de arcade. A densidade é constante. Não há compressibilidade, vento, esteira, efeito solo ou simulação de momentos rígidos em seis graus de liberdade. Os bots conservam o controlador de navegação anterior.

## Reprodução

Execute npm ci e npm run build. Rode node tests.mjs e cada arquivo terminado em -test.mjs com Node. Com npm start em outro terminal, rode node testflight.mjs, node testserver.mjs e node reconnect.mjs. Os testes de manobra medem o arco realmente percorrido. O piloto de teste nos circuitos usa ganho 6 para compensar o atraso. Os raios, tempos e critérios de pontuação foram preservados.

O vídeo usa os dois módulos de simulação a 60 Hz com a mesma sequência de comandos em voo livre. Cada cena tem 330 quadros. Comece em x = 0 e z = 2700, idade de voo 10 s, potência e velocidade inicial iguais a 84% do máximo normal, orientação neutra. Os intervalos abaixo incluem o primeiro quadro e excluem o último. Os demais comandos ficam neutros.

| Ensaio | Altitude inicial | Comando |
|---|---:|---|
| Condor | 380 m | Rolagem 90/102 nos quadros 0–71 |
| Falcão | 550 m | Rolagem 60/115 nos quadros 0–59 e arfagem 0,48 nos quadros 70–189 |
| Arraia | 480 m | Rolagem 0,9 nos quadros 0–95 |
| Andorinha | 840 m | Arfagem −0,45 nos quadros 0–71 e +0,45 nos quadros 124–195 |

A câmera acompanha cada avião com horizonte estabilizado. O cenário e os aviões usam as geometrias do projeto com iluminação e materiais simplificados para o vídeo. Os valores vêm da simulação antes de aplicar o comando de cada quadro.
