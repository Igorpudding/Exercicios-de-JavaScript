import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log("Bem vindo(a) ao programa da febre!")
console.log("Me informe sua temperatura em graus Celsius")
let temp = Number(prompt1())
console.log()



if(Temp(temp) == true){
    console.log("Você está febril, cuidado!")
}
else if(Temp(temp) == false){
    console.log("Você não está com febre! :)")
}








// Temperatura

function Temp(temp){
    let resul = null
    if (temp > 37.3){
        resul = true
    }
    else if(temp <= 37.3){
        resul = false
    }
    return resul
}