import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log("Bem vindo ao programa do farol")
console.log("Me informe a cor que está o semáforo e eu te informo se você deve atravessar ou não 😏😏")
let cor = prompt1()
console.log()
console.log(atravessar(cor))









function atravessar(cor){
    let oui = null
    if (cor == "Verde" || cor == "verde"){
        oui = "Espere o sinal fechar"
    }
    else if (cor == "Amarelo" || cor == "amarelo"){
        oui = "Está quase fechando, aguarde um pouquinho! (👉ﾟヮﾟ)👉"
    }
    else if (cor == "Vermelho" || cor == "vermelho"){
        oui = "Ta safe, pode atravessar (⓿_⓿)"
    }
    else {
        oui = "Essa coisa aí não existe não, bro"
    }

    return oui
}