import prompt from 'prompt-sync'
let prompt1 = prompt();

console.log("Bem vindo(a) ao jogo da metade")
console.log("Me informe o número que você quer cortar")
let num = Number(prompt1())
console.log()

let meio = div(num)

console.log("A metade de " + num + " é " + meio)

function div(num){
    let meio = num / 2
    return meio
}