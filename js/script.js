

let produtos = [
    { id: 1, nome: "Camiseta", preco: 80 },
    { id: 2, nome: "Moletom", preco: 150 },
    { id: 3, nome: "Tênis", preco: 250 }
];



let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];



function adicionar(id) {
    let produto = produtos.find(function(p) {
        return p.id == id;
    });

    carrinho.push(produto);

    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    mostrarCarrinho();
}



function mostrarCarrinho() {
    let itens = document.getElementById("itens");
    let total = 0;

    itens.innerHTML = "";

    carrinho.forEach(function(produto, i) {
        itens.innerHTML += `
            <p>
                ${produto.nome} - R$ ${produto.preco}
                <button onclick="remover(${i})">Excluir</button>
            </p>
        `;

        total = total + produto.preco;
    });

    document.getElementById("total").innerText = total.toFixed(2);
}



function remover(i) {
    carrinho.splice(i, 1);

    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    mostrarCarrinho();
}



function limparCarrinho() {
    carrinho = [];

    localStorage.removeItem("carrinho");

    mostrarCarrinho();
}



document.getElementById("formulario").addEventListener("submit", function(event) {
    event.preventDefault();

    let nome = document.getElementById("nome").value.trim();
    let endereco = document.getElementById("endereco").value.trim();
    let pagamento = document.getElementById("pagamento").value;

    if (nome == "" || endereco == "" || pagamento == "") {
        alert("Preencha todos os campos!");
    } else if (carrinho.length == 0) {
        alert("Adicione produtos ao carrinho!");
    } else {
        alert("Pedido realizado com sucesso! Obrigado pela compra, " + nome);

        let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];

        pedidos.push({
            nome: nome,
            endereco: endereco,
            pagamento: pagamento,
            produtos: carrinho
        });

        localStorage.setItem("pedidos", JSON.stringify(pedidos));

        limparCarrinho();

        document.getElementById("formulario").reset();
    }
});



mostrarCarrinho();