// Função

// ex 1

// function saudacao(nome){
//     let mensagem = "Olá, " + nome + "!";
//     return mensagem;
// }

// let nomeUsuario = prompt("Qual o seu nome?");

// let valorFinal = saudacao(nomeUsuario);

// console.log(valorFinal);

// // ex2

// function dobro(numero1, numero2){

//     let resultado = numero1 * numero2;
     
//     return resultado;
   
// }

// let numeros = prompt("Digita seus numeros:");

// let valores = numeros.split(",");

// let n1 = parseFloat(valores[0]);

// let n2 = parseFloat (valores[1]);

// let resultadoFinal = dobro(n1, n2);


// console.log("Primeiro numero:  " + n1);
// console.log("Segundo numero: " + n2);
// console.log("Resultado :" + resultadoFinal);

// ex3

// function soma(a, b){

//     let somatorio = a + b;
//     return somatorio;
// }

// let usuario = prompt("Quais são os seus valores? ");

// let valores = usuario.split(",");

// let valorA = parseFloat(valores[0]);

// let valorB = parseFloat(valores[1]);

// let total = soma(valorA,valorB);


// console.log("Primeiro valor: ", valorA );
// console.log("Segundo valor: ", valorB );
// console.log("Resultado é de: ", total );

// ex4

// function ehPar(numero){
//     if(numero%2 === 0){
//         return true;
//     } else {return false}
// }

// let seu = parseFloat(prompt("Qual o seu numero?"));

// let resultado = ehPar(seu);

// console.log(resultado);

// ex5 

// function maiorDeDois(a, b){
//     if (a>b){
//         return a
//     } else { return b}
// }

// let usuario = prompt("Digite os seus valores:");

// let virgula = usuario.split(",");

// let maior1 = parseFloat(virgula[0]);
// let maior2 = parseFloat(virgula[1]);

// let maior = maiorDeDois(maior1, maior2);

// console.log("O maior numero é o: ", maior);

// ex6

// function calculaMedia(n1, n2, n3){
//     let calculo = (n1 + n2 + n3) / 3;
//     return calculo;
// }

// let usuario = prompt("Quais são os seus valores?");

// let virgula = usuario.split(",");  // aqui o texto transforma-se em uma array

// let numero1 = parseFloat(virgula[0]);
// let numero2 = parseFloat(virgula[1]);
// let numero3 = parseFloat(virgula[2]);

// let media = calculaMedia(numero1, numero2, numero3);

// console.log("A Media seria de: ", media);

// ex7

// function areaRetangulo(base, altura){

//     let area = base * altura;
//     return area;
// }

// let baseUsuario = parseFloat(prompt("Qual a base de seu reatangulo?"));

// let alturaUsuario = parseFloat(prompt("Qual altura do seu retangulo?"));

// let areaUsuario = areaRetangulo(baseUsuario, alturaUsuario);

// console.log("A area do seu retangulo é de: ", areaUsuario);

// ex8 

// function celsiusParaFahrenheit(c){
//     let f = c * 1.8 + 32;

//     return f;
// }

// let celsiusUsuario = parseFloat(prompt("Qual é a temperatura de sua cidade?"));

// let fahrenheitUsuario = celsiusParaFahrenheit(celsiusUsuario);

// console.log("A temperatura em fahrenheit é de: ", fahrenheitUsuario);

// ex9 

// function calcularDesconto (preço, percentual){
//     let desconto = preço * percentual / 100;
//     let calculo = preço - desconto;
//     return calculo;
// }


// let descontoUsuario = prompt("digita os seus valores:");

// let virgula = descontoUsuario.split(",");

// let preco = parseFloat(virgula[0]);

// let deconto = parseFloat(virgula[1]);

// let Total = calcularDesconto(preco, deconto);

// console.log("O valor total é de :", Total);

// ex10

// function verificarIdade(idade){
//     if(idade>=18){
//         return "Maior de idade"
//     } else {return "Menor de Idade"}
// }

// let idadeUsuario = parseInt(prompt("Qual é a sua idade?"));

// let maiorIdade = verificarIdade(idadeUsuario);

// console.log("Você é", maiorIdade);