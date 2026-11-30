import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>FinTrack</Text>
      <Text style={styles.subtitle}>Controle de despesas pessoais</Text>
      <Text style={styles.note}>Etapa 1: projeto inicial funcionando</Text>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1B5E3B',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 16,
    color: '#D7EBDD',
    marginTop: 8,
  },
  note: {
    fontSize: 13,
    color: '#A8CDB4',
    marginTop: 24,
  },
});