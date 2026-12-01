const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
  {
    enunciado:
      "Qual ritmo de jogo você prefere?",
    alternativas: [
      {
        texto: "Um jogo estratégico e contínuo, onde o placar é construído aos poucos e cada gol é muito comemorado.",
        afirmacoes: ""
      },
            {
        texto:   "Um jogo dinâmico e acelerado, com pontos marcados a todo momento e viradas rápidas no placar.",
        afirmacoes: ""  }
      
    ],
  },

   {
    enunciado:
      "Qual tipo de habilidade física ou dinâmica mais te atrai?.",
    alternativas: [
      {
        texto: "Trabalho de pés, controle de bola em campo aberto e boa resistência para correr longas distâncias.",
        afirmacoes: ""
      },
            {
        texto: "Agilidade em espaços reduzidos, salto, impulsão e precisão em arremessos com as mãos.",
    
        afirmacoes: ""
      }
      
    ],
  },

   {
    enunciado:
      "Qual ambiente e estrutura de jogo você prefere?",
    alternativas: [
      {
        texto: "Gramado ao ar livre, com campo grande e equipes de 11 jogadores de cada lado.",
        afirmacoes: ""
      },
            {
        texto: "Quadra coberta (ou de piso rígido), área menor e equipes com 5 jogadores de cada lado.",
        afirmacoes: ""
      }
      
    ],
  },

  {
    enunciado:
      "Como você gosta de interagir e pontuar durante a partida?",
    alternativas: [
      {
        texto: "Trabalhar jogadas coletivas por vários minutos até encontrar um espaço para finalizar no gol.",
        afirmacoes: ""
      },
            {
        texto: "Ter decisões de ataque a cada poucos segundos devido ao tempo limite de posse de bola.",
        afirmacoes: ""
      }
      
    ],
  },

    {
    enunciado:
      "Qual momento do esporte te traz mais emoção?",
    alternativas: [
      {
        texto: "A explosão de um gol decisivo no final de uma partida disputada.",
        afirmacoes: ""
      },
            {
        texto: "A tensão de uma cesta de três pontos ou um arremesso no último segundo (buzzer beater).",
        afirmacoes: ""
      }
      
    ],
  },

];

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
  perguntaAtual = perguntas[atual];
  caixaPerguntas.textContent = perguntaAtual.enunciado;
  mostraAlternativas();
}

function mostraAlternativas() {
  for (const alternativa of perguntaAtual.alternativas) {
    const botaoAlternativas = document.createElement("button");
    botaoAlternativas.textContent = alternativa.texto;
    botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternaativa));
    caixaAlternativas.appendChild(botaoAlternativas);
  }
}
function respostaSelecionada(opcaoSelecionada) {
  const afirmacoes = opcaoSelecionada.afirmacoes;
  historiaFinal += afirmacoes + " ";
  atual++;
  mostraPergunta();
}

mostraPergunta();