let A = prompt("Digite o valor de A:");
let B = prompt("Digite o valor de B:");

document.write("<h3>Antes da troca:</h3>");
document.write("A = " + A + "<br>");
document.write("B = " + B + "<br><br>");

let temp = A;
A = B;
B = temp;

document.write("<h3>Depois da troca:</h3>");
document.write("A = " + A + "<br>");
document.write("B = " + B + "<br>");