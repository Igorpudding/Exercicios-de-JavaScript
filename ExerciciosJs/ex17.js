import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log("Bem vindo à nossa açaiteria!")
console.log("Temos apenas o tamanho pequeno 😭")
console.log("Quantos potinhos você quer? (R$13.50)")
let pote = Number(prompt1());
console.log()

console.log("Seu pedido de " + pote + " Ficou R$" + valor(pote) + ", qual seria o pagamento?");


function valor(pote){
    let valor = pote * 13.5
    return valor
}