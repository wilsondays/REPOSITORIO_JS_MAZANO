let nota1 = parseFloat(prompt("Digite a primeira nota:"));
let nota2 = parseFloat(prompt("Digite a segunda nota:"));
let nota3 = parseFloat(prompt("Digite a terceira nota:"));
let nota4 = parseFloat(prompt("Digite a quarta nota:"));
let media = (nota1 + nota2 + nota3 + nota4) / 4;
if (media >= 7) {
    alert("Aluno aprovado! Média: " + media.toFixed(2));
}
else {
    let notaExame = parseFloat(prompt("Aluno em exame! Digite a nota do exame:"));
    let novaMedia = (media + notaExame) / 2;
    if (novaMedia >= 5) {
        alert("Aluno aprovado em exame! Nova média: " + novaMedia.toFixed(2));
    }
    else {
        alert("Aluno reprovado! Nova média: " + novaMedia.toFixed(2));
    }
}
document.write("Primeira nota: " + nota1 + "<br>");
document.write("Segunda nota: " + nota2 + "<br>");
document.write("Terceira nota: " + nota3 + "<br>"); 
document.write("Quarta nota: " + nota4 + "<br>");
document.write("Média: " + media.toFixed(2) + "<br>");
if (media >= 7) {
    document.write("Aluno aprovado!<br>");
}
else {
    document.write("Aluno em exame!<br>");
    document.write("Nota do exame: " + notaExame + "<br>");
    let novaMedia = (media + notaExame) / 2;
    document.write("Nova média: " + novaMedia.toFixed(2) + "<br>");
    if (novaMedia >= 5) {
        document.write("Aluno aprovado em exame!<br>");
    }
    else {
        document.write("Aluno reprovado!<br>");
    }
}