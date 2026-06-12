import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log("Bem vindo ao programa das cores primárias")
console.log(`Insira duas cores primárias para descobrir qual cor secundária elas formam! (Vermelho, Amarelo e Azul)`)
console.log("Primeira cor:"); let cor1 = prompt1()
console.log("Segunda cor:"); let cor2 = prompt1()
console.log()
console.log("Sua mistura que envolve a " + cor1 + " e " + cor2 + " é " + resul(cor1, cor2))

function resul(cor1, cor2){
    let resultado = null
    if ((cor1 == "Vermelho" && cor2 == "Amarelo") || (cor1 == "Amarelo" && cor2 == "Vermelho")){
        resultado = "Deu Laranja"
    }
    else if ((cor1 == "Vermelho" && cor2 == "Azul") || (cor1 == "Azul" && cor2 == "Vermelho")){
        resultado = "Deu Roxo"
    }
    else if ((cor1 == "Amarelo" && cor2 == "Azul") || (cor1 == "Azul" && cor2 == "Amarelo")){
        resultado = "Deu Verde"
    }
    else{resultado = "Essas cores aí tão erradas fi"}
    return resultado
}