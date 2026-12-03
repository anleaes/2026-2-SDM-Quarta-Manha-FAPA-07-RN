import { DrawerScreenProps } from '@react-navigation/drawer';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Button, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { API_URL, authHeaders } from '../api';
import { DrawerParamList } from '../navigation/DrawerNavigator';

type Props = DrawerScreenProps<DrawerParamList, 'EditParticipante'>;

const EditParticipanteScreen = ({ route, navigation }: Props) => {
  const { participante } = route.params;
  const [nome, setNome] = useState(String(participante.nome ?? ''));
  const [email, setEmail] = useState(String(participante.email ?? ''));
  const [telefone, setTelefone] = useState(String(participante.telefone ?? ''));
  const [data_nascimento, setDataNascimento] = useState(String(participante.data_nascimento ?? ''));
  const [ativo, setAtivo] = useState(Boolean(participante.ativo));
  const [documento, setDocumento] = useState(String(participante.documento ?? ''));
  const [menor_de_idade, setMenorDeIdade] = useState(Boolean(participante.menor_de_idade));
  const [observacoes, setObservacoes] = useState(String(participante.observacoes ?? ''));
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setNome(String(participante.nome ?? ''));
    setEmail(String(participante.email ?? ''));
    setTelefone(String(participante.telefone ?? ''));
    setDataNascimento(String(participante.data_nascimento ?? ''));
    setAtivo(Boolean(participante.ativo));
    setDocumento(String(participante.documento ?? ''));
    setMenorDeIdade(Boolean(participante.menor_de_idade));
    setObservacoes(String(participante.observacoes ?? ''));
  }, [participante]);

  const handleSave = async () => {
    setSaving(true);
    const dados: Record<string, any> = { nome, email, telefone, data_nascimento, ativo, documento, menor_de_idade, observacoes };
    Object.keys(dados).forEach((k) => dados[k] === '' && delete dados[k]);
    const res = await fetch(
      `${API_URL}/participantes/api/${participante.id}/`,
      {
        method: 'PATCH',
        headers: { ...authHeaders(), 'Content-Type': 'application/json' },
        body: JSON.stringify(dados),
      }
    );
    navigation.navigate('Participantes');
    setSaving(false);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Nome</Text>
      <TextInput
        value={nome}
        onChangeText={setNome}
        style={styles.input}
      />
      <Text style={styles.label}>E-mail</Text>
      <TextInput
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />
      <Text style={styles.label}>Telefone</Text>
      <TextInput
        value={telefone}
        onChangeText={setTelefone}
        style={styles.input}
      />
      <Text style={styles.label}>Data de nascimento (AAAA-MM-DD)</Text>
      <TextInput
        value={data_nascimento}
        onChangeText={setDataNascimento}
        style={styles.input}
      />
      <View style={styles.row}>
        <Text style={styles.label}>Ativo</Text>
        <Switch value={ativo} onValueChange={setAtivo} />
      </View>
      <Text style={styles.label}>Documento (RG/CPF)</Text>
      <TextInput
        value={documento}
        onChangeText={setDocumento}
        style={styles.input}
      />
      <View style={styles.row}>
        <Text style={styles.label}>Menor de idade</Text>
        <Switch value={menor_de_idade} onValueChange={setMenorDeIdade} />
      </View>
      <Text style={styles.label}>Observações</Text>
      <TextInput
        value={observacoes}
        onChangeText={setObservacoes}
        style={[styles.input, { height: 100 }]}
        multiline
      />
      {saving ? (
        <ActivityIndicator size="large" color="#D9A94E" />
      ) : (
        <Button title="Salvar" onPress={handleSave} color="#0E1426" />
      )}
      <Button title="Voltar" onPress={() => navigation.navigate('Participantes')} />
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

export default EditParticipanteScreen;
