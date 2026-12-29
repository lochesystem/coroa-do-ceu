# Coroa do Céu · Prompt para revisão visual

Use este roteiro ao trabalhar no cenário, na iluminação ou nos efeitos de voo.

## Direção de arte

Preserve a identidade da Baía da Coroa, a escala em metros e a leitura das silhuetas em combate. Busque luz de fim de tarde quente nas superfícies viradas ao sol, sombras azuladas e profundidade atmosférica entre os planos de montanhas. Priorize o contraste do avião contra o mar em movimento. O piloto precisa identificar a coroa, os tiros e o vão da ponte mesmo contra o sol.

## Materiais e luz

- Confira os materiais PBR do Blender e o resultado depois da importação. Diferencie metal pintado, vidro, rocha, concreto e vegetação pela resposta à luz. Em rochedos, use normais de detalhe, projeções que não se estiquem nos paredões e variação de rugosidade. Evite padrões repetitivos visíveis de longe.
- Mantenha uma só direção solar na luz principal, no céu, no mar, nas sombras e no reflexo das aeronaves. Use neblina exponencial para separar as ilhas. Preserve a cor das áreas rasas, os degradês das nuvens e a leitura dos instrumentos.
- No perfil Cinema, avalie sombras suaves de alta resolução, oclusão de ambiente em espaço de tela, raios solares com teste de profundidade, ACES Filmic, bloom discreto e suavização de bordas. Verifique que brilhos de turbina não se fundam e que a oclusão não produza contornos escuros no horizonte.
- No perfil Leve, priorize materiais, luz ambiente, oclusão pré-calculada e reflexos aproximados. Evite renderizar a cena uma segunda vez por olho. No WebXR, mantenha a resposta do manche, a escala da cabine e a projeção do headset. Não aplique desfoque radial, balanço artificial da cabeça nem alterações de campo de visão.

## Como verificar

1. Antes da alteração, capture uma passagem pela ponte, uma visão próxima da rocha, o farol, uma cabine e um rasante em terceira pessoa. Repita com câmera, resolução e instante idênticos.
2. Compare efeitos individualmente. Inspecione imagens paradas e em movimento. Confira serrilhado, cintilação, transições de nível de detalhe, reflexos e indicadores de ameaça. A interface precisa permanecer nítida durante o turbo.
3. Se o relevo mudar, regenere o cenário pelo Blender e valide a malha contra o servidor. Teste voo lateral com o manche solto, colisão de asa, passagem sob a ponte, replay e retorno à pista.
4. Meça o tempo por quadro nos aparelhos disponíveis e separe resultados em hardware de simulações. Registre quais efeitos ficaram, o custo observado e qualquer limitação. Guarde uma opção para recuperar o modo Leve.
