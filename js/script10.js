let cotacao = Number(prompt("Informe a cotação atual do dólar (R$):"));
let dolares = Number(prompt("Informe a quantidade de dólares que você possui:"));

let valorEmReais = cotacao * dolares;
alert ("Cotação do dólar: R$ " + cotacao.toFixed(2) + "\n" +
       "Quantidade em dólares: US$ " + dolares.toFixed(2) + "\n" +
       "Valor em reais: R$ " + valorEmReais.toFixed(2));
document.write("<h2>Conversão de Dólar para Real</h2>");
document.write("Cotação do dólar: R$ " + cotacao.toFixed(2) + "<br>");
document.write("Quantidade em dólares: US$ " + dolares.toFixed(2) + "<br>");
document.write("<strong>Valor em reais: R$ " + valorEmReais.toFixed(2) + "</strong>");