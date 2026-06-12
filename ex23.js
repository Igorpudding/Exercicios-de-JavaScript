import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log("Bem vindo ao programa da comparação de retângulos!")
console.log("Digite a base do 1° Retângulo")
let base1 = Number(prompt1())
console.log("Digite a altura do 1° Retângulo")
let altura1 = Number(prompt1())
console.log("Digite a base do 2° Retângulo")
let base2 = Number(prompt1())
console.log("Digite a altura do 2° Retângulo")
let altura2 = Number(prompt1())

console.log()

console.log(`O primeiro retângulo possui uma área de ` + ret1(base1, altura1))
console.log(`O segundo retângulo possui uma área de ` + ret2(base2, altura2))
if (comparação(base1, altura1, base2, altura2) == true){
    console.log("Os retângulos são exatamente iguais!")
}
else if (comparação(base1, altura1, base2, altura2) == false){
    console.log("Os retângulos possuem áreas diferentes ;-;")
}





function ret1(base1, altura1){
    let ret1 = base1 * altura1 
    return ret1
}
function ret2(base2, altura2){
    let ret2 = base2 * altura2
    return ret2
}

function comparação(base1, altura1, base2, altura2){
    let compara = null
    if (ret1(base1,altura1) == ret2(base2, altura2)){
        compara = true
    }
    else{
        compara = false
    }

    return compara
}












