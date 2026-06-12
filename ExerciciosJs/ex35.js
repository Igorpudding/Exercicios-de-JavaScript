import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log("Bem vindo ao programa do mês!")
console.log("Digite um número de 1 a 12")
let mes = prompt1();
console.log()
console.log(month(mes))



function month(mes){
    let isso = null
    if ( mes == '1'){
        isso = "Janeiro"
    }
    else if (mes == '2'){
        isso = "Fevereiro"
    }
    else if (mes == '3'){
        isso = "março"
    }
    else if (mes == '4'){
        isso = "Abril"
    }
    else if (mes == '5'){
        isso = "Maio"
    }
    else if (mes == '6'){
        isso = "Junho"
    }
    else if (mes == '7'){
        isso = "Julho"
    }
    else if (mes == '8'){
        isso = "Agosto"
    }
    else if (mes == '9'){
        isso = "Setembro"
    }
    else if (mes == '10'){
        isso = "Outubro"
    }
    else if (mes == '11'){
        isso = "Novembro"
    }
    else if (mes == '12'){
        isso = "Dezembro"
    }
    else{isso = "Entrada inválida"}
    return isso
}