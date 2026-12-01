document.addEventListener("DOMContentLoaded", () => {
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

  const TOTAL_RODADAS = 10;
  const PONTOS_POR_PORTAO = 100;
  const PONTOS_MAXIMOS = 1500;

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
        { forma: "triangulo", cor: "verde" },
        { forma: "triangulo", cor: "verde" },
        { forma: "quadrado", cor: "rosa" }
      ],
      correta: { forma: "circulo", cor: "ciano" },
      erradas: [
        { forma: "triangulo", cor: "verde" },
        { forma: "quadrado", cor: "ciano" }
      ],
      explicacao: "Padrão espelhado: vai até o triângulo verde e volta."
    },
    {
      sequencia: [
        { forma: "quadrado", cor: "rosa" },
        { forma: "circulo", cor: "verde" },
        { forma: "triangulo", cor: "ciano" },
        { forma: "quadrado", cor: "verde" },
        { forma: "circulo", cor: "ciano" }
      ],
      correta: { forma: "triangulo", cor: "rosa" },
      erradas: [
        { forma: "triangulo", cor: "ciano" },
        { forma: "quadrado", cor: "rosa" }
      ],
      explicacao: "Forma e cor avançam juntas no ciclo sem repetir."
    }
  ];

  let jogoRodando = false;
  let pistaAtual = 1;
  let rodadaAtual = 0;
  let vidas = 3;
  let pontos = 0;
  let tempoInicio = 0;
  let ultimoQuadro = 0;
  let acumuladorTempoPontos = 0;
  let distanciaPercorrida = 0;
  let proximaGeracao = 110;
  let ondasGeradasNaRodada = 0;
  let entidadesAtivas = [];
  let temporizadorFeedback = null;

  function atualizarPosicaoJogador() {
    jogadorElemento.style.left = `${pistaAtual * 33.33}%`;
  }

  function moverJogador(direcao) {
    if (!jogoRodando) return;
    const novaPista = pistaAtual + direcao;
    if (novaPista >= 0 && novaPista <= 2) {
      pistaAtual = novaPista;
      atualizarPosicaoJogador();
    }
  }

  function criarElementoForma(item) {
    const span = document.createElement("span");
    span.className = `forma forma-${item.forma} cor-${item.cor}`;
    return span;
  }

  function mostrarDesafioAtual() {
    const desafio = DESAFIOS_LOGICOS[rodadaAtual];
    filaSequencia.innerHTML = "";

    desafio.sequencia.forEach((item) => {
      const caixa = document.createElement("div");
      caixa.className = "item-sequencia";
      caixa.appendChild(criarElementoForma(item));
      filaSequencia.appendChild(caixa);
    });

    const caixaInterrogacao = document.createElement("div");
    caixaInterrogacao.className = "item-sequencia";
    caixaInterrogacao.textContent = "?";
    filaSequencia.appendChild(caixaInterrogacao);
  }

  function atualizarPlacar() {
    textoRodada.textContent = `${Math.min(rodadaAtual + 1, TOTAL_RODADAS)} / ${TOTAL_RODADAS}`;
    textoPontos.textContent = Math.floor(pontos);
    textoVidas.textContent = vidas > 0 ? "❤️".repeat(vidas) : "💔";
  }

  function exibirFeedback(mensagem, tipo) {
    avisoFeedback.textContent = mensagem;
    avisoFeedback.className = `aviso-feedback ${tipo}`;
    clearTimeout(temporizadorFeedback);
    temporizadorFeedback = setTimeout(() => {
      avisoFeedback.classList.add("oculto");
    }, 2600);
  }

  function gerarOndaMoedas() {
    const pistas = [0, 1, 2];
    pistas.sort(() => Math.random() - 0.5);
    const quantidadeMoedas = rodadaAtual >= 4 ? 2 : 1;

    for (let i = 0; i < quantidadeMoedas; i++) {
      const pistaEscolhida = pistas[i];
      const div = document.createElement("div");
      div.className = "entidade-pista";
      div.style.left = `${pistaEscolhida * 33.33}%`;
      div.style.top = "-50px";

      const moeda = document.createElement("div");
      moeda.className = "moeda-armadilha";
      moeda.textContent = "$";
      div.appendChild(moeda);
      camadaObstaculos.appendChild(div);

      entidadesAtivas.push({
        tipo: "moeda",
        pista: pistaEscolhida,
        y: -50,
        altura: 36,
        elemento: div,
        processado: false
      });
    }
  }

  function gerarPortoesLogicos() {
    const desafio = DESAFIOS_LOGICOS[rodadaAtual];
    const opcoes = [
      { item: desafio.correta, correta: true },
      { item: desafio.erradas[0], correta: false },
      { item: desafio.erradas[1], correta: false }
    ];

    opcoes.sort(() => Math.random() - 0.5);

    opcoes.forEach((opcao, indicePista) => {
      const div = document.createElement("div");
      div.className = "entidade-pista";
      div.style.left = `${indicePista * 33.33}%`;
      div.style.top = "-60px";

      const portao = document.createElement("div");
      portao.className = "portao-logico";
      portao.appendChild(criarElementoForma(opcao.item));
      div.appendChild(portao);
      camadaObstaculos.appendChild(div);

      entidadesAtivas.push({
        tipo: "portao",
        pista: indicePista,
        y: -60,
        altura: 52,
        correta: opcao.correta,
        explicacao: desafio.explicacao,
        elemento: div,
        processado: false
      });
    });
  }

  function limparPista() {
    entidadesAtivas.forEach((entidade) => entidade.elemento.remove());
    entidadesAtivas = [];
  }

  function registrarErro(motivo) {
    vidas -= 1;
    atualizarPlacar();
    exibirFeedback(motivo, "erro");

    if (vidas <= 0) {
      finalizarJogo(false);
    }
  }

  function avancarRodada(explicacao) {
    pontos += PONTOS_POR_PORTAO;
    exibirFeedback(`Acertou! ${explicacao}`, "acerto");
    rodadaAtual += 1;
    ondasGeradasNaRodada = 0;

    if (rodadaAtual >= TOTAL_RODADAS) {
      atualizarPlacar();
      finalizarJogo(true);
      return;
    }

    atualizarPlacar();
    mostrarDesafioAtual();
  }

  function finalizarJogo(venceu) {
    jogoRodando = false;
    limparPista();

    const pontuacaoFinal = Math.min(Math.round(pontos), PONTOS_MAXIMOS);
    const tempoTotalMs = Date.now() - tempoInicio;

    tituloFinal.textContent = venceu ? "Parabéns! Você completou a pista!" : "Fim da Corrida!";
    resumoFinal.textContent = venceu
      ? `Você venceu todos os ${TOTAL_RODADAS} portões lógicos e fez ${pontuacaoFinal} pontos!`
      : `Você chegou até a rodada ${rodadaAtual + 1} e fez ${pontuacaoFinal} pontos. Tente novamente!`;

    telaFinal.classList.remove("oculto");
    notificarAlturaPortal();

    try {
      window.parent.postMessage(
        {
          type: "vrgame:finish",
          score: pontuacaoFinal,
          maxScore: PONTOS_MAXIMOS,
          timeMs: tempoTotalMs,
          detail: { jogo: "subway-educativo" }
        },
        "*"
      );
    } catch (e) {}
  }

  function atualizarJogo(timestamp) {
    if (!jogoRodando) return;

    const deltaSegundos = Math.min((timestamp - ultimoQuadro) / 1000, 0.1);
    ultimoQuadro = timestamp;

    const velocidadeAtual = 165 + rodadaAtual * 16;
    const deslocamento = velocidadeAtual * deltaSegundos;

    acumuladorTempoPontos += deltaSegundos;
    if (acumuladorTempoPontos >= 0.25) {
      pontos += 3;
      acumuladorTempoPontos = 0;
      textoPontos.textContent = Math.floor(pontos);
    }

    distanciaPercorrida += deslocamento;
    if (distanciaPercorrida >= proximaGeracao) {
      distanciaPercorrida = 0;

      if (ondasGeradasNaRodada < 2) {
        gerarOndaMoedas();
        ondasGeradasNaRodada += 1;
        proximaGeracao = 175;
      } else if (ondasGeradasNaRodada === 2) {
        gerarPortoesLogicos();
        ondasGeradasNaRodada += 1;
        proximaGeracao = 250;
      }
    }

    const alturaPista = areaPista.clientHeight || 340;
    const topoJogador = alturaPista - 64;
    const baseJogador = alturaPista - 18;

    for (let i = entidadesAtivas.length - 1; i >= 0; i--) {
      const item = entidadesAtivas[i];
      item.y += deslocamento;
      item.elemento.style.top = `${item.y}px`;

      const baseItem = item.y + item.altura;
      const colidiuVertical = baseItem >= topoJogador && item.y <= baseJogador;

      if (!item.processado && colidiuVertical && item.pista === pistaAtual) {
        item.processado = true;

        if (item.tipo === "moeda") {
          item.elemento.remove();
          entidadesAtivas.splice(i, 1);
          registrarErro("Você pegou uma moeda! Desvie delas para não perder vidas.");
          if (!jogoRodando) return;
          continue;
        }

        if (item.tipo === "portao") {
          entidadesAtivas.forEach((outro) => {
            if (outro.tipo === "portao") outro.processado = true;
          });

          if (item.correta) {
            avancarRodada(item.explicacao);
            if (!jogoRodando) return;
          } else {
            registrarErro(`Portão errado! ${item.explicacao}`);
            if (!jogoRodando) return;
            ondasGeradasNaRodada = 0;
          }
        }
      }

      if (item.y > alturaPista + 60) {
        item.elemento.remove();
        entidadesAtivas.splice(i, 1);
      }
    }

    requestAnimationFrame(atualizarJogo);
  }

  function iniciarPartida() {
    limparPista();
    pistaAtual = 1;
    rodadaAtual = 0;
    vidas = 3;
    pontos = 0;
    tempoInicio = Date.now();
    acumuladorTempoPontos = 0;
    distanciaPercorrida = 0;
    proximaGeracao = 90;
    ondasGeradasNaRodada = 0;

    atualizarPosicaoJogador();
    atualizarPlacar();
    mostrarDesafioAtual();

    telaInicial.classList.add("oculto");
    telaFinal.classList.add("oculto");
    avisoFeedback.classList.add("oculto");

    jogoRodando = true;
    ultimoQuadro = performance.now();
    notificarAlturaPortal();
    requestAnimationFrame(atualizarJogo);
  }

  function alternarTema(temaForcado) {
    if (temaForcado === "light") {
      document.body.classList.add("tema-claro");
    } else if (temaForcado === "dark") {
      document.body.classList.remove("tema-claro");
    } else {
      document.body.classList.toggle("tema-claro");
    }
    notificarAlturaPortal();
  }

  function notificarAlturaPortal() {
    try {
      const altura = document.documentElement.scrollHeight;
      window.parent.postMessage({ type: "vrgame:resize", height: altura }, "*");
    } catch (e) {}
  }

  botaoIniciar.addEventListener("click", iniciarPartida);
  botaoReiniciar.addEventListener("click", iniciarPartida);
  botaoEsquerda.addEventListener("click", () => moverJogador(-1));
  botaoDireita.addEventListener("click", () => moverJogador(1));
  botaoTema.addEventListener("click", () => alternarTema());

  window.addEventListener("keydown", (evento) => {
    if (!jogoRodando && (evento.key === "Enter" || evento.key === " ")) {
      evento.preventDefault();
      iniciarPartida();
      return;
    }

    if (evento.key === "ArrowLeft" || evento.key === "a" || evento.key === "A") {
      moverJogador(-1);
    } else if (evento.key === "ArrowRight" || evento.key === "d" || evento.key === "D") {
      moverJogador(1);
    }
  });

  window.addEventListener("message", (evento) => {
    const dados = evento.data;
    if (!dados || typeof dados !== "object") return;

    if (dados.type === "vrgame:theme") {
      alternarTema(dados.theme);
    } else if (dados.type === "vrgame:fullscreen") {
      if (dados.fullscreen && containerJogo.requestFullscreen) {
        containerJogo.requestFullscreen().catch(() => {});
      } else if (!dados.fullscreen && document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
    }
  });

  window.addEventListener("resize", notificarAlturaPortal);

  atualizarPosicaoJogador();
  notificarAlturaPortal();
  try {
    window.parent.postMessage({ type: "vrgame:ready" }, "*");
  } catch (e) {}
});