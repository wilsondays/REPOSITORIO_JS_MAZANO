let a = parseFloat(prompt("Digite o valor de A (diferente de zero):"));
let b = parseFloat(prompt("Digite o valor de B:"));
let c = parseFloat(prompt("Digite o valor de C:"));
if (a === 0) {
    alert("O valor de A deve ser diferente de zero.");
}
else {
    let delta = b * b - 4 * a * c;
    if (delta < 0) {
        alert("Não existem raízes reais.");
    }
    else {
        let raiz1 = (-b + Math.sqrt(delta)) / (2 * a);
        let raiz2 = (-b - Math.sqrt(delta)) / (2 * a);
        alert("As raízes são: " + raiz1.toFixed(2) + " e " + raiz2.toFixed(2));
        document.write("Valor de A: " + a + "<br>");
        document.write("Valor de B: " + b + "<br>");
        document.write("Valor de C: " + c + "<br>");
        document.write("Delta: " + delta.toFixed(2) + "<br>");
        document.write("Raiz 1: " + raiz1.toFixed(2) + "<br>");
        document.write("Raiz 2: " + raiz2.toFixed(2) + "<br>");
    }
}