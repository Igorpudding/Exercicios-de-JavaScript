import prompt from 'prompt-sync'
let prompt1 = prompt();

console.log("Bem vindo(a) ao jogo do triplo")
console.log("Digite o número que você quer triplicar")
let num = Number(prompt1());
console.log()

let x = tripl(num)

console.log("O dobro de " + num + " é " + x)

function tripl(num){
    let x = num * 3
    return x
}