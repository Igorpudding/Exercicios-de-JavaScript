import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log("Bem vindo(a) ao programa do quadrado")
console.log("Me informe o lado do seu quadrado e eu te devolvo a área")
let lado = Number(prompt1())
console.log()
let area = quadrado(lado)
console.log("Um quadrado com lado " + lado + " possui como área " + area + "m²")

function quadrado(lado){
    let area = lado * lado
    return area
}