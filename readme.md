🚗 Simulador de Carro em JavaScript

Este projeto é um simulador simples de um carro, desenvolvido com JavaScript puro, com o objetivo de praticar lógica de programação, regras de negócio e manipulação do DOM.

O sistema permite ligar o carro, acelerar, reduzir a velocidade, trocar marchas automaticamente e realizar curvas com regras de segurança.

🧠 Objetivo do Projeto

Praticar JavaScript básico

Entender variáveis de estado

Aplicar regras de negócio

Manipular elementos do DOM

Usar condicionais (if / else)

Separar lógica de negócio da interface

⚙️ Funcionalidades

✅ Ligar e desligar o carro

✅ Acelerar respeitando o limite máximo

✅ Reduzir a velocidade

✅ Troca automática de marchas conforme a velocidade

✅ Controle de curvas (direita e esquerda) com limite de segurança

❌ Impede acelerar com o carro desligado

🧩 Conceitos Utilizados
1️⃣ Variáveis de Estado

As variáveis de estado representam a realidade do carro no sistema:

let carroLigado = false;
let velocidade = 0;
let marcha = 0;


Essas variáveis:

Guardam informações importantes

Mudam ao longo da execução

Controlam o comportamento do sistema

2️⃣ Regras de Negócio

Regras de negócio definem o que pode e o que não pode acontecer:

O carro não pode acelerar se estiver desligado

A velocidade não pode ser negativa

A velocidade não pode ultrapassar o limite máximo

A marcha muda automaticamente conforme a velocidade

Curvas só são permitidas com marchas baixas

Essas regras são implementadas com condições (if / else).

3️⃣ Manipulação do DOM

O projeto usa document.querySelector() para acessar elementos do HTML:

document.querySelector("#velocidade-zero");


Isso permite:

Atualizar textos na tela

Exibir o estado atual do carro

Mostrar mensagens ao usuário

4️⃣ Funções

Cada ação do carro foi separada em funções, como:

ligarVeiculo()

acelerar()

diminuirVelocidade()

virarDireita()

virarEsquerda()

Isso melhora:

Organização do código

Leitura

Manutenção

5️⃣ Condicionais (if / else)

As decisões do sistema são feitas com if / else, por exemplo:

if (!carroLigado) {
  return;
}


Esse tipo de estrutura permite:

Validar regras

Evitar ações inválidas

Controlar o fluxo do programa

🚀 Como Usar

Abra o arquivo HTML no navegador

Interaja com os botões do sistema

Observe as mensagens e alterações de velocidade e marcha

📚 Aprendizados

Este projeto ajudou a compreender:

Como modelar um problema real em código

Como pensar em regras antes de programar

A importância de separar estado e interface

Lógica de programação aplicada na prática

🧑‍💻 Autor

Projeto desenvolvido para fins de estudo e aprendizado em programação JavaScript.

Sinta-se à vontade para explorar, modificar e aprender com o código!