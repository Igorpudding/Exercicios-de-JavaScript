import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log("Bem vindo ao programa do par")
console.log("Me o número que você quer saber se é par ou ímpar")
let num = Number(prompt1())

console.log("O número que você digitou é " + par(num))





function par(num){
    let resul = null
    if(num % 2 == 0){
        resul = "par"
    }
    else{
        resul = "ímpar"
    }
    return resul
}