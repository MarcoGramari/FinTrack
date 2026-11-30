import { useEffect } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import ErrorMessage from '../components/ErrorMessage';
import { formatCurrency } from '../utils/formatCurrency';
import { useExpenses } from '../context/ExpenseContext';

// Converte "2026-11-30" em "30/11/2026"
function formatarData(dataIso) {
  if (!dataIso) {
    return '-';
  }
  const [ano, mes, dia] = dataIso.split('-');
  return `${dia}/${mes}/${ano}`;
}

export default function ExpenseDetailsScreen({ route, navigation }) {
  const { excluirDespesa, excluindo, erroExclusao, limparErroExclusao } = useExpenses();
  const despesa = route.params?.despesa;

  // Ao abrir a tela, apaga qualquer erro de uma tentativa anterior
  useEffect(() => {
    limparErroExclusao();
  }, []);

  if (!despesa) {
    return (
      <View style={styles.centro}>
        <Text style={styles.vazio}>Despesa não encontrada.</Text>
      </View>
    );
  }

  function handleExcluir() {
    Alert.alert('Excluir despesa', 'Tem certeza que deseja excluir esta despesa?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          const deuCerto = await excluirDespesa(despesa.id);
          if (deuCerto) {
            navigation.goBack(); // a Home mostra a mensagem de sucesso
          }
        },
      },
    ]);
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.conteudo}>
      <View style={styles.card}>
        <Text style={styles.nome}>{despesa.nome}</Text>
        <Text style={styles.valor}>{formatCurrency(despesa.valor)}</Text>

        <Text style={styles.rotulo}>Categoria</Text>
        <Text style={styles.texto}>{despesa.categoria}</Text>

        <Text style={styles.rotulo}>Descrição</Text>
        <Text style={styles.texto}>{despesa.descricao || 'Sem descrição'}</Text>

        <Text style={styles.rotulo}>Data de cadastro</Text>
        <Text style={styles.texto}>{formatarData(despesa.data)}</Text>
      </View>

      {erroExclusao ? <ErrorMessage mensagem={erroExclusao} /> : null}

      <TouchableOpacity
        style={[styles.botaoExcluir, excluindo && styles.botaoDesativado]}
        onPress={handleExcluir}
        disabled={excluindo}
      >
        <Text style={styles.botaoExcluirTexto}>
          {excluindo ? 'Excluindo...' : 'Excluir despesa'}
        </Text>
      </TouchableOpacity>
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
  centro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vazio: {
    color: '#6B7B70',
    fontSize: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DCE6DF',
    padding: 20,
  },
  nome: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222222',
  },
  valor: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1B5E3B',
    marginTop: 4,
    marginBottom: 12,
  },
  rotulo: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7B70',
    marginTop: 12,
  },
  texto: {
    fontSize: 16,
    color: '#222222',
    marginTop: 2,
  },
  botaoExcluir: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#C0392B',
    borderRadius: 10,
    padding: 16,
    alignItems: 'center',
    marginTop: 24,
  },
  botaoDesativado: {
    opacity: 0.6,
  },
  botaoExcluirTexto: {
    color: '#C0392B',
    fontSize: 16,
    fontWeight: 'bold',
  },
});