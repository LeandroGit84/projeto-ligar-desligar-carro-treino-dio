

let firstNumber;
let secondNumber;
do {
    console.log("Hello World");

    firstNumber = prompt("Informe o primeiro numero");

    console.log(firstNumber);

    secondNumber = prompt("Digite o segundo numero");

    console.log(secondNumber);

    if (secondNumber <= firstNumber) {
        alert("Erro! segundo numero não deve ser menor ou igual ao primeiro!");
    }

} while (secondNumber <= firstNumber);


let escolha = prompt("Escolha 'par' ou 'impar':").toLocaleLowerCase();

if (escolha === "par") {
     console.log("Numero par entre %s e %s decrescente", firstNumber, secondNumber);


    for (i = secondNumber; i >= firstNumber; i--) {

        if (i % 2 == 0) {
            console.log("Numero par " + i);
        }
    }

}

else if (escolha == "impar") {
    console.log(`Numero impar entre ${firstNumber} e ${secondNumber} decrescente!`);

    for (i = secondNumber; i >= firstNumber; --i) {

        if (i % 2 != 0) {
            console.log(i);
        }

    }
}
