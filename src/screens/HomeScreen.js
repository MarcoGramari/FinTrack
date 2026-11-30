import { useEffect } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import ExpenseCard from '../components/ExpenseCard';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import { formatCurrency } from '../utils/formatCurrency';
import { useExpenses } from '../context/ExpenseContext';

export default function HomeScreen({ navigation }) {
  const { despesas, carregando, erroCarregamento, carregarDespesas, sucesso, limparSucesso } =
    useExpenses();

  const total = despesas.reduce((soma, despesa) => soma + despesa.valor, 0);

  // A mensagem de sucesso some sozinha depois de 3 segundos
  useEffect(() => {
    if (!sucesso) {
      return;
    }
    const temporizador = setTimeout(limparSucesso, 3000);
    return () => clearTimeout(temporizador);
  }, [sucesso]);

  return (
    <View style={styles.container}>
      {sucesso ? (
        <View style={styles.sucesso}>
          <Text style={styles.sucessoTexto}>{sucesso}</Text>
        </View>
      ) : null}

      {carregando ? (
        <Loading mensagem="Carregando despesas..." />
      ) : erroCarregamento ? (
        <ErrorMessage mensagem={erroCarregamento} onTentarNovamente={carregarDespesas} />
      ) : (
        <>
          <View style={styles.resumo}>
            <Text style={styles.resumoRotulo}>Total de despesas</Text>
            <Text style={styles.resumoTotal}>{formatCurrency(total)}</Text>
            <Text style={styles.resumoQuantidade}>
              {despesas.length} {despesas.length === 1 ? 'registro' : 'registros'}
            </Text>
          </View>

          <Text style={styles.secao}>Despesas recentes</Text>

          <FlatList
            data={despesas}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <ExpenseCard
                despesa={item}
                onPress={() => navigation.navigate('Detalhes', { despesa: item })}
              />
            )}
            contentContainerStyle={styles.lista}
            ListEmptyComponent={
              <Text style={styles.vazio}>Nenhuma despesa cadastrada ainda.</Text>
            }
          />
        </>
      )}

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate('Cadastro')}
      >
        <Text style={styles.botaoTexto}>+ Adicionar despesa</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  sucesso: {
    backgroundColor: '#E3F4E8',
    borderWidth: 1,
    borderColor: '#1B5E3B',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  sucessoTexto: {
    color: '#1B5E3B',
    fontWeight: '600',
    textAlign: 'center',
  },
  resumo: {
    backgroundColor: '#1B5E3B',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  resumoRotulo: {
    color: '#D7EBDD',
    fontSize: 14,
  },
  resumoTotal: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
    marginVertical: 4,
  },
  resumoQuantidade: {
    color: '#D7EBDD',
    fontSize: 14,
  },
  secao: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1B5E3B',
    marginBottom: 8,
  },
  lista: {
    paddingBottom: 16,
  },
  vazio: {
    textAlign: 'center',
    color: '#6B7B70',
    marginTop: 24,
  },
  botao: {
    backgroundColor: '#1B5E3B',
    borderRadius: 10,
    padding: 16,
    alignItems: 'center',
  },
  botaoTexto: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});