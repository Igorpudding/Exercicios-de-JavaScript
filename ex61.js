import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log(`Bem vindo(a) ao programa dos triângulo de asteriscos!!
    Me informe o tamanho da base de asteriscos`)
    let espaço = Number(prompt1())
for (let cont = 1; cont <= espaço; cont++) {
    let linha = ""
    for (let cont1 = 0; cont1 < espaço - cont; cont1++) {
        linha += "  "
    }
    for (let cont2 = 0; cont2 < cont; cont2++) {
        linha += "* "
    }
    console.log(linha)
}

//QUE NEGOCIO 🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥╰（‵□′）╯INFERNAL