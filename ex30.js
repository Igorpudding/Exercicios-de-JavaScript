import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log("Eu te informo se é possível realizar a transferência entre o conteúdo de dois cilindros")

console.log("Primeiro, me fale a altura do 1° cilindro")
let alt1 = Number(prompt1())
console.log()

console.log("Agora me fale o diâmetro do 1° cilindro")
let diam1 = Number(prompt1())
console.log()

console.log("Me fale a altura do 2° cilindro")
let alt2 = Number(prompt1())
console.log()

console.log("Por fim, me fale o diâmetro do 2° cilindro")
let diam2 = Number(prompt1())
console.log()

console.log("O primeiro cilindro possui um volume de " + cil1(alt1, diam1) + "m³")
console.log("O segundo cilindro possui um volume de " + cil2(alt2, diam2) + "m³")
console.log(comp())









function cil1(alt1, diam1){
        let r = diam1 / 2
    r = r * r
    let v = r * Math.PI * alt1
    return v
}

function cil2(alt2, diam2){
        let r = diam2 / 2
    r = r * r
    let v = r * Math.PI * alt2
    return v
}

function comp(){
    let comp = null
    if (cil2(alt2, diam2) >= cil1(alt1, diam1)){
        comp = "Sim, é possível transferir traquilamente!"
    }
    else {
        comp = "Não, o primeiro possui um volume maior do que o segundo"
    }
    return comp
}