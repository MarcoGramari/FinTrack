import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Se onTentarNovamente for passada, mostra o botão "Tentar novamente".
export default function ErrorMessage({ mensagem, onTentarNovamente }) {
  return (
    <View style={styles.caixa}>
      <Text style={styles.titulo}>Ops, algo deu errado</Text>
      <Text style={styles.texto}>{mensagem}</Text>
      {onTentarNovamente ? (
        <TouchableOpacity style={styles.botao} onPress={onTentarNovamente}>
          <Text style={styles.botaoTexto}>Tentar novamente</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  caixa: {
    backgroundColor: '#FDECEA',
    borderWidth: 1,
    borderColor: '#C0392B',
    borderRadius: 10,
    padding: 14,
    marginVertical: 12,
  },
  titulo: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#C0392B',
  },
  texto: {
    fontSize: 14,
    color: '#7B241C',
    marginTop: 4,
  },
  botao: {
    alignSelf: 'flex-start',
    backgroundColor: '#C0392B',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 14,
    marginTop: 10,
  },
  botaoTexto: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
});