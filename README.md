# Aventura Quiz

Jogo de aventura com perguntas e respostas feito em HTML, CSS e JavaScript puro.

O jogador explora o mapa, abre caixas, responde perguntas, evita armadilhas e precisa chegar ate a saida para avancar de nivel.

## Recursos

- Menu inicial com opcao de continuar ou nova partida
- Idioma: Portugues (PT-BR)
- Perguntas organizadas por categoria e dificuldade
- Sistema de dificuldade adaptativa
- Sistema anti-repeticao para evitar perguntas seguidas iguais
- Caixas normais, caixas douradas e caixas coringa
- Caixas de charada (a partir do nivel 2)
- Sala bonus secreta (a partir do nivel 2, 40% de chance)
- Desafios obrigatorios
- Desafios de logica
- Armadilhas com desafio de completar
- Sistema de combo com bonus de pontuacao
- Minimapa e seta indicando a saida
- Ranking local (top 5)
- Revisao de erros apos game over
- Temas visuais por nivel (Masmorra, Floresta, Ruinas, etc.)
- Timer a partir do nivel 3
- Pausa (ESC) e tela cheia (F)
- Controles para desktop e mobile (d-pad, swipe)
- Interface responsiva com suporte a safe area (iPhone notch)

## Conteudo atual

- `122` perguntas principais (facil, medio, dificil)
- `20` desafios de logica
- `25` charadas / pegadinhas
- `20` desafios de completar para armadilhas

## Como jogar

1. Abra o arquivo [index.html](./index.html) no navegador.
2. Clique em `Iniciar Aventura`.
3. Explore o mapa e responda as perguntas para liberar o caminho.
4. Alcance a saida para passar de nivel.

## Controles

### Desktop

- `WASD` ou `Setas` para mover
- `Enter` para enviar resposta nas armadilhas de completar
- `ESC` para pausar
- `F` para tela cheia

### Mobile

- Use os botoes direcionais na tela
- Swipe no canvas para mover

## Tipos de desafio

### Caixa normal (azul)

Pergunta padrao do quiz. Dificuldade adaptativa por nivel.

### Caixa dourada (amarela)

Pergunta com bonus de pontos extras.

### Caixa coringa (verde)

Pode dar ajuda: `50:50`, `pular pergunta` ou `dica`.

### Caixa de charada (roxa)

Charada/pegadinha com bonus de pontos.

### Sala bonus secreta

Aparece aleatoriamente a partir do nivel 2. Pergunta com premio grande.

### Desafio obrigatorio

Precisa ser resolvido para continuar. Pergunta dificil.

### Desafio de logica

Pergunta de raciocinio para liberar passagem bloqueada.

### Armadilha

Desafio de completar a palavra/frase. Quando acertar, a armadilha desaparece.

## Estrutura do projeto

- [index.html](./index.html): jogo completo (interface, logica, mapas e bancos de dados inline)
- [questions_pt.js](./questions_pt.js): banco de perguntas PT-BR (referencia externa)
- [riddles_pt.js](./riddles_pt.js): banco de charadas e logica PT-BR (referencia externa)
- [complete_pt.js](./complete_pt.js): banco de desafios de completar PT-BR (referencia externa)
- [translations.js](./translations.js): textos da interface PT-BR (referencia externa)

## Tecnologias

- HTML5 Canvas
- CSS3
- JavaScript (sem dependencias externas)

## Observacoes

- O jogo nao precisa de servidor para rodar localmente.
- Basta abrir o `index.html` no navegador.
- O progresso (nivel, pontuacao, coringas) fica salvo no `localStorage`.
- O ranking local (top 5) tambem e salvo no `localStorage`.
