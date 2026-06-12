import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log("Bem vindo ao maior cinema de todos")
console.log("Para começar, me informe se você deseja comprar meias ou inteiras")
let compra = prompt1()
let filme = null
if (compra == "Meia" || compra == "meia"){
     filme = 14.25
}
else if (compra == "Inteira" || compra == "inteira"){
     filme = 28.50
}

console.log("Quantos ingressos você gostaria de comprar?")
let quantia = Number(prompt1())
console.log()

console.log("O valor total que voce deve pagar será de R$" + valor(quantia, filme))







function valor(quantia, filme){
    let todos = filme * quantia
    return todos
}