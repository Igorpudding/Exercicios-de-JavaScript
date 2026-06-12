import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log("Bem vindo à nossa sorveteria!")
console.log("100g de sorvete ---- R$3,50")
console.log("A partir de 1kg, você recebe R$0.50 de desconto nas 100g !")
let grm = Number(prompt1())
console.log()
if (preco(grm) == isNaN){{console.log("O seu pedido ficou R$" + preco(grm) + ".. Qual a forma de pagamento?")}}
else  {console.log(preco(grm))}








////

function preco(grm){
    let val = null
    if (grm >= 1000){
        val = 3.00
        val = grm * val / 100
        val = val.toFixed(2)
    }
    else if (grm < 1000){
        val = 3.50
        val = grm * val / 100
        val = val.toFixed(2)
    }
    else { val = "Valor inválido!"}
    return val
}