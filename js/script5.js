let valor = parseFloat(prompt("Digite o valor da prestação:"));
let tempo = parseInt(prompt("Digite o tempo em meses para pagamento:"));
let taxa = parseFloat(prompt("Digite a taxa de juros mensal (em %):"));
let prestacao = valor + ((valor * taxa/100) * tempo);


alert(`Valor do Produto: R$ ${valor.toFixed(2)}\nTempo de Pagamento: ${tempo} meses\nTaxa de Juros Mensal: ${(taxa)}%\nValor da Prestação: R$ ${prestacao.toFixed(2)}`);