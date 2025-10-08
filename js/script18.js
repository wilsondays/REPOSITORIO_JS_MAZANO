let numero = parseInt(prompt("Digite um valor inteiro (positivo ou negativo):"));

if (numero < 0) {
    numero = numero * -1;
}
alert("O valor em módulo é: " + numero);

document.write("Valor em módulo: " + numero + "<br>");