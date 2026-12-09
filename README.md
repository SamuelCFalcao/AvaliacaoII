# Avaliação II da cadeira de Avaliação Computacional Aplicada a Jogos  

## Protótipo de um ambiente de uma sala onde um guarda patrulha e o jogador tem que se esconder dele, e se entrar no seu campo de visão, é perseguido.

> O protótipo é feito para rodar no [p5.js](https://editor.p5js.org/).

O jogador inicia no centro da sala, e pode se mover em todas as direções utilizando as setas do seu teclado. Dentro da sala, há quatro pilastras, e o guarda patrulha a sala indo de uma pilastra até a outra, rodando a sala toda. O jogador deve se movimentar para fugir da visão do guarda patrulhando. E caso seja pego, será perseguido pelo guarda, que irá sair da sua rota de patrulha para perseguir o jogador.

## Conceitos abordados

1. **Máquina de Estados Finita (FSM):** Gerencia a alteração de comportamento do guarda entre os estados `PATRULHAR` e `PERSEGUIR`.
2. **Steering (Seek):** Calcula a força de direcionamento ($\vec{f}_{steering} = \vec{v}_{desejada} - \vec{v}_{atual}$) para produzir uma movimentação suave em direção ao alvo.

## Engenharia de Software

Os módulos estão devidamente isolados, permitindo testar a lógica de cada um dos conceitos apresentados separadamente. Além disso, foram utilizados os seguintes padrões de projeto no código:

* **Padrão State:** Utilizado na tomada de decisão da FSM (`pensar`), garantindo transições de estado limpas e mutuamente exclusivas.
* **Padrão Strategy:** Implementado nas funções de decisão do Guarda (`pensar`) e no algoritmo de movimentação de perseguição (`agir`), tratando esses comportamentos como estratégias trocáveis.
* **Padrão Component:** Organizado através da arquitetura canônica **Sentir–Pensar–Agir** nas funções `sentir`, `pensar` e `agir` do código, separando a coleta de dados da decisão e da atuação física.

## 🧪 Testes e Viabilidade do Código

Os testes feitos para a viabilidade do código foram meramente rodar o código no **p5.js** e testar se as regras de FSM estavam sendo aplicadas adequadamente, fazendo microajustes seguidos para o refino do resultado visual e do comportamento do agente.

## ⚙️ Escolha do Framework / Linguagem

O **p5.js** exibe na tela diretamente o que o seu código está fazendo, dando um feedback visual imediato da funcionalidade do seu código. É fácil de ser implementado, pois você pode criar elementos na tela facilmente apenas os desenhando, sem precisar criar corpos rígidos (físicos) com regras de colisão para demonstrar uma funcionalidade, sendo uma maneira mais simples de criar um protótipo pensando na resposta visual e interação direta, mas sendo menos eficiente no que diz respeito às regras de física de jogos. Mas como dispensa a configuração de uma engine mais pesada, é extremamente leve de rodar na sua máquina.

### 🔄 Alternativas
**Godot** (GDSCript): É uma engine gratuita, possui arquitetura de nós e sistema de navegação e física nativo. A sua linguagem, o GDScript, apresenta uma certa similaridade com o Python, e assim como ele, é uma linguagem que favorece a orientação à dados.
**Unity** (C#): Uma engine padrão da grande indústria. Possui uma física 2D robusta e uma boa estrutura de escalabilidade para diversos agentes. A sua linguagem, C#, possui uma tipagem forte, excelente para implementar padrões de projeto complexos.
