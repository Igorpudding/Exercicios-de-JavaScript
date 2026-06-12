import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log("Bem vindo(a) ao programa do desconto")
console.log("Digite o valor de sua compra")
let compra = Number(prompt1())
console.log()

console.log("Agora me fale o tamanho do desconto (em reais)")
let desc = Number(prompt1())
console.log()

console.log("O valor final de sua compra é " + final(compra, desc))

function final(compra, desc){
    return compra - desc
}
