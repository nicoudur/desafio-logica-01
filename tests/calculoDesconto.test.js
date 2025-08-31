const {calcularDescontoPorPorcentagem,calcularDescontoPorValor} = require('../src/calculoDesconto');

const resultaDoCalculoPorPorcentagem = calcularDescontoPorPorcentagem(150,45)

console.log(resultaDoCalculoPorPorcentagem)

const resultaDoCalculoPorValor = calcularDescontoPorValor(120,97)

console.log(resultaDoCalculoPorValor)