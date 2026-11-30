import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

export default function Loading({ mensagem = 'Carregando...' }) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#1B5E3B" />
      <Text style={styles.texto}>{mensagem}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  texto: {
    marginTop: 12,
    fontSize: 15,
    color: '#6B7B70',
  },
});