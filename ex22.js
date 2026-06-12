import prompt from 'prompt-sync'
let prompt1 = prompt()

console.log(`Bem vindo ao programa da média!
    Me informe 3 notas, e eu te darei a média e a aprovação do aluno
    Digite a primeira nota`)
    let nota1 = Number(prompt1())
    console.log()
    console.log("Agora digite a segunda nota")
    let nota2  = Number(prompt1())
    console.log()
    
    console.log("Agora digite a última nota")
    let nota3  = Number(prompt1())
    console.log()

if(passou(nota1, nota2, nota3) == true){
    console.log("O aluno passou com uma média de " + Media(nota1,nota2,nota3))
}
else if(passou(nota1,nota2,nota3) == false){
    console.log("O aluno não passou :(, está com uma média de " + Media(nota1,nota2,nota3))
}






    //function

    function passou(nota1,nota2,nota3){
        let media = (nota1 + nota2 + nota3) / 3
        let passou = null
        if (media < 6){
            passou = false
        }
        else if (media >= 6){
            passou = true
        }
        return passou
    }

        function Media(nota1,nota2,nota3){
        let media = (nota1 + nota2 + nota3) / 3
        return media
    }



