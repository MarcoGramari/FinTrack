// Aceita "35", "35,5", "35.50" e também negativos como "-5" (que serão rejeitados depois).
const FORMATO_NUMERICO = /^-?\d+(\.\d+)?$/;

// Troca a vírgula por ponto, porque o JavaScript só entende ponto como separador decimal.
function normalizarValor(texto) {
  return texto.trim().replace(',', '.');
}

// Converte o texto digitado em número com no máximo 2 casas decimais.
// Ex.: "35,50" -> 35.5
export function converterValor(texto) {
  const numero = Number(normalizarValor(texto));
  return Math.round(numero * 100) / 100;
}

// Recebe os campos do formulário e devolve um objeto com as mensagens de erro.
// Se o objeto voltar vazio ({}), os dados são válidos.
export function validarDespesa({ nome, valor, categoria }) {
  const erros = {};

  if (!nome.trim()) {
    erros.nome = 'Informe o nome da despesa.';
  }

  if (!valor.trim()) {
    erros.valor = 'Informe o valor.';
  } else if (!FORMATO_NUMERICO.test(normalizarValor(valor))) {
    erros.valor = 'O valor deve ser um número. Ex.: 35,50';
  } else if (converterValor(valor) <= 0) {
    erros.valor = 'O valor deve ser maior que zero.';
  }

  if (!categoria) {
    erros.categoria = 'Selecione uma categoria.';
  }

  return erros;
}