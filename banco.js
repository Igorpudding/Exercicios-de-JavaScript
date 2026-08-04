import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log(`Bem vindo(a) ao nosso banco
    Se você deseja continuar, insira sua senha (123)`)
    let senha = prompt1()
    let saldo = Math.random() * 1000
    let caixinha = 0
saldo = saldo.toFixed(2)
if (senha === '123'){
        banco(saldo)
        console.log("Obrigado por usar nossos serviços")
    }
else if(senha != "123"){
    console.log("Senha errada!")
}    

function banco(saldo){
console.log("\nBem vindo ao banco! O que você gostaria de fazer?")
  let x = 1
    while(x == 1)
        {
            console.log('\n1 - Verificar saldo')
            console.log('2 - Sacar saldo')
            console.log('3 - Inserir saldo')
            console.log('4 - Verificar caixinha')
            console.log('5 - Depositar na caixinha')
            console.log('6 - Sacar da caixinha')
            console.log('7 - Sair')

                            let resposta = Number(prompt1()) // Resposta
                if (resposta == isNaN)
                console.log("\nResposta inválida, redirecionando ao menu")
            else if(resposta == 1){ // Verificar saldo
                console.log(`Seu saldo atual é de R$${saldo}`)
            }
            else if(resposta == 2){ // Saque e verificação
                saldo = Saque_verificar(saldo)
            }
            else if (resposta == 3){ //Depósito na conta
                saldo = AddSaldo(saldo)
                console.log("Deposito bem sucedido, obrigado!")
            }
            
            else if (resposta == 4){ // Caixinha =ahhhhhhhhhhh 
                
            }
            else if(resposta == 7){
                x++
            }          
        }
    }



function Saque_verificar(saldo){
            let cont = 1
            while(cont == 1){
                console.log("\nQuanto você gostaria de sacar?")
                console.log("Seu saldo atual é de R$" + saldo)
                let saque = Number(prompt1())
                
                if (saldo - saque < 0){
                    console.log("Você não pode sacar mais do que tem!")
                    console.log("Você gostaria de tentar novamente? (s/n)")
                    let cont2 = prompt1()
                    if (cont2 == 's')
                        console.log("Retornando!")
                    else{
                        console.log("Redirecionando ao menu")
                        cont++   }
                    }
                    
                    else if (saldo - saque >= 0){
                        saldo = saldo - saque
                        return saldo
                        cont++
                    }
                }
    }
            
            function AddSaldo(saldo){
                let cont = 1
                while (cont == 1){
                    console.log("Me informe quanto você gostaria de depositar em sua conta")
                    console.log("Seu saldo atual é de R$" + saldo)
                let deposito = Number(prompt1())
                console.log("Você tem certeza que gostaria de adicionar RS$" + deposito)
                saldo = saldo + deposito}      
            }