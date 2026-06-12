import prompt from 'prompt-sync'
let prompt1 = prompt()


console.log("Bem vindo ao programa da predição da leitura 👻")
console.log("Para começar, me informe o livro que você quer ler")
let livro = prompt1()
console.log()

console.log("Agora me informe a quantidade de páginas que o livro possui")
let pagina = Number(prompt1())
console.log()

console.log("Por fim, me informe quanto tempo leva para você ler uma página (em segundos)")
let velocidade = Number(prompt1())
console.log()

console.log("Você irá ler " + livro + " em cerca de " + hora(pagina, velocidade) + " horas!")







function hora(velocidade, pagina){
    let tempo = velocidade * pagina
    tempo = tempo / 3600
    tempo = tempo.toFixed(2)
    return tempo
}