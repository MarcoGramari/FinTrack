import { createContext, useContext, useEffect, useState } from 'react';
import { buscarDespesas, criarDespesa, removerDespesa } from '../utils/http';

const ExpenseContext = createContext(null);

// Data local de hoje no formato AAAA-MM-DD. Ex.: "2026-11-30"
function dataDeHoje() {
  const agora = new Date();
  const ano = agora.getFullYear();
  const mes = String(agora.getMonth() + 1).padStart(2, '0');
  const dia = String(agora.getDate()).padStart(2, '0');
  return `${ano}-${mes}-${dia}`;
}

export function ExpenseProvider({ children }) {
  const [despesas, setDespesas] = useState([]);

  // Cada situação tem seu próprio estado, como pede o projeto
  const [carregando, setCarregando] = useState(true);
  const [erroCarregamento, setErroCarregamento] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const [erroCadastro, setErroCadastro] = useState(null);
  const [excluindo, setExcluindo] = useState(false);
  const [erroExclusao, setErroExclusao] = useState(null);
  const [sucesso, setSucesso] = useState(null);

  // GET: busca as despesas no Firebase
  async function carregarDespesas() {
    setCarregando(true);
    setErroCarregamento(null);
    try {
      const lista = await buscarDespesas();
      setDespesas(lista);
    } catch (erro) {
      setErroCarregamento(erro.message);
    } finally {
      setCarregando(false);
    }
  }

  // POST: salva uma despesa. Devolve true se deu certo, false se falhou.
  async function adicionarDespesa(dados) {
    setEnviando(true);
    setErroCadastro(null);
    setSucesso(null);
    try {
      const novaDespesa = { ...dados, data: dataDeHoje() };
      const id = await criarDespesa(novaDespesa);
      // Coloca a nova despesa no início da lista, com o ID devolvido pelo Firebase
      setDespesas((atual) => [{ id, ...novaDespesa }, ...atual]);
      setSucesso('Despesa cadastrada com sucesso!');
      return true;
    } catch (erro) {
      setErroCadastro(erro.message);
      return false;
    } finally {
      setEnviando(false);
    }
  }

  // DELETE: exclui uma despesa. Devolve true se deu certo, false se falhou.
  async function excluirDespesa(id) {
    setExcluindo(true);
    setErroExclusao(null);
    setSucesso(null);
    try {
      await removerDespesa(id);
      setDespesas((atual) => atual.filter((despesa) => despesa.id !== id));
      setSucesso('Despesa excluída com sucesso!');
      return true;
    } catch (erro) {
      setErroExclusao(erro.message);
      return false;
    } finally {
      setExcluindo(false);
    }
  }

  function limparErroCadastro() {
    setErroCadastro(null);
  }

  function limparErroExclusao() {
    setErroExclusao(null);
  }

  function limparSucesso() {
    setSucesso(null);
  }

  // Ao abrir o app, o Provider é montado uma vez e busca os dados
  useEffect(() => {
    carregarDespesas();
  }, []);

  const valor = {
    despesas,
    carregando,
    erroCarregamento,
    enviando,
    erroCadastro,
    excluindo,
    erroExclusao,
    sucesso,
    carregarDespesas,
    adicionarDespesa,
    excluirDespesa,
    limparErroCadastro,
    limparErroExclusao,
    limparSucesso,
  };

  return <ExpenseContext.Provider value={valor}>{children}</ExpenseContext.Provider>;
}

// Hook para as telas lerem o Context de forma simples
export function useExpenses() {
  const contexto = useContext(ExpenseContext);
  if (!contexto) {
    throw new Error('useExpenses deve ser usado dentro de um ExpenseProvider.');
  }
  return contexto;
}