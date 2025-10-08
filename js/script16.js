let votosA = Number(prompt("Digite a quantidade de votos válidos para o candidato A:"));
let votosB = Number(prompt("Digite a quantidade de votos válidos para o candidato B:"));
let votosC = Number(prompt("Digite a quantidade de votos válidos para o candidato C:"));

let votosNulos = Number(prompt("Digite a quantidade de votos nulos:"));
let votosBrancos = Number(prompt("Digite a quantidade de votos em branco:"));

let totalEleitores = votosA + votosB + votosC + votosNulos + votosBrancos;

let percValidos = ((votosA + votosB + votosC) / totalEleitores) * 100;
let percA = (votosA / totalEleitores) * 100;
let percB = (votosB / totalEleitores) * 100;
let percC = (votosC / totalEleitores) * 100;
let percNulos = (votosNulos / totalEleitores) * 100;
let percBrancos = (votosBrancos / totalEleitores) * 100;


alert(`Total de eleitores: ${totalEleitores}\n\nPercentuais:\nVotos válidos: ${percValidos.toFixed(2)}%\nCandidato A: ${percA.toFixed(2)}%\nCandidato B: ${percB.toFixed(2)}%\nCandidato C: ${percC.toFixed(2)}%\nVotos nulos: ${percNulos.toFixed(2)}%\nVotos em branco: ${percBrancos.toFixed(2)}%`);

document.write("<h2>Resultado da Eleição Sindical</h2>");
document.write("Total de eleitores: " + totalEleitores + "<br><br>");
document.write("<strong>Percentuais:</strong><br>");
document.write("Votos válidos: " + percValidos.toFixed(2) + "%<br>");
document.write("Candidato A: " + percA.toFixed(2) + "%<br>");
document.write("Candidato B: " + percB.toFixed(2) + "%<br>");
document.write("Candidato C: " + percC.toFixed(2) + "%<br>");
document.write("Votos nulos: " + percNulos.toFixed(2) + "%<br>");
document.write("Votos em branco: " + percBrancos.toFixed(2) + "%<br>");