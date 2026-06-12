import prompt from 'prompt-sync';
let prompt1 = prompt();

console.log("Bem vindo ao programa da mensalidade!")
console.log("Me informe o curso que você quer fazer (SI (R$550.00), ADS(R$750.00), CS(R$1150.00), EC(R$1300.00) ou ES(R$950.00))")
let curso = prompt1()
console.log("Me informe se o curso possui desconto (Sim ou Nao)")
let desconto = prompt1()
if (desconto == "Sim"){
    console.log("Me informe o valor do desconto (em porcentagem)")
    let desc = Number(prompt1())
    console.log("O valor da mensalidade do curso de " + curso + " é R$" + total(curso, desconto, desc))
}
else if (desconto == "Nao"){
    console.log("O valor da mensalidade do curso de " + curso + " é R$" + total(curso, desconto))
}
else{
    console.log("Você inseriu um dado errado")}

    
function total(curso, desconto, desc){
    let valor = null
    if (curso == "SI"){
        valor = 550
    }
    if (curso == "ADS"){
        valor = 750
    }
    if (curso == "CS"){
        valor = 1150
    }
    if (curso == "EC"){
        valor = 1300
    }
    if (curso == "ES"){
        valor = 950
    }

    if (desconto == "Sim") {
        valor = valor - (valor * desc / 100);
    }

    return valor;
}