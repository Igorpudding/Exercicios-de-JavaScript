import prompt from 'prompt-sync'
let prompt1 = prompt();

console.log("Bem vindo ao programa da soma")
console.log("Para começar, digite o primeiro número que você gostaria de somar")
let num1 = Number(prompt1())
console.log()


console.log("Por fim, me informe o segundo número a somar")
let num2 = Number(prompt1())
console.log()

let resul = soma(num1, num2)

console.log("A soma de " + num1 + " e " + num2 + " é igual a: " + resul)


function soma(num1, num2){
    let resul = num1 + num2
    return resul
}
