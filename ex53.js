import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log(`Bem vindo(a) ao programa da contagem par!
    Me informe dois números, eu te retorno todos os pares que estão entre eles!`)
        let num1 = Number(prompt1())
        let num2 = Number(prompt1())
console.log()


function impar1(num1){
    let resposta = null
    if(num1 % 2 == 0){
        resposta = num1
    }
    else if (num1 % 2 != 0){
       resposta = num1 + 1
    }
    return resposta
}


function impar2(num2){
    let resposta = null
    if(num2 % 2 == 0){
        resposta = num2
    }
    else if (num2 % 2 != 0){
        resposta = num2 + 1
    }
    return resposta
}

let num3 = impar1(num1)
let num4 = impar2(num2)


for (let cont = num3; cont < num4; cont += 2){
    console.log(cont)
}