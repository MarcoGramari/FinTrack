import { FIREBASE_URL } from '../services/firebase';

const TEMPO_LIMITE_MS = 10000; // 10 segundos

// Monta o endereço completo. Ex.: montarUrl('despesas') -> ".../despesas.json"
function montarUrl(caminho) {
  if (!FIREBASE_URL || FIREBASE_URL === 'SUA_URL_DO_FIREBASE') {
    throw new Error(
      'A URL do Firebase ainda não foi configurada. Edite o arquivo src/services/firebase.js.'
    );
  }
  return `${FIREBASE_URL.replace(/\/+$/, '')}/${caminho}.json`;
}

// Função base: faz o fetch, confere o status HTTP e devolve o JSON da resposta.
async function requisicao(caminho, opcoes = {}) {
  const url = montarUrl(caminho);

  // Cancela a requisição se o servidor demorar demais, para a tela não ficar travada
  const controlador = new AbortController();
  const temporizador = setTimeout(() => controlador.abort(), TEMPO_LIMITE_MS);

  try {
    const resposta = await fetch(url, { ...opcoes, signal: controlador.signal });

    if (!resposta.ok) {
      if (resposta.status === 401 || resposta.status === 403) {
        throw new Error(
          `O Firebase recusou o acesso (erro ${resposta.status}). Confira as regras do banco.`
        );
      }
      if (resposta.status === 404) {
        throw new Error('Endereço não encontrado (erro 404). Confira a URL do Firebase.');
      }
      throw new Error(`O servidor respondeu com erro ${resposta.status}.`);
    }

    return await resposta.json();
  } catch (erro) {
    console.log('Falha na requisição:', erro);

    if (erro.name === 'AbortError') {
      throw new Error('O servidor demorou demais para responder. Tente novamente.');
    }
    if (erro instanceof TypeError) {
      throw new Error('Não foi possível conectar ao servidor. Verifique sua internet.');
    }
    throw erro;
  } finally {
    clearTimeout(temporizador);
  }
}

// GET /despesas.json -> lista de despesas
export async function buscarDespesas() {
  const dados = await requisicao('despesas');

  // Banco vazio: o Firebase devolve null em vez de uma lista
  if (!dados) {
    return [];
  }

  // O Firebase devolve um objeto { ID1: {...}, ID2: {...} }. Convertemos em lista.
  return Object.keys(dados)
    .map((id) => ({
      id,
      nome: dados[id].nome,
      valor: Number(dados[id].valor) || 0,
      categoria: dados[id].categoria,
      descricao: dados[id].descricao || '',
      data: dados[id].data,
    }))
    .sort((a, b) => b.id.localeCompare(a.id)); // mais recentes primeiro
}

// POST /despesas.json -> devolve o ID gerado pelo Firebase
export async function criarDespesa(despesa) {
  const resposta = await requisicao('despesas', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(despesa),
  });
  return resposta.name;
}

// DELETE /despesas/ID.json
export async function removerDespesa(id) {
  await requisicao(`despesas/${id}`, { method: 'DELETE' });
}