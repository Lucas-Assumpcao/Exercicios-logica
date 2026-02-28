// --- Conversor de Medidas de Fábrica ---

const mlPorLitro = 1000;

function converterMlParaLitro(quantidadeMl) {
  const resultado = quantidadeMl / mlPorLitro;
  return resultado;
}

function converterLitroParaMl(quantidadeLitros) {
  const resultado = quantidadeLitros * mlPorLitro;
  return resultado;
}

const producaoDia = {
  lote1: 0, // ml
  lote2: 2, // litros
};

const calculoLote1 = converterMlParaLitro(producaoDia.lote1);
const calculoLote2 = converterLitroParaMl(producaoDia.lote2);

console.log("--- Relatório de Produção ---");
console.log("Lote 1: " + calculoLote1 + "L");
console.log("Lote 2: " + calculoLote2 + "ml");

const estoqueBaixo = true;

if ((producaoDia.lote1 == 0)) {
  console.log("Atenção: Estoque zerado!");
}


// O valor precisa ser numerico, as contas dentro das funções estavam erradas e foram corrigidas. No caso do erro da mensagem de estoque zerado, existe uma diferenca entre = , == . ===.