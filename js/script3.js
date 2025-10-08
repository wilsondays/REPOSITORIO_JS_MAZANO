let altura = parseFloat(prompt("Digite a altura da lata de óleo (em cm):"));
let raio = parseFloat(prompt("Digite o raio da base da lata de óleo (em cm):"));
const pi = Math.PI;
let volume = pi * Math.pow(raio, 2) * altura;
document.getElementById("demo").innerHTML = `O volume da lata de óleo é: ${volume.toFixed(2)} cm³`;
alert(`O volume da lata de óleo é: ${volume.toFixed(2)} cm³`);