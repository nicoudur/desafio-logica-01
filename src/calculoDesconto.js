function calcularDescontoPorPorcentagem(subtotal, porcentagem) {
    const desconto = subtotal * porcentagem / 100;
    const total = subtotal - desconto;
    return total;
}

function calcularDescontoPorValor(subtotal, valor) {
    const total = subtotal - valor;
    return total;
}

module.exports = {
    calcularDescontoPorPorcentagem,
    calcularDescontoPorValor
}