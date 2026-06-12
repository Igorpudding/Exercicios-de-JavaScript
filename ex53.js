import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log(`Bem vindo(a) ao programa da contagem par!
    Me informe dois números, eu te retorno todos os pares que estão entre eles!`)
        let num1 = Number(prompt1())
        let num2 = Number(prompt1())
console.log()

for (let cont = num1; num1 != num2; cont += 2){
    console.log(cont)
}

    function impar1(num1){
        if(num1 % 2 == 0){
            num1 = num1
        }
        else if (num1 % 2 != 0){
            num1++
        }
        return num1
    }
    

    function impar2(num2){
        if(num2 % 2 == 0){
            num2 = num2
        }
        else if (num2 % 2 != 0){
            num1--
        }
        return num2
    }

