import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log(`Bem vindo(a) ao programa dos asteriscos!
    Me informe quantos asteriscos você quer escrever (? kkkkk)`)
    let num1 = Number(prompt1());
    let asterisco = " *"
    console.log()
    for (let cont = 0;cont <= num1; cont++){
        asterisco += " *"
    }
    
    console.log(asterisco)