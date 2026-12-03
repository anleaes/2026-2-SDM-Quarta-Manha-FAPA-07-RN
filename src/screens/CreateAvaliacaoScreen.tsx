import { DrawerScreenProps } from '@react-navigation/drawer';
import { useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, Button, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { API_URL, authHeaders } from '../api';
import { DrawerParamList } from '../navigation/DrawerNavigator';

type Props = DrawerScreenProps<DrawerParamList, 'CreateAvaliacao'>;

const CreateAvaliacaoScreen = ({ navigation }: Props) => {

  const [nota, setNota] = useState('');
  const [nota_atendimento, setNotaAtendimento] = useState('');
  const [comentario, setComentario] = useState('');
  const [recomendaria, setRecomendaria] = useState(true);
  const [resposta_empresa, setRespostaEmpresa] = useState('');
  const [cliente, setCliente] = useState('');
  const [sessao, setSessao] = useState('');
  const [saving, setSaving] = useState(false);

  useFocusEffect(
    useCallback(() => {
      setNota('');
      setNotaAtendimento('');
      setComentario('');
      setRecomendaria(true);
      setRespostaEmpresa('');
      setCliente('');
      setSessao('');
    }, [])
  );

  const handleSave = async () => {
    setSaving(true);
    const dados: Record<string, any> = { nota, nota_atendimento, comentario, recomendaria, resposta_empresa, cliente, sessao };
    Object.keys(dados).forEach((k) => dados[k] === '' && delete dados[k]);
    const res = await fetch(`${API_URL}/avaliacoes/api/`, {
      method: 'POST',
      headers: { ...authHeaders(), 'Content-Type': 'application/json' },
      body: JSON.stringify(dados),
    });
    navigation.navigate('Avaliacoes');
    setSaving(false);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Nova avaliação</Text>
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
      {saving
        ? <ActivityIndicator size="large" color="#D9A94E" />
        : <Button title="Salvar" onPress={handleSave} color="#0E1426" />
      }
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
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    alignSelf: 'center' },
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

export default CreateAvaliacaoScreen;
