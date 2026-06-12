import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log("Bem vindo ao programa do armazenamento!")
console.log("Me informe quantos números você quer armazenar!")
let Quantia = Number(prompt1())
const Array = []
console.log("Me informe seus números!\n")

for (let cont = 0; cont < Quantia; cont++){
    let nums = Number(prompt1())
    Array.push(nums)
    if (cont == Quantia - 1){
        console.log("Os números que você digitou são:")
            for(let cont1 = 0; cont1 < Quantia; cont1++){
                console.log(Array[cont1])
            }
    }
}