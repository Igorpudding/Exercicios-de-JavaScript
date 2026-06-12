import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log(`Bem vindo(a) ao programa do comprimento de frase!
    Meu trabalho aqui é soletrar o que você me entregar`)
let frase = prompt1()

for (let cont = 0; cont < frase.length; cont++){
    if (frase[cont] == ' '){
        console.log("Espaço")
    }
    else console.log("Letra " + cont + "= " + frase[cont])
}