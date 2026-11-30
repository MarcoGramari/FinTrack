// Converte um número em texto no formato brasileiro. Ex.: 1234.5 -> "R$ 1.234,50"
export function formatCurrency(valor) {
  const numero = Number(valor);

  if (Number.isNaN(numero)) {
    return 'R$ 0,00';
  }

  // toFixed(2) garante duas casas decimais e devolve texto, ex.: "1234.50"
  const [parteInteira, parteDecimal] = numero.toFixed(2).split('.');

  // A expressão regular insere um ponto a cada grupo de 3 dígitos (milhar)
  const inteiroComMilhar = parteInteira.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

  return `R$ ${inteiroComMilhar},${parteDecimal}`;
}