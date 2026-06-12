import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log("Bem vindo(a) ao programa da aprovação")
console.log("Me informe três notas, e eu te direi o resultado da aprovação do aluno"); console.log()
console.log("Digite a primeira nota"); let nota1 = Number(prompt1())
console.log("Digite a segunda nota"); let nota2 = Number(prompt1())
console.log("Digite a terceira nota"); let nota3 = Number(prompt1())
console.log()

console.log(media(nota1, nota2, nota3))





function media(nota1, nota2, nota3){
    let resul = null
    let conta = (nota1 + nota2 + nota3) / 3
    if(conta >= 8){resul = "Aprovado com sucesso"}
    else if(conta < 8 && conta >= 6){resul = "Aprovado"}
    else if(conta < 6 && conta >= 3){resul = "Recuperação"}
    else if(conta < 3 ){resul = "Reprovado"}
    else if(conta == 0){resul = "Desistente"}
    else{resul = "Entrada inválida"}

    return resul
}