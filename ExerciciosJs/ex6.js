import prompt from 'prompt-sync'
let prompt1 = prompt()
console.log("Me informe a base de seu retângulo")
let base = Number(prompt1())
console.log()

console.log("Me informe agora a altura")
let altura = Number(prompt1())
console.log()

let area = ret(base, altura)

console.log("A área total de seu retângulo é " + area + "m²")

function ret(base, altura){
    let area = base * altura
    return area
}
