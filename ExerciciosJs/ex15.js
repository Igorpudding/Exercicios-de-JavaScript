import prompt from 'prompt-sync';
let prompt1 = prompt();

console.log("Boas vindas ao programa de parcelamento!")
console.log("Me informe o valor total de seu produto!")
let valor = Number(prompt1())
console.log()

console.log("Agora me informe em quantas parcelas você quer pagar")
let parcela = Number(prompt1())
console.log()

console.log("Sua compra de R$" + valor + " parcelada em " + parcela + " vezes resulta em " + parcela + " parcelas de R$" + Fim(valor, parcela))

function Fim(valor, parcela){
    let div = valor / parcela
    div = div.toFixed(2)
    return div
}