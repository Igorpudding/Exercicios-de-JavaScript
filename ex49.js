import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log(`Bem vindo ao programa do contador!
    Insira um número, e eu conto até ele do 0!`)
    let num = Number(prompt1())
        for(let cont = 0; cont <= num; cont++){
            console.log(cont)
        }