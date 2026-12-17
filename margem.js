const custo = 62.23;
const preco = 128.90;
const desconto = 20;
const comissaoShopee = 0.14;
const taxaFixa = 4.50;
const imposto = 0.0883;

function calcularLucro() {
  const recebido = preco - desconto;
  const comissao = recebido * comissaoShopee;
  const das = recebido * imposto;
  const lucro = recebido - custo - comissao - taxaFixa - das;
  return lucro;
}

console.log("Lucro por unidade: R$", calcularLucro().toFixed(2));