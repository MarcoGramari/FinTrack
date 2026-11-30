import { useEffect } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import ExpenseForm from '../components/ExpenseForm';
import ErrorMessage from '../components/ErrorMessage';
import { useExpenses } from '../context/ExpenseContext';

export default function AddExpenseScreen({ navigation }) {
  const { adicionarDespesa, enviando, erroCadastro, limparErroCadastro } = useExpenses();

  // Ao abrir a tela, apaga qualquer erro de uma tentativa anterior
  useEffect(() => {
    limparErroCadastro();
  }, []);

  async function handleSalvar(dados) {
    const deuCerto = await adicionarDespesa(dados);
    if (deuCerto) {
      navigation.goBack(); // a Home mostra a mensagem de sucesso
    }
    // Se falhou, a tela continua aberta com o erro e os dados digitados
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.conteudo}
      keyboardShouldPersistTaps="handled"
    >
      {erroCadastro ? <ErrorMessage mensagem={erroCadastro} /> : null}
      <ExpenseForm onSubmit={handleSalvar} enviando={enviando} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  conteudo: {
    padding: 16,
  },
});