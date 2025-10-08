let nota1 = parseFloat(prompt("Digite a primeira nota:"));
let nota2 = parseFloat(prompt("Digite a segunda nota:"));
let nota3 = parseFloat(prompt("Digite a terceira nota:"));
let nota4 = parseFloat(prompt("Digite a quarta nota:"));
let media = (nota1 + nota2 + nota3 + nota4) / 4;

if (media >= 5) {
    alert("Aluno aprovado! Média: " + media.toFixed(2));
}
else {
    alert("Aluno reprovado! Média: " + media.toFixed(2));
}
document.write("Primeira nota: " + nota1 + "<br>");
document.write("Segunda nota: " + nota2 + "<br>");
document.write("Terceira nota: " + nota3 + "<br>"); 
document.write("Quarta nota: " + nota4 + "<br>");
document.write("Média: " + media.toFixed(2) + "<br>");
if (media >= 5) {
    document.write("Aluno aprovado!<br>");
}
else {
    document.write("Aluno reprovado!<br>");
}   