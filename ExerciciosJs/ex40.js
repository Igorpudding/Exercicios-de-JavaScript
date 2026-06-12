import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log("Bem vindo ao programa da data!"); console.log("Para começar, digite o dia do mês"); let dia = prompt1()
console.log("Agora, digite o dia da semana (0 a 6)"); let dias = prompt1()
console.log("Quase acabando! Agora digite o mês (1 a 12)"); let mes = prompt1()
console.log("Por fim, me informe o ano"); let ano = prompt1()

console.log()

if (dia1(dias) == false || month(mes) == false){
    console.log("Você me deu um dado errado :(")
}
else if (dia1(dias) != isNaN && month(mes) != false){
    console.log("Enviado " + dia1(dias) + ", " + dia + " de " + month(mes) + " de " + ano)
}




///////////////////////////////////////////////////////////////////////////////////////////////////////////

function dia1(dias){
    let aa = null
    if (dias == 0){
        aa = "Domingo"
    }
    else if(dias == 1){
        aa = "Segunda"
    }
    else if(dias == 2){
        aa = "Terça"
    }
    else if(dias == 3){
        aa = "Quarta"
    }
    else if(dias == 4){
        aa = "Quinta"
    }
    else if(dias == 5){
        aa = "Sexta"
    }
    else if(dias == 6){
        aa = "Sabado"
    }
    else{aa = false}
    return aa
}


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
    else{isso = false}
    return isso
}