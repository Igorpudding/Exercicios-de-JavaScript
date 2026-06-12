import prompt from 'prompt-sync'
let prompt1 = prompt()

const ArrayReverso = []
console.log("Bem vindo ao programa da contagem reversa!")
console.log("Primeiro, me informe quantos números você quer no seu array!")
let num = Number(prompt1())
console.log("Me informe agora os números")
    for (let cont = 0; cont < num; cont++){
        let add = Number(prompt1())
            ArrayReverso.push(add)
                if (cont == num - 1){
                   for (let cont1 = num - 1; cont1 >= 0; cont1--) {
                 console.log(ArrayReverso[cont1]);
                }
            }
}
    