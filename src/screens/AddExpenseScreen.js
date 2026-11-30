import { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const CATEGORIAS = ['Alimentação', 'Transporte', 'Moradia', 'Lazer', 'Saúde', 'Outros'];

export default function AddExpenseScreen({ navigation }) {
  const [nome, setNome] = useState('');
  const [valor, setValor] = useState('');
  const [categoria, setCategoria] = useState('');
  const [descricao, setDescricao] = useState('');

  function handleSalvar() {
    // Etapa 2: ainda não valida nem salva. Isso entra nas Etapas 3 a 5.
    Alert.alert(
      'Etapa 2',
      'A despesa ainda não é salva. Nesta etapa só a interface está pronta.',
      [{ text: 'OK', onPress: () => navigation.goBack() }]
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.conteudo}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.rotulo}>Nome da despesa</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex.: Almoço"
        value={nome}
        onChangeText={setNome}
      />

      <Text style={styles.rotulo}>Valor (R$)</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex.: 35,50"
        keyboardType="decimal-pad"
        value={valor}
        onChangeText={setValor}
      />

      <Text style={styles.rotulo}>Categoria</Text>
      <View style={styles.categorias}>
        {CATEGORIAS.map((item) => (
          <TouchableOpacity
            key={item}
            style={[styles.chip, categoria === item && styles.chipSelecionado]}
            onPress={() => setCategoria(item)}
          >
            <Text
              style={[styles.chipTexto, categoria === item && styles.chipTextoSelecionado]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.rotulo}>Descrição (opcional)</Text>
      <TextInput
        style={[styles.input, styles.inputMultilinha]}
        placeholder="Ex.: Almoço com a família"
        multiline
        value={descricao}
        onChangeText={setDescricao}
      />

      <TouchableOpacity style={styles.botao} onPress={handleSalvar}>
        <Text style={styles.botaoTexto}>Salvar despesa</Text>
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
  rotulo: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1B5E3B',
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCE6DF',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
  },
  inputMultilinha: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  categorias: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  chip: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCE6DF',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
    marginRight: 8,
    marginBottom: 8,
  },
  chipSelecionado: {
    backgroundColor: '#1B5E3B',
    borderColor: '#1B5E3B',
  },
  chipTexto: {
    color: '#333333',
    fontSize: 14,
  },
  chipTextoSelecionado: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  botao: {
    backgroundColor: '#1B5E3B',
    borderRadius: 10,
    padding: 16,
    alignItems: 'center',
    marginTop: 24,
  },
  botaoTexto: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});