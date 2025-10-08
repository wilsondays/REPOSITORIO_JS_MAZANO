let cotacao = Number(prompt("Informe a cotação atual do dólar (R$):"));
let reais = Number(prompt("Informe a quantidade de reais que você possui:"));

let valorEmDolares = reais / cotacao;

document.write("<h2>Conversão de Real para Dólar</h2>");
document.write("Cotação do dólar: R$ " + cotacao.toFixed(2) + "<br>");
document.write("Quantidade em reais: R$ " + reais.toFixed(2) + "<br>");
document.write("<strong>Valor em dólares: US$ " + valorEmDolares.toFixed(2) + "</strong>");