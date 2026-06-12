import prompt from 'prompt-sync'
let prompt1 = prompt()
console.log(`Bem vindo(a) ao programa da tabuada!
    Me informe o número que você gostaria de verificar!`)
let num = Number(prompt1())

for (let cont = 0; cont <= 10; cont++){
    console.log(`${num} x ${cont} = ${num * cont}`)
}
