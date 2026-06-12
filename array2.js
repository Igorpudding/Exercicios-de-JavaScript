import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log("Digite 5 nomes, e eu vou listar eles pra você!")
const nomes = []

for (let cont = 0; cont < 5; cont++){
    let nome = prompt1()
    nomes.push(nome)
        if (cont == 4){
        for(let cont1 = 0; cont1 < 5; cont1++){
            if (cont1 == 0){console.log("\nOs nomes que você digitou são: ")}
            console.log(nomes[cont1])
        }
    }
}