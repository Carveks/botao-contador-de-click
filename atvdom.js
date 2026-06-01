let numero =0;

const contador = document.getElementById("num")
const botao = document.getElementById("add")


botao.addEventListener("click", () => {
    numero++; //numero = numero + 1
    contador.innerText = numero;
})


// const botao = document.getElementById("add")

// botao.addEventListener("click", () => {
    
// })

/* Logica

define a variavel "numero" como "0"
depois puxa algumas variaveis do HTML pro JS
depois declara que, ao click no "botao"
a variavel "numero" vai incrementar ela mesma ou seja numero + 1
depois a tag "contador.innerText" diz que o valor de "contador"
sera alterado para o valor de "numero"
"contado" é uma TAG "p" no HTML, então o "P" assume um novo valor que será o valor de "numero".*/