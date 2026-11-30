import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { formatCurrency } from '../utils/formatCurrency';

export default function ExpenseCard({ despesa, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.info}>
        <Text style={styles.nome}>{despesa.nome}</Text>
        <Text style={styles.categoria}>{despesa.categoria}</Text>
      </View>
      <Text style={styles.valor}>{formatCurrency(despesa.valor)}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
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
  info: {
    flex: 1,
  },
  nome: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222222',
  },
  categoria: {
    fontSize: 13,
    color: '#6B7B70',
    marginTop: 2,
  },
  valor: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1B5E3B',
  },
});