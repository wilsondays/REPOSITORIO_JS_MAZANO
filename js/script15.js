let salariomensal = parseFloat(prompt("Digite o valor do salário mensal (SM):"));
let percentualreajuste = parseFloat(prompt("Digite o valor do percentual de reajuste (PR) em %:"));
let novosalario = salariomensal + (salariomensal * percentualreajuste / 100);

alert(`Salário Mensal (SM): R$ ${salariomensal.toFixed(2)}\nPercentual de Reajuste (PR): ${percentualreajuste}%\nNovo Salário (NS): R$ ${novosalario.toFixed(2)}`);
document.write(`<h3>Salário Mensal (SM):</h3>R$ ${salariomensal.toFixed(2)}<br><h3>Percentual de Reajuste (PR):</h3>${percentualreajuste}%<br><br><h3>Novo Salário (NS):</h3>R$ ${novosalario.toFixed(2)}`);