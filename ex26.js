import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log("Bem vindo ao programa de atravessar a rua hahah")
console.log("Me informe a cor do farol")
let farol = prompt1()
console.log()

console.log(atravessar(farol))














function atravessar(farol){
    let resul = null
    if (farol == 'verde' || farol == 'Verde'){
        resul = "Paroooooo! Espera o sinal fechar bro"        
    }
    else if (farol == 'amarelo' || farol == 'Amarelo'){
        resul = "Espera o farol ficar vermelho, os carros devem estar reduzindo por agora"
    }
    else if (farol == 'vermelho' || farol == 'Vermelho'){
        resul = "Pode atravessar, ta seguro 😎"
    }
    else{
        resul = "Escreve direito irmão"
    }
    return resul
}