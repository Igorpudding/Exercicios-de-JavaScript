import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log("Bem vindo(a) ao programa da febre")
console.log("Me informe sua temperatura")
let temp = Number(prompt1())
console.log(termo(temp))










function termo(temp){
    let final = null
        if (temp >= 41){
            final = "Hipertermia"
        }
        else if (temp < 41 && temp >= 39.6){
            final = "Febre alta"
        }
        else if (temp < 39.6 && temp >= 37.6){
            final = "Febre"
        }
        else if (temp < 37.6 && temp >= 36){
            final = "Normal"
        }
        else if (temp < 36){
            final = "Hipotermia"
        }
            else { final = "Entrada inválida"}

    return final
}