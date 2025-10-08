let a = parseInt(prompt("Digite o primeiro valor (A):"));
let b = parseInt(prompt("Digite o segundo valor (B):"));
let c = parseInt(prompt("Digite o terceiro valor (C):"));
if (a <= b && a <= c) {
    if (b <= c) {
        alert("Ordem crescente: " + a + ", " + b + ", " + c);
    } else {
        alert("Ordem crescente: " + a + ", " + c + ", " + b);
    }
} else if (b <= a && b <= c) {
    if (a <= c) {
        alert("Ordem crescente: " + b + ", " + a + ", " + c);
    } else {
        alert("Ordem crescente: " + b + ", " + c + ", " + a);
    }
} else {
    if (a <= b) {
        alert("Ordem crescente: " + c + ", " + a + ", " + b);
    } else {
        alert("Ordem crescente: " + c + ", " + b + ", " + a);
    }
}