
import prompt from 'prompt-sync'
let prompt1 = prompt()
console.log("Bem vindo ao programa de orçamento familiar!")
console.log("Me informe o total de ganhos da sua família")
let ganhos = Number(prompt1())
console.log("Me informe o total de gastos da sua família")
let gastos = Number(prompt1())
console.log(situacao(ganhos, gastos))

function situacao(ganhos, gastos){
    let resp = null
    if (gastos > ganhos){
        resp = "Você está gastando mais do que ganha! Cuidado!"
    }
    else if (gastos >= 0.81 * ganhos && gastos <= ganhos){
        resp = "Cuidado, você esta quase quebrando!"
    }
    else if (gastos >= 0.51 * ganhos && gastos < 0.81 * ganhos){
        resp = "Atenção, ta gastando bastante!"
    }
    else if (gastos >= 0.21 * ganhos && gastos < 0.51 * ganhos){
        resp = "Ta suavão, ta gastando menos da metade dos ganhos"
    }
    else if (gastos >= 0 && gastos < 0.21 * ganhos){
        resp = "Boaa, Seu orçamento está nos trinques!"
    }
    else{resp = "Resposta engraçada"}

    return resp
}