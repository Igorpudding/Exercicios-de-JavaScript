import prompt from 'prompt-sync';
let prompt1 = prompt();

console.log("Bem vindo ao programa do vestibular!")
console.log()

console.log("Primeiro, me informe sua nota total")
let nota = Number(prompt1())
console.log()

console.log("Me informe a nota de corte")
let corte = Number(prompt1())
console.log()

console.log("Por fim, me informe a nota mínima para passar")
let minima = Number(prompt1())
console.log()

console.log(passou(nota, corte, minima))





function passou(nota, corte, minima){
    let resp = null
    if (nota >= corte && nota >= minima){
        resp = "Você passou no vestibular!"
    }
    else if (nota < corte && nota >= minima){
        resp = "Você está na lista de espera"
    }
    else if (nota < minima){
        resp = "Reprovado"
    }
    else{resp = "Resposta engraçada"}

    return resp
}