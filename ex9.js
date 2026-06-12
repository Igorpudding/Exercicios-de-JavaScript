import prompt from 'prompt-sync'
let prompt1 = prompt()
console.log("Bem vindo(a) ao programa da média")
console.log("Me informe 3 notas e eu te darei a média")
let nota1 = Number(prompt1())
console.log()

console.log("Me informe agora a segunda nota")
let nota2 = Number(prompt1())
console.log()

console.log("Me informe agora a última nota")
let nota3 = Number(prompt1())
console.log()

let nota = notax(nota1, nota2, nota3)

console.log("A média das notas é igual a " + nota.toFixed(2))

function notax(nota1, nota2, nota3){
    let nota = (nota1 + nota2 + nota3) / 3
    return nota
}
