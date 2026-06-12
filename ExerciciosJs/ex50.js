import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log(`Boas vindas ao programa da regressão!
    Me informe um número, e eu conto dele até o 0!`)
    let num = Number(prompt1())

    for (let cont = num; cont != 0; cont--){
        console.log(cont)
    }