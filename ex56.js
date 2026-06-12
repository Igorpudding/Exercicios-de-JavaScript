import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log("Bem vindo(a) ao programa do retângulo! \n Me informe a largura e a altura, respectivamente")
let largura = Number(prompt1())
let altura = Number(prompt1())
let larg = ""
let cont2 = 0
for (let cont = 0; cont < largura; cont++){
    larg += " *"
}
while(cont2 < altura){
    console.log(larg)
    cont2++
}