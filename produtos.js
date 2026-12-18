const produtos = [
  { nome: "Shampoo 1L", custo: 62.23, preco: 128.90 },
  { nome: "Mascara 500g", custo: 38.50, preco: 89.90 },
  { nome: "Leave-in 150ml", custo: 22.90, preco: 54.90 },
  { nome: "Oleo 60ml", custo: 31.00, preco: 49.90 },
];

function faixaShopee(preco) {
  if (preco <= 79.99) return { percentual: 0.20, fixo: 4.50 };
  if (preco <= 99.99) return { percentual: 0.14, fixo: 16.00 };
  if (preco <= 199.99) return { percentual: 0.14, fixo: 20.00 };
  return { percentual: 0.14, fixo: 26.00 };
}

function calcularLucro(produto) {
  const faixa = faixaShopee(produto.preco);
  const comissao = produto.preco * faixa.percentual;
  const das = produto.preco * 0.0883;
  return produto.preco - produto.custo - comissao - faixa.fixo - das;
}

const comLucro = produtos.map((produto) => ({
  nome: produto.nome,
  lucro: calcularLucro(produto),
}));

comLucro.forEach((item) => {
  console.log(item.nome, "- lucro: R$", item.lucro.toFixed(2));
});

const bons = comLucro.filter((item) => item.lucro > 10);
console.log("Produtos com lucro acima de R$ 10:", bons.length);