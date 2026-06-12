import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log("Bem vindo ao programa do IMC")
console.log("Para começarmos, digite a sua altura")
let altura = Number(prompt1())
console.log()

console.log("Agora me informe seu peso")
let peso = Number(prompt1())
console.log()

console.log("Seu IMC é de " + imc(altura, peso))
console.log(resul(peso, altura))






function imc(altura, peso){
    let imc = altura * altura
    imc = peso / imc
    return imc
}

function resul(peso, altura){
    let resul = null
    if (imc(altura, peso) <= 18.5){
        resul = "Abaixo do peso"
    }

    else if (imc(altura, peso) > 18.5 && imc(altura, peso) < 25){
        resul = "Peso normal"
    }

    else if (imc(altura, peso) < 30 && imc(altura, peso) >= 25){
        resul = "Sobrepeso"
    }

    else if (imc(altura, peso) < 35 && imc(altura, peso) >= 30){
        resul = "Obesidade Grau I"
    }

    else if (imc(altura, peso) >= 35 && imc(altura, peso) < 40){
        resul = "Obesidade Grau II"
    }

    else if (imc(altura, peso) >= 40){
        resul = "Obesidade Grau III"
    }

    return resul
}