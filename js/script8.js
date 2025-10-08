let comprimento = parseFloat(prompt("Digite o comprimento da caixa (em metros):"));
let largura = parseFloat(prompt("Digite a largura da caixa (em metros):"));
let altura = parseFloat(prompt("Digite a altura da caixa (em metros):"));
let volume = comprimento * largura * altura;
alert(`Dimensões da Caixa:\nComprimento: ${comprimento.toFixed(2)} m\nLargura: ${largura.toFixed(2)} m\nAltura: ${altura.toFixed(2)} m\n\nVolume da Caixa: ${volume.toFixed(2)} m³`);
document.write(`<h3>Dimensões da Caixa:</h3>Comprimento: ${comprimento.toFixed(2)} m<br>Largura: ${largura.toFixed(2)} m<br>Altura: ${altura.toFixed(2)} m<br><br><h3>Volume da Caixa:</h3>${volume.toFixed(2)} m³`);
document.getElementById("demo").innerHTML = `<h3>Dimensões da Caixa:</h3>Comprimento: ${comprimento.toFixed(2)} m<br>Largura: ${largura.toFixed(2)} m<br>Altura: ${altura.toFixed(2)} m<br><br><h3>Volume da Caixa:</h3>${volume.toFixed(2)} m³`;