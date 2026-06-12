import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log("Bem vindo(a) ao programa da viagem")
console.log("Eu te informo quantas paradas você precisa fazer em cada viagem")

console.log("Primeiro, me informe a distância que você quer viajar")
let distancia = Number(prompt1())
console.log()

console.log("Agora, me informe a quantidade de litros de gasolina que o tanque possui")
let tanque = Number(prompt1())
console.log()

console.log("Por fim, me fale a eficiência de km/l de seu veículo")
let efici = Number(prompt1())
console.log()

if(viagem(distancia, tanque, efici) >= 1 && viagem(distancia, tanque, efici) % 1 == 0){
    console.log("Para realizar sua viagem você precisa de " +  viagem(distancia, tanque, efici) + " paradas para chegar ao seu destino!")
}

else if(viagem(distancia, tanque, efici) >= 1){
    console.log("Para realizar sua viagem você precisa de " +  viagem(distancia, tanque, efici) + " paradas para chegar ao seu destino!")
}

else if(viagem(distancia, tanque, efici) < 1){
    console.log("Você nem vai precisar parar!!")
}






// Agora vai dar b.o // 
function viagem(distancia, tanque, efici){
    let ef = tanque * efici
    let aa = distancia / ef
    let tudo = null

    if(aa < 1){
        tudo = 0
    }
    else {
        tudo = aa
    }
    
if (aa % 1 == 0){
         tudo = aa + 1 
 }
 
        
    return tudo
}

