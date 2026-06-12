import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log("Bem vindo ao programa da semana!")
console.log("Digite um número de 0 a 6")
let dia = prompt1();
console.log()
console.log(day(dia))



function day(dia){
    let isso = null
    if (dia == '0'){
        isso = "Domingo"
    }
    else if (dia == '1'){
        isso = "Segunda"
    }
    else if (dia == '2'){
        isso = "Terça"
    }
    else if (dia == '3'){
        isso = "Quarta"
    }
    else if (dia == '4'){
        isso = "Quinta"
    }
    else if (dia == '5'){
        isso = "Sexta"
    }
    else if (dia == '6'){
        isso = "Sábado"
    }
    else{isso = "Entrada inválida"}
    return isso
}