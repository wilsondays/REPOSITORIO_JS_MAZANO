let a = parseInt(prompt("Digite o valor de A:"));
let b = parseInt(prompt("Digite o valor de B:"));
let diferenca = a - b;
let quadrado_diferenca = diferenca * diferenca;
alert(`Valores lidos: A=${a}, B=${b}\n\nResultado do Quadrado da Diferença (A - B)² = ${quadrado_diferenca}`);
document.write(`<h3>Valores lidos:</h3>A = ${a}<br>B = ${b}<br><br><h3>Resultado do Quadrado da Diferença (A - B)² = ${quadrado_diferenca}</h3>`);
document.getElementById("demo").innerHTML = `<h3>Valores lidos:</h3>A = ${a}<br>B = ${b}<br><br><h3>Resultado do Quadrado da Diferença (A - B)² = ${quadrado_diferenca}</h3>`;
