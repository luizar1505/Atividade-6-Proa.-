// Pegando os elementos do HTML
const botao = document.getElementById("botao-contato");
const contato = document.getElementById("contato");

// Ação ao clicar no botão
botao.addEventListener("click", function() {

    contato.textContent = "Meu e-mail: luiza.pacheco@gmail.com";

    botao.textContent = "Contato exibido";

});



// CALCULADORA DE MÉDIA

const campoNota1 = document.getElementById("nota1");
const campoNota2 = document.getElementById("nota2");
const botaoCalcular = document.getElementById("calcular");
const resultado = document.getElementById("resultado");

if (botaoCalcular && campoNota1 && campoNota2 && resultado) {

    botaoCalcular.addEventListener("click", function() {

        if (campoNota1.value === "" || campoNota2.value === "") {
            resultado.textContent = "Digite as duas notas!";
            return;
        }

        const nota1 = Number(campoNota1.value);
        const nota2 = Number(campoNota2.value);

        if (nota1 < 0 || nota1 > 10 || nota2 < 0 || nota2 > 10) {
            resultado.textContent = "Digite notas entre 0 e 10!";
            return;
        }

        const media = (nota1 + nota2) / 2;

        if (media >= 6) {
            resultado.textContent = "Sua média é " + media + " - Aprovado!";
        } else {
            resultado.textContent = "Sua média é " + media + " - Reprovado!";
        }

    });

}