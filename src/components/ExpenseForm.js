import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { validarDespesa, converterValor } from '../utils/validation';

const CATEGORIAS = ['Alimentação', 'Transporte', 'Moradia', 'Lazer', 'Saúde', 'Outros'];

// Props:
// - onSubmit(dados): chamada quando os dados são válidos
// - enviando: se true, o botão fica desativado (usado quando houver envio ao Firebase)
export default function ExpenseForm({ onSubmit, enviando = false }) {
  const [nome, setNome] = useState('');
  const [valor, setValor] = useState('');
  const [categoria, setCategoria] = useState('');
  const [descricao, setDescricao] = useState('');
  const [erros, setErros] = useState({});

  // Remove a mensagem de erro de um campo quando o usuário volta a editá-lo
  function limparErro(campo) {
    if (erros[campo]) {
      setErros({ ...erros, [campo]: undefined });
    }
  }

  function handleSubmit() {
    const novosErros = validarDespesa({ nome, valor, categoria });
    setErros(novosErros);

    // Se houver qualquer erro, não envia
    if (Object.keys(novosErros).length > 0) {
      return;
    }

    onSubmit({
      nome: nome.trim(),
      valor: converterValor(valor),
      categoria,
      descricao: descricao.trim(),
    });
  }

  return (
    <View>
      <Text style={styles.rotulo}>Nome da despesa</Text>
      <TextInput
        style={[styles.input, erros.nome && styles.inputErro]}
        placeholder="Ex.: Almoço"
        value={nome}
        onChangeText={(texto) => {
          setNome(texto);
          limparErro('nome');
        }}
      />
      {erros.nome ? <Text style={styles.erro}>{erros.nome}</Text> : null}

      <Text style={styles.rotulo}>Valor (R$)</Text>
      <TextInput
        style={[styles.input, erros.valor && styles.inputErro]}
        placeholder="Ex.: 35,50"
        keyboardType="decimal-pad"
        value={valor}
        onChangeText={(texto) => {
          setValor(texto);
          limparErro('valor');
        }}
      />
      {erros.valor ? <Text style={styles.erro}>{erros.valor}</Text> : null}

      <Text style={styles.rotulo}>Categoria</Text>
      <View style={styles.categorias}>
        {CATEGORIAS.map((item) => (
          <TouchableOpacity
            key={item}
            style={[styles.chip, categoria === item && styles.chipSelecionado]}
            onPress={() => {
              setCategoria(item);
              limparErro('categoria');
            }}
          >
            <Text
              style={[styles.chipTexto, categoria === item && styles.chipTextoSelecionado]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      {erros.categoria ? <Text style={styles.erro}>{erros.categoria}</Text> : null}

      <Text style={styles.rotulo}>Descrição (opcional)</Text>
      <TextInput
        style={[styles.input, styles.inputMultilinha]}
        placeholder="Ex.: Almoço com a família"
        multiline
        value={descricao}
        onChangeText={setDescricao}
      />

      <TouchableOpacity
        style={[styles.botao, enviando && styles.botaoDesativado]}
        onPress={handleSubmit}
        disabled={enviando}
      >
        <Text style={styles.botaoTexto}>{enviando ? 'Salvando...' : 'Salvar despesa'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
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
  inputErro: {
    borderColor: '#C0392B',
  },
  inputMultilinha: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  erro: {
    color: '#C0392B',
    fontSize: 13,
    marginTop: 4,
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
  botaoDesativado: {
    opacity: 0.6,
  },
  botaoTexto: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});