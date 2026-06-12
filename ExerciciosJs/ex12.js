import prompt from 'prompt-sync';
let prompt1 = prompt();

console.log("Bem vindo ao programa do desconto")
console.log("Para começar, me informe o valor total de sua compra")
let compra = Number(prompt1());
console.log()

console.log("Agora me fale o valor do desconto em porcentagem")
let porcen = Number(prompt1())
console.log()

console.log("O valor final de sua compra é R$" + desc(compra, porcen))

function desc(compra, porcen){
    let desc = compra - ((compra / 100) * porcen)
    desc = desc.toFixed(2)
    return desc
}

