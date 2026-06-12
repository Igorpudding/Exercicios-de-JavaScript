import prompt from 'prompt-sync'
let prompt1 = prompt();

console.log("Digite 5 números!")
 const nums = []

for (let cont = 0; cont < 5; cont++){
    let add = Number(prompt1())
    nums.push(add)
    if (cont == 4){
        for (let cont1 = 0; cont1 < 5; cont1++){
            if (cont1 == 0){console.log(); console.log("Os números que você digitou são:")}
            console.log(nums[cont1])
        }
    }
}