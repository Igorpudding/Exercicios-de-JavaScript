import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log("Bem vindo a nossa calculadora")
console.log()

console.log("Qual operação você deseja fazer? (Adicao, Subtracao, Multiplicacao, Divisao, Resto ou Potenciacao)")
let operacao = prompt1()

console.log("Primeiro, me fale o primeiro número que você quer usar")
let num1 = Number(prompt1())

console.log("Agora, me fale o segundo número")
let num2 = Number(prompt1())
console.log()

if (calc(operacao, num1, num2) == "Operação inválida"){
    console.log("Essa operação não funciona aqui fi")
}
else {
    console.log("O resultado da sua operação é " + calc(operacao, num1, num2))
}




function calc(operacao, num1, num2){
    let fim = null
    if (operacao == "Adicao"){
        fim = num1 + num2
    }
    else if (operacao == "Subtracao"){
        fim = num1 - num2
    }
    else if (operacao == "Multiplicacao"){
        fim = num1 * num2
    }
    else if (operacao == "Divisao"){
        fim = num1 / num2
    }
    else if (operacao == "Resto"){
        fim = num1 % num2
    }
    else if (operacao == "Potenciacao"){
        fim = num1 ** num2
    }
    else{
        fim = "Operação inválida"
    }
    return fim
}