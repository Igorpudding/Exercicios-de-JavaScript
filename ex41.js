import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log("Eu classifico o seu triângulo!");
console.log("Primeiro, me informe o 1° lado"); let lado1 = Number(prompt1())
console.log("Agora, me informe o 2° lado"); let lado2 = Number(prompt1())
console.log("Por fim, me informe o 3° lado"); let lado3 = Number(prompt1())
console.log()

if (triangulo(lado1, lado2, lado3) == false){console.log("Você não me deu números")}
else if (triangulo(lado1, lado2, lado3) != isNaN){console.log("Seu triângulo é " + triangulo(lado1, lado2, lado3))}







function triangulo(lado1, lado2, lado3){
    let fim = null
    if (lado1 == lado2 && lado2 == lado3){
        fim = "Equilátero"
    }
        else if(lado1 != lado2 && lado2 != lado3){
            fim = "Escaleno"
        }
            else if(lado1 == lado2 || lado1 == lado3 || lado3 == lado2){
                fim = "Isósceles"
            }
    else{fim = false}

            return fim
}