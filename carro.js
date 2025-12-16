let desligadoLigado = document.querySelector("#desligado");
let pontoMorto = document.querySelector("#ponto-morto");
let velocidadeZero = document.querySelector("#velocidade-zero");

let ligouCarro = document.querySelector(".p-ligar");
let desligou = document.querySelector(".p-desligar");
let acelerou = document.querySelector(".p-acelerar");
let diminuiuVelocidade = document.querySelector(".p-diminuir-velocidade");

let virouDireita = document.querySelector(".p-para-direita");
let virouEsquerda = document.querySelector(".p-para-esquerda");
let verificouVelocidade = document.querySelector(".p-verificar-velocidade");
let trocouMarcha = document.querySelector(".p-trocar-marcha");

let carroLigado = false;
let marcha = 0;
let velocidade = 0;
const VELOCIDA_MAXIMA = 40;

let resposta;

// do {

//     resposta = confirm("Voce que ligar o carro?")

//     alert(resposta)

// } while (resposta == false);

// console.log("Saiu do lado ")

function ligarVeiculo() {
  if (!carroLigado) {
    carroLigado = true;
    marcha = 0;
    velocidade = 0;

    desligadoLigado.textContent = "Carro ligado";
    pontoMorto.textContent = marcha;
    velocidadeZero.textContent = velocidade;
  } else {
    carroLigado = false;
    desligadoLigado.textContent = "Carro desligado";
  }
}

function deligar() {
  desligadoLigado.innerHTML = "Desligou carro";
}

function acelerar() {
  if (!carroLigado) {
    acelerou.innerHTML = "O carro está desligado, não pode acelerar";
    trocarMarcha();
    return;
  }

  if (velocidade < VELOCIDA_MAXIMA) {
    velocidade++;
    velocidadeZero.textContent = velocidade;
    acelerou.innerHTML = "Aumentou velocidade";
  }
  if (velocidade == VELOCIDA_MAXIMA) {
    velocidadeZero.textContent = velocidade;
    acelerou.innerHTML = "Limite de velocidade atingido 120km";
  }

  if (velocidade === 0) {
    marcha = 0;
    pontoMorto.textContent = marcha;

    trocarMarcha();
  } else if (velocidade <= 5) {
    marcha = 1;
    pontoMorto.textContent = marcha;

    trocarMarcha();
  } else if (velocidade <= 10) {
    marcha = 2;
    pontoMorto.textContent = marcha;

    trocarMarcha();
  } else if (velocidade <= 15) {
    marcha = 3;
    pontoMorto.textContent = marcha;

    trocarMarcha();
  } else if (velocidade <= 20) {
    marcha = 4;
    pontoMorto.textContent = marcha;

    trocarMarcha();
  } else if (velocidade <= 25) {
    marcha = 5;
    trocarMarcha();
  } else if (velocidade <= 30) {
    marcha = 6;
    trocarMarcha();
  }
}


function diminuirVelocidade() {
  if (!carroLigado) {
    return;
  }

  velocidade--;
  if (velocidade < 0) {
    velocidade = 0;
  }
  desligadoLigado.textContent = "Carro desligado";
  diminuiuVelocidade.innerHTML = "Diminuiu a velocidade";
  velocidadeZero.textContent = velocidade;

  if (velocidade === 0) {
    marcha = 0;
    pontoMorto.textContent = marcha;

    trocarMarcha();
  } else if (velocidade <= 5) {
    marcha = 1;
    pontoMorto.textContent = marcha;

    trocarMarcha();
  } else if (velocidade <= 10) {
    marcha = 2;
    pontoMorto.textContent = marcha;

    trocarMarcha();
  } else if (velocidade <= 15) {
    marcha = 3;
    pontoMorto.textContent = marcha;

    trocarMarcha();
  } else if (velocidade <= 20) {
    marcha = 4;
    pontoMorto.textContent = marcha;

    trocarMarcha();
  } else if (velocidade <= 25) {
    marcha = 5;
    trocarMarcha();
  } else if (velocidade <= 30) {
    marcha = 6;
    trocarMarcha();
  }
}

function virarDireita() {
  if (marcha <= 2) {
    virouDireita.innerHTML = "Virou a direita com segurança";
  } else {
    virouDireita.innerHTML = "Velocidade alta para virar a direita";
  }
}

function virarEsquerda() {
  if (marcha <= 2) {
    virouEsquerda.innerHTML = "Virou a esquerda com segurança";
  } else {
    virouEsquerda.innerHTML = "Velocidade alta para virar a esquerda";
  }
}
