let totalGeral = 0
//inicio com o campo vazio
limpar()
function adicionar() {
    //recuperar valores nome, quantidade e valor
    let produto = document.getElementById('produto').value;
    let nomeProduto = produto.split('-')[0]; //separa o nome do valor
    let valorUnitario = produto.split('R$')[1]; //separa o valor do nome
    let quantidade = document.getElementById('quantidade').value;
    
    if (isNaN(quantidade) || quantidade <= 0) {
        alert("Insira uma quantidade válida.");
        return;
    }
    //alert(nomeProduto);
    //alert(valorUnitario);
    //alert(quantidade.value);
    //calcular subtotal
    let preco = quantidade * valorUnitario;
    //alert(preco);
    //adicionar no carrinho
    let carrinho = document.getElementById('lista-produtos');
    carrinho.innerHTML = carrinho.innerHTML + `<section class="carrinho__produtos__produto">
          <span class="texto-azul">${quantidade}</span> ${nomeProduto} <span class="texto-azul">R$${preco}</span>
        </section>`;
    //atualizar valor total
    totalGeral = totalGeral + preco;
    let campoTotal = document.getElementById('valor-total');
    campoTotal.textContent = `R$ ${totalGeral}`;
    document.getElementById('quantidade').value = 1;
}

function limpar() {
totalGeral = 0;
document.getElementById('lista-produtos').innerHTML = '';
document.getElementById('valor-total').textContent = 'R$ 0';
document.getElementById('quantidade').value = 1;
}