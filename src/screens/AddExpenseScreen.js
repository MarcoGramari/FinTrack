import { Alert, ScrollView, StyleSheet } from 'react-native';
import ExpenseForm from '../components/ExpenseForm';
import { formatCurrency } from '../utils/formatCurrency';

export default function AddExpenseScreen({ navigation }) {
  function handleSalvar(dados) {
    // Etapa 3: os dados já passaram na validação, mas AINDA NÃO são salvos.
    // O salvamento real (Context + Firebase) entra nas Etapas 4 e 5.
    Alert.alert(
      'Formulário válido',
      `${dados.nome} — ${formatCurrency(dados.valor)} (${dados.categoria})\n\nA despesa ainda não é salva. O armazenamento entra nas próximas etapas.`,
      [{ text: 'OK', onPress: () => navigation.goBack() }]
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.conteudo}
      keyboardShouldPersistTaps="handled"
    >
      <ExpenseForm onSubmit={handleSalvar} />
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