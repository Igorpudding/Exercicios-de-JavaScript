import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log("Me informe um lado de um octógono")
console.log("Que eu te informo o perímetro")
let lado = Number(prompt1())
console.log()

let peri = lados(lado)

console.log("O perímetro total de seu octógono é de " + peri)

function lados(lado){
    let peri = lado * 8
    return peri
}