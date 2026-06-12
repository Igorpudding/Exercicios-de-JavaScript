import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log("Bem vindo ao programa do orçamento")
console.log("Me fale o quanto você gasta por mês")
let gasto = Number(prompt1())
console.log()

console.log("Agora me fale o quanto você recebe")
let ganho = Number(prompt1())
console.log()

if (fim(ganho, gasto) == false){
    console.log("Você está estourando o orçamento!! Cuidado")
}

else if (fim(ganho, gasto) == true){
    console.log("Você esta dentro do orçamento 👻")
}





function fim(ganho, gasto){
    let aa = null
    if (ganho >= gasto){
        aa = true
    }
    else if (ganho < gasto){
        aa = false
    }
    return aa
}