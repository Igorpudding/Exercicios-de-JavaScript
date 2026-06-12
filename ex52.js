import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log(`Bem vindo ao programa do contador!
    Me dê dois números, e eu conto do primeiro até o último! (só que ao contrário hahaha)`)
    let num = Number(prompt1())
    let num1 = Number(prompt1())
        for(let cont = num; cont >= num1; cont--){
            console.log(cont)
        }