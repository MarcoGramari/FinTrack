import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import ExpenseCard from '../components/ExpenseCard';
import { formatCurrency } from '../utils/formatCurrency';

// ATENÇÃO: DADOS TEMPORÁRIOS (ainda da Etapa 2).
// Servem apenas para testar a interface. NÃO são persistentes e NÃO vêm do Firebase.
// Serão removidos quando o Context e o Firebase forem integrados.
const DESPESAS_TEMPORARIAS = [
  {
    id: '1',
    nome: 'Almoço',
    valor: 35.5,
    categoria: 'Alimentação',
    descricao: 'Almoço no restaurante',
    data: '2026-11-30',
  },
  {
    id: '2',
    nome: 'Ônibus',
    valor: 12,
    categoria: 'Transporte',
    descricao: 'Ida e volta para o IFSP',
    data: '2026-11-30',
  },
  {
    id: '3',
    nome: 'Cinema',
    valor: 28.9,
    categoria: 'Lazer',
    descricao: '',
    data: '2026-11-29',
  },
];

export default function HomeScreen({ navigation }) {
  const despesas = DESPESAS_TEMPORARIAS;
  const total = despesas.reduce((soma, despesa) => soma + despesa.valor, 0);

  return (
    <View style={styles.container}>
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