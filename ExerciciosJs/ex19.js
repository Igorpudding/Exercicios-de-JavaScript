import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log("Bem vindo à nossa açaiteria!")

console.log("Quantos potinhos você quer? (R$13.50)")
let pote = Number(prompt1());
console.log()

console.log("Quantos potes você quer? (R$15.00)")
let pote2 = Number(prompt1());
console.log()

console.log("Quantos potões você quer? (R$17.50)")
let pote3 = Number(prompt1());
console.log()

console.log("Qual o seu cupom de desconto? (porcentagem)")
let porcen = Number(prompt1())
console.log()

console.log("Seu pedido de ficou R$" + valor(pote, pote2, pote3, porcen) + ", qual seria o pagamento?");


function valor(pote, pote2, pote3, porcen){
    let valor = pote * 13.5
    let valor1 = pote2 * 15
    let valor2 = pote3 * 17.5
    let tudo = valor + valor1 + valor2
    tudo = tudo - ((tudo / 100) * porcen)
    tudo = tudo.toFixed(2)
    return tudo
}