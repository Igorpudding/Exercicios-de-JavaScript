import prompt from 'prompt-sync'
let prompt1 = prompt();

console.log("Bem vindo(a) ao jogo do dobro")
console.log("Digite o número que você quer dobrar")
let num = Number(prompt1());
console.log()

let x = dobrr(num)

console.log("O dobro de " + num + " é " + x)

function dobrr(num){
    let x = num * 2
    return x
}