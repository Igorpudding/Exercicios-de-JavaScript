import prompt from 'prompt-sync';
let prompt1 = prompt();

console.log("Bem vindo ao programa da média e falta!")
console.log("Me informe 3 notas e a quantidade de faltas do aluno")
console.log()

console.log("Insira a primeira nota")
let nota1 = Number(prompt1())
console.log("Insira a segunda nota")
let nota2 = Number(prompt1())
console.log("Insira a terceira nota")
let nota3 = Number(prompt1())
console.log("Agora, me informe a quantidade de faltas do aluno")
let faltas = Number(prompt1())
console.log()
console.log(media(nota1, nota2, nota3, faltas))

function media(nota1, nota2, nota3, faltas){
    let media = (nota1 + nota2 + nota3) / 3
    let resp = null
    if (faltas > 30){
        resp = "O aluno tem mais de 30 faltas e foi reprovado"
    }
    else if (media >= 8)
    {resp = "O aluno foi aprovado com sucesso, com média de " + media}
    else if (media < 8 && media >= 6)
    {resp = "Aprovado com média de " + media}
    else if (media < 6 && media >= 3){
        resp = "O aluno ficou de recuperação, com média de " + media
    }
    else if (media < 3) 
      {resp = "O aluno foi reprovado, com média de " + media}
    else if (media == 0){
        resp = "O aluno é desistente"
    }
    else{resp = "Resposta engraçada"}
    return resp
}