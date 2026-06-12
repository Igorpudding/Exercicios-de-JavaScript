import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log("Qual é o nome da protagonista de Hollow Knight Silksong?")
let resposta = prompt1()
console.log("Rufando os tambores...")
for(let cronometro = 0; cronometro <= 4; cronometro++){
    console.log("...")
if (cronometro == 4){console.log(certeza(resposta))}
}









function certeza(resposta){
    let resul = null
    if (resposta == 'Hornet' || resposta == 'hornet'){
        resul = "Acertou, ah miseravi 😏"
    }
    else{
        resul = "errou feio :("
    }
    return resul
}