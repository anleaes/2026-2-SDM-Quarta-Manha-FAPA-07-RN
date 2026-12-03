import { DrawerScreenProps } from '@react-navigation/drawer';
import { useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, Button, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { API_URL, authHeaders } from '../api';
import { DrawerParamList } from '../navigation/DrawerNavigator';

type Props = DrawerScreenProps<DrawerParamList, 'CreateAgendamento'>;

const CreateAgendamentoScreen = ({ navigation }: Props) => {

  const [quantidade_pessoas, setQuantidadePessoas] = useState('');
  const [desconto, setDesconto] = useState('');
  const [status, setStatus] = useState('');
  const [observacoes, setObservacoes] = useState('');
  const [cliente, setCliente] = useState('');
  const [horario, setHorario] = useState('');
  const [grupo, setGrupo] = useState('');
  const [saving, setSaving] = useState(false);

  useFocusEffect(
    useCallback(() => {
      setQuantidadePessoas('');
      setDesconto('');
      setStatus('');
      setObservacoes('');
      setCliente('');
      setHorario('');
      setGrupo('');
    }, [])
  );

  const handleSave = async () => {
    setSaving(true);
    const dados: Record<string, any> = { quantidade_pessoas, desconto, status, observacoes, cliente, horario, grupo };
    Object.keys(dados).forEach((k) => dados[k] === '' && delete dados[k]);
    const res = await fetch(`${API_URL}/agendamentos/api/`, {
      method: 'POST',
      headers: { ...authHeaders(), 'Content-Type': 'application/json' },
      body: JSON.stringify(dados),
    });
    navigation.navigate('Agendamentos');
    setSaving(false);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Novo agendamento</Text>
      <Text style={styles.label}>Quantidade de pessoas</Text>
      <TextInput
        value={quantidade_pessoas}
        onChangeText={setQuantidadePessoas}
        style={styles.input}
      />
      <Text style={styles.label}>Desconto (%)</Text>
      <TextInput
        value={desconto}
        onChangeText={setDesconto}
        style={styles.input}
      />
      <Text style={styles.label}>Situação (pendente, confirmado, concluido, cancelado)</Text>
      <TextInput
        value={status}
        onChangeText={setStatus}
        style={styles.input}
      />
      <Text style={styles.label}>Observações</Text>
      <TextInput
        value={observacoes}
        onChangeText={setObservacoes}
        style={[styles.input, { height: 100 }]}
        multiline
      />
      <Text style={styles.label}>ID do cliente</Text>
      <TextInput
        value={cliente}
        onChangeText={setCliente}
        style={styles.input}
      />
      <Text style={styles.label}>ID do horário</Text>
      <TextInput
        value={horario}
        onChangeText={setHorario}
        style={styles.input}
      />
      <Text style={styles.label}>ID do grupo (opcional)</Text>
      <TextInput
        value={grupo}
        onChangeText={setGrupo}
        style={styles.input}
      />
      {saving
        ? <ActivityIndicator size="large" color="#D9A94E" />
        : <Button title="Salvar" onPress={handleSave} color="#0E1426" />
      }
      <Button title="Voltar" onPress={() => navigation.navigate('Agendamentos')} />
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

export default CreateAgendamentoScreen;
