let valor = parseInt(prompt("Digite o primeiro valor:"));
let valor2 = parseInt(prompt("Digite o segundo valor:"));
if (valor > valor2) {
    alert("O primeiro valor é maior que o segundo.");
} else if (valor < valor2) {
    alert("O segundo valor é maior que o primeiro.");
} else {
    alert("Os dois valores são iguais.");
}
document.write("Primeiro valor: " + valor + "<br>");
document.write("Segundo valor: " + valor2 + "<br>");
document.write("Resultado: ");
if (valor > valor2) {
    document.write("O primeiro valor é maior que o segundo.");
} else if (valor < valor2) {
    document.write("O segundo valor é maior que o primeiro.");
} else {
    document.write("Os dois valores são iguais.");
}
