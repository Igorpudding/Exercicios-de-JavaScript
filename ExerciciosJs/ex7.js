import prompt from 'prompt-sync'
let prompt1 = prompt()
console.log("Me informe a base de seu triângulo")
let base = Number(prompt1())
console.log()

console.log("Me informe agora a altura")
let altura = Number(prompt1())
console.log()

let area = tri(base, altura)

console.log("A área total de seu retângulo é " + area + "m²")

function tri(base, altura){
    let area = base * altura / 2
    return area
}
