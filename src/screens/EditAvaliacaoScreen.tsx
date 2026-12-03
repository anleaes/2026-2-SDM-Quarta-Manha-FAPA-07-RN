import { DrawerScreenProps } from '@react-navigation/drawer';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Button, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { API_URL, authHeaders } from '../api';
import { DrawerParamList } from '../navigation/DrawerNavigator';

type Props = DrawerScreenProps<DrawerParamList, 'EditAvaliacao'>;

const EditAvaliacaoScreen = ({ route, navigation }: Props) => {
  const { avaliacao } = route.params;
  const [nota, setNota] = useState(String(avaliacao.nota ?? ''));
  const [nota_atendimento, setNotaAtendimento] = useState(String(avaliacao.nota_atendimento ?? ''));
  const [comentario, setComentario] = useState(String(avaliacao.comentario ?? ''));
  const [recomendaria, setRecomendaria] = useState(Boolean(avaliacao.recomendaria));
  const [resposta_empresa, setRespostaEmpresa] = useState(String(avaliacao.resposta_empresa ?? ''));
  const [cliente, setCliente] = useState(String(avaliacao.cliente ?? ''));
  const [sessao, setSessao] = useState(String(avaliacao.sessao ?? ''));
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setNota(String(avaliacao.nota ?? ''));
    setNotaAtendimento(String(avaliacao.nota_atendimento ?? ''));
    setComentario(String(avaliacao.comentario ?? ''));
    setRecomendaria(Boolean(avaliacao.recomendaria));
    setRespostaEmpresa(String(avaliacao.resposta_empresa ?? ''));
    setCliente(String(avaliacao.cliente ?? ''));
    setSessao(String(avaliacao.sessao ?? ''));
  }, [avaliacao]);

  const handleSave = async () => {
    setSaving(true);
    const dados: Record<string, any> = { nota, nota_atendimento, comentario, recomendaria, resposta_empresa, cliente, sessao };
    Object.keys(dados).forEach((k) => dados[k] === '' && delete dados[k]);
    const res = await fetch(
      `${API_URL}/avaliacoes/api/${avaliacao.id}/`,
      {
        method: 'PATCH',
        headers: { ...authHeaders(), 'Content-Type': 'application/json' },
        body: JSON.stringify(dados),
      }
    );
    navigation.navigate('Avaliacoes');
    setSaving(false);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Nota geral (1 a 5)</Text>
      <TextInput
        value={nota}
        onChangeText={setNota}
        style={styles.input}
      />
      <Text style={styles.label}>Nota do atendimento (1 a 5)</Text>
      <TextInput
        value={nota_atendimento}
        onChangeText={setNotaAtendimento}
        style={styles.input}
      />
      <Text style={styles.label}>Comentário</Text>
      <TextInput
        value={comentario}
        onChangeText={setComentario}
        style={[styles.input, { height: 100 }]}
        multiline
      />
      <View style={styles.row}>
        <Text style={styles.label}>Recomendaria a amigos</Text>
        <Switch value={recomendaria} onValueChange={setRecomendaria} />
      </View>
      <Text style={styles.label}>Resposta da empresa</Text>
      <TextInput
        value={resposta_empresa}
        onChangeText={setRespostaEmpresa}
        style={[styles.input, { height: 100 }]}
        multiline
      />
      <Text style={styles.label}>ID do cliente</Text>
      <TextInput
        value={cliente}
        onChangeText={setCliente}
        style={styles.input}
      />
      <Text style={styles.label}>ID da sessão</Text>
      <TextInput
        value={sessao}
        onChangeText={setSessao}
        style={styles.input}
      />
      {saving ? (
        <ActivityIndicator size="large" color="#D9A94E" />
      ) : (
        <Button title="Salvar" onPress={handleSave} color="#0E1426" />
      )}
      <Button title="Voltar" onPress={() => navigation.navigate('Avaliacoes')} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff'
  },
  label: {
    fontWeight: '600',
    marginTop: 12,
    marginBottom: 4
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
  },
});

export default EditAvaliacaoScreen;
