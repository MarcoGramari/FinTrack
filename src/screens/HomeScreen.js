import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// ATENÇÃO: DADOS TEMPORÁRIOS (Etapa 2).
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

// Formatação provisória. Será substituída por formatCurrency.js na Etapa 3.
function formatarValor(valor) {
  return 'R$ ' + valor.toFixed(2).replace('.', ',');
}

export default function HomeScreen({ navigation }) {
  const despesas = DESPESAS_TEMPORARIAS;
  const total = despesas.reduce((soma, despesa) => soma + despesa.valor, 0);

  function renderDespesa({ item }) {
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('Detalhes', { despesa: item })}
      >
        <View style={styles.cardInfo}>
          <Text style={styles.cardNome}>{item.nome}</Text>
          <Text style={styles.cardCategoria}>{item.categoria}</Text>
        </View>
        <Text style={styles.cardValor}>{formatarValor(item.valor)}</Text>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.resumo}>
        <Text style={styles.resumoRotulo}>Total de despesas</Text>
        <Text style={styles.resumoTotal}>{formatarValor(total)}</Text>
        <Text style={styles.resumoQuantidade}>
          {despesas.length} {despesas.length === 1 ? 'registro' : 'registros'}
        </Text>
      </View>

      <Text style={styles.secao}>Despesas recentes</Text>

      <FlatList
        data={despesas}
        keyExtractor={(item) => item.id}
        renderItem={renderDespesa}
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
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DCE6DF',
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardInfo: {
    flex: 1,
  },
  cardNome: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222222',
  },
  cardCategoria: {
    fontSize: 13,
    color: '#6B7B70',
    marginTop: 2,
  },
  cardValor: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1B5E3B',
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