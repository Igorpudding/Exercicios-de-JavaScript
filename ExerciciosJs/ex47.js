//Implemente um programa em Java que calcule o total a se pagar na
//compra de ingressos de cinema, a partir da quantidade de ingressos
//Inteiras e Meias, do dia da semana que será passado o filme e se o filme é
//nacional. O valor do ingresso é R$ 28,50. Considere que:
//• Se o ingresso for para quarta-feira, o preço do ingresso é único R$ 14,25.
//• Se for um filme nacional, o preço do ingresso é único R$ 5,00.
//• O desconto para filmes nacionais tem prioridade sobre o desconto de quarta-feira,
//ou seja, os dois descontos não podem acontecer ao mesmo tempo.

import prompt from 'prompt-sync'
let prompt1 = prompt()
console.log("Bem vindo ao cinema!")
console.log("Me informe se o filme é nacional (sim/nao)")
let nacional = prompt1()
console.log("Me informe o dia da semana que você vai assistir o filme")
let dia = prompt1()
console.log("Me informe a quantidade de ingressos inteiros que você quer comprar")
let inteiros = Number(prompt1())
console.log("Me informe a quantidade de ingressos meia-entrada que você quer comprar")
let meias = Number(prompt1())
console.log("O valor total a se pagar é R$" + total(nacional, dia, inteiros, meias))

function total(nacional, dia, inteiros, meias){
    let valor = null
    if (nacional == "sim"){
        valor = 5 * (inteiros + meias)
    }
    else if (dia == "quarta"){
        valor = 14.25 * (inteiros + meias)
    }
    else{
        valor = 28.50 * inteiros + 14.25 * meias
    }
    return valor
}