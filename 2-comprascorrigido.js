// --- Sistema de compras ---
// O objetivo deste código é simular um sistema de compras simples, onde o usuário pode aplicar um desconto em um produto e atualizar o estoque. Identifique os erros presentes no código e corrija-os para que o sistema funcione corretamente.

const produto = {
  nome: "Teclado Gamer",
  preco: 50.00,
  estoque: 10,
};

function aplicarDesconto(preco) {
  return preco * 0.8; // Aplica um desconto de 20% (multiplica por 0.8)
}

const precoFinal = aplicarDesconto(produto.preco);

produto.estoque = produto.estoque - 1;

console.log("Produto: " + produto.nome);
console.log("Preço com desconto: " + precoFinal);
console.log("Estoque atual: " + produto.estoque);

// Correção: o preço deve ser adicionado em valor numérico ao invés de string, e a variavél da function deve ter o nome corredo, preço ao invés do valor, conforme dito no exercício.
// Além disso, a função de desconto deve ser chamada para calcular o preço final com desconto, e o estoque deve ser atualizado corretamente subtraindo o númerico 1 do estoque atual.

//function aplicarDesconto(preco) {
  //return preco * 0.8; // Aplica um desconto de 20%
//}

//function aplicarDesconto(preco) {
  //return preco - 20;
//}