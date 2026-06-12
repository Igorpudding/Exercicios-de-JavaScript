import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log("Eu te ajudo a saber quando reabastecer!")
console.log("Me informe quantos litros o seu carro suporta ao todo")
let capacidade = Number(prompt1())
console.log()

console.log("Agora me informe quantos litros você possui no tanque")
let tanque = Number(prompt1())
console.log()

console.log(resul(capacidade, tanque))



function resul(capacidade, tanque){
    let resul = null
    let agora = capacidade / 4
    if (tanque <= agora){
        resul = "Você está com pouco combustível, preste atenção!"
    }
    else if(tanque > agora){
        resul = "Por enquanto ta tudo numa boa"
    }
    return resul
}