// Elementos principais da tela
const containerJogo = document.getElementById("containerJogo");
const areaPista = document.getElementById("areaPista");
const camadaObstaculos = document.getElementById("camadaObstaculos");
const jogadorElemento = document.getElementById("jogador");
const filaSequencia = document.getElementById("filaSequencia");
const avisoFeedback = document.getElementById("avisoFeedback");

const textoRodada = document.getElementById("textoRodada");
const textoPontos = document.getElementById("textoPontos");
const textoVidas = document.getElementById("textoVidas");

const telaInicial = document.getElementById("telaInicial");
const telaFinal = document.getElementById("telaFinal");
const tituloFinal = document.getElementById("tituloFinal");
const resumoFinal = document.getElementById("resumoFinal");

const botaoIniciar = document.getElementById("botaoIniciar");
const botaoReiniciar = document.getElementById("botaoReiniciar");
const botaoEsquerda = document.getElementById("botaoEsquerda");
const botaoDireita = document.getElementById("botaoDireita");
const botaoTema = document.getElementById("botaoTema");

// Configurações gerais do jogo
const TOTAL_RODADAS = 10;
const PONTOS_POR_PORTAO = 100;
const PONTOS_MAXIMOS = 1500;

// Banco de 10 desafios de sequências lógicas (dificuldade crescente)
const DESAFIOS_LOGICOS = [
  {
    sequencia: [
      { forma: "circulo", cor: "ciano" },
      { forma: "circulo", cor: "rosa" },
      { forma: "circulo", cor: "ciano" }
    ],
    correta: { forma: "circulo", cor: "rosa" },
    erradas: [
      { forma: "circulo", cor: "ciano" },
      { forma: "quadrado", cor: "verde" }
    ],
    explicacao: "A cor alterna entre ciano e rosa, mantendo o círculo."
  },
  {
    sequencia: [
      { forma: "quadrado", cor: "verde" },
      { forma: "triangulo", cor: "verde" },
      { forma: "quadrado", cor: "verde" }
    ],
    correta: { forma: "triangulo", cor: "verde" },
    erradas: [
      { forma: "quadrado", cor: "verde" },
      { forma: "circulo", cor: "rosa" }
    ],
    explicacao: "A forma alterna entre quadrado e triângulo verdes."
  },
  {
    sequencia: [
      { forma: "circulo", cor: "ciano" },
      { forma: "quadrado", cor: "rosa" },
      { forma: "circulo", cor: "ciano" }
    ],
    correta: { forma: "quadrado", cor: "rosa" },
    erradas: [
      { forma: "circulo", cor: "rosa" },
      { forma: "quadrado", cor: "ciano" }
    ],
    explicacao: "O par completo se repete: círculo ciano, depois quadrado rosa."
  },
  {
    sequencia: [
      { forma: "triangulo", cor: "ciano" },
      { forma: "triangulo", cor: "rosa" },
      { forma: "triangulo", cor: "verde" },
      { forma: "triangulo", cor: "ciano" }
    ],
    correta: { forma: "triangulo", cor: "rosa" },
    erradas: [
      { forma: "triangulo", cor: "verde" },
      { forma: "quadrado", cor: "rosa" }
    ],
    explicacao: "As cores giram na ordem: ciano, rosa e verde."
  },
  {
    sequencia: [
      { forma: "circulo", cor: "verde" },
      { forma: "quadrado", cor: "verde" },
      { forma: "triangulo", cor: "verde" },
      { forma: "circulo", cor: "verde" }
    ],
    correta: { forma: "quadrado", cor: "verde" },
    erradas: [
      { forma: "triangulo", cor: "verde" },
      { forma: "quadrado", cor: "ciano" }
    ],
    explicacao: "A sequência gira três formas: círculo, quadrado e triângulo."
  },
  {
    sequencia: [
      { forma: "circulo", cor: "rosa" },
      { forma: "circulo", cor: "rosa" },
      { forma: "quadrado", cor: "ciano" },
      { forma: "quadrado", cor: "ciano" },
      { forma: "circulo", cor: "rosa" }
    ],
    correta: { forma: "circulo", cor: "rosa" },
    erradas: [
      { forma: "quadrado", cor: "ciano" },
      { forma: "triangulo", cor: "rosa" }
    ],
    explicacao: "Cada figura aparece sempre em dupla antes de mudar."
  },
  {
    sequencia: [
      { forma: "quadrado", cor: "ciano" },
      { forma: "triangulo", cor: "rosa" },
      { forma: "circulo", cor: "verde" },
      { forma: "quadrado", cor: "ciano" }
    ],
    correta: { forma: "triangulo", cor: "rosa" },
    erradas: [
      { forma: "circulo", cor: "verde" },
      { forma: "triangulo", cor: "ciano" }
    ],
    explicacao: "Cada posição combina uma forma e uma cor fixas."
  },
  {
    sequencia: [
      { forma: "triangulo", cor: "verde" },
      { forma: "circulo", cor: "verde" },
      { forma: "triangulo", cor: "rosa" },
      { forma: "circulo", cor: "rosa" },
      { forma: "triangulo", cor: "ciano" }
    ],
    correta: { forma: "circulo", cor: "ciano" },
    erradas: [
      { forma: "triangulo", cor: "ciano" },
      { forma: "circulo", cor: "verde" }
    ],
    explicacao: "A cor muda a cada par, alternando triângulo e círculo."
  },
  {
    sequencia: [
      { forma: "circulo", cor: "ciano" },
      { forma: "quadrado", cor: "rosa" },