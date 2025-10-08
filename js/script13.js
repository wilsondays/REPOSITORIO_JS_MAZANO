let a = parseFloat(prompt("Digite o valor de a:"));
let b = parseFloat(prompt("Digite o valor de b:"));
let c = parseFloat(prompt("Digite o valor de c:"));
let soma_quadrados = (a * a) + (b * b) + (c * c);
alert(`Valores lidos: a=${a}, b=${b}, c=${c}\n\nResultado da Soma dos Quadrados = ${soma_quadrados}`);
document.write(`<h3>Valores lidos:</h3>a = ${a}<br>b = ${b}<br>c = ${c}<br><br><h3>Resultado da Soma dos Quadrados = ${soma_quadrados}</h3>`);
document.getElementById("demo").innerHTML = `<h3>Valores lidos:</h3>a = ${a}<br>b = ${b}<br>c = ${c}<br><br><h3>Resultado da Soma dos Quadrados = ${soma_quadrados}</h3>`;