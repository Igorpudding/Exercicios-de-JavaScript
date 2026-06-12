import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log(`Bem vindo(a) ao programa do quadrado!
    Me informe o tamanho do lado do seu quadrado`)
    let lado = Number(prompt1())
    console.log()
    let medida = ""
    let cont2 = 0

    for (let cont = 0; cont < lado; cont++){
        medida += " * "
    }

    while (cont2 < lado){
        console.log(medida)
        cont2++
    }