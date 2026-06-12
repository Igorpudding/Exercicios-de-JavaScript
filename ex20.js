import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log("Eu te ajudo a se planejar financeiramente")
console.log("Te ajudando a calcular seu salário líquido com base em alguns dados")

console.log("Para começar, me informe o seu salário bruto")
let bruto = Number(prompt1())
console.log()

console.log("Agora, me fale o seu bônus mensal (porcentagem)")
let bonus = Number(prompt1())
console.log()

console.log("Por fim, me fale o quanto é descontado :(")
let desconto = Number(prompt1())
console.log()

console.log("De acordo com meus humildes cálculos, o seu salário líquido é de R$" + liquido(bruto, bonus, desconto))

function liquido(bruto, bonus, desconto){
    let bonuss = bruto + (bruto / 100 * bonus)
    bonuss = bonuss - desconto
    return bonuss
}