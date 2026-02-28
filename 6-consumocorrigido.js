// --- Calculadora de Consumo de Combustível ---

const precos = {
  gasolina: 5.8,
  alcool: 3.9,
  diesel: 6.20,
};

function calcularGasto(distancia, consumoKml, tipoCombustivel) {
  let precoUnitario = tipoCombustivel;

  let litrosNecessarios = distancia / consumoKml;
  let custoTotal = litrosNecessarios * precoUnitario;

  return custoTotal;
}

const viagem = {
  destino: "Litoral",
  distancia: 200,
  veiculo: "Corsa",
};

const resultadoGasolina = calcularGasto(viagem.distancia, 10, precos.gasolina);

console.log("Viagem para: " + viagem.destino);
console.log("Custo estimado no Diesel: R$ " + calcularGasto(200, 15, precos.diesel));
console.log("Custo estimado na Gasolina: R$ " + resultadoGasolina);

if (precos.alcool < (precos.gasolina * 0.7)) {
  const mensagem = "O álcool está compensando!";
  console.log(mensagem);
} else {
  const mensagem = "O álcool não está compensando.";
  console.log(mensagem);
}

// Correção: O valor do preço do combustível deve ser numérico para que as operações matemáticas possam ser realizadas corretamente. 
// Além d isso, a função calcularGasto deve ser chamada com os parâmetros corretos para calcular o custo total da viagem.
//  A comparação para verificar se o álcool está compensando também deve ser feita com um valor numérico, e a mensagem deve ser exibida de acordo com a comparação.
//Erro de lógica, o valor do alcool sempre sairia na vantagem.