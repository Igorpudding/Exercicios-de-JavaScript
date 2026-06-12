import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log("Bem vindo(a) ao conversor de peso")
console.log("Me informe os kg's e eu te devolvo as gramas precisamente!")
let kg = Number(prompt1())
console.log()

console.log(kg + "Kg's são iguais a " + grama(kg))

function grama(kg){
    let gramagem = kg * 1000
    gramagem = gramagem.toFixed(3)
    return gramagem
}