let  tempo = parseFloat(prompt("Digite o tempo gasto na viagem (em horas):"));
let velocidade = parseFloat(prompt("Digite a velocidade média durante a viagem (em km/h):"));
let distancia = tempo * velocidade;
let litros_usados = distancia / 12;
document.getElementById("demo").innerHTML = `Velocidade Média: ${velocidade.toFixed(2)} km/h<br>Tempo Gasto: ${tempo} horas<br>Distância Percorrida: ${distancia.toFixed(2)} km<br>Litros de Combustível Usados: ${litros_usados.toFixed(2)} litros`;
alert(`Velocidade Média: ${velocidade.toFixed(2)} km/h\nTempo Gasto: ${tempo} horas\nDistância Percorrida: ${distancia.toFixed(2)} km\nLitros de Combustível Usados: ${litros_usados.toFixed(2)} litros`);
