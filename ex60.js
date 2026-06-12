import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log(`Bem vindo(a) ao programa dos triângulo de asteriscos!!
    Me informe o tamanho da base de asteriscos`)
    let num1 = Number(prompt1());
    let asterisco = " *"
    console.log()
    for (let cont = 0;cont <= num1; cont++){
        console.log(asterisco)
            asterisco += " *"
    }
