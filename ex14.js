import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log("Bem vindo ao conversor de real ao dólar!")
console.log("Me informe quantos reais você quer converter")
let real = Number(prompt1());
console.log()

console.log("R$" + real + "é igual a $" + dolar(real))

function dolar(real){
    let dolarr = real / 5.16
    dolarr = dolarr.toFixed(2)
    return dolarr
}