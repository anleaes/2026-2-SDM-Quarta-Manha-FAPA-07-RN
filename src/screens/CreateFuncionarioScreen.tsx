import { DrawerScreenProps } from '@react-navigation/drawer';
import { useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, Button, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { API_URL, authHeaders } from '../api';
import { DrawerParamList } from '../navigation/DrawerNavigator';

type Props = DrawerScreenProps<DrawerParamList, 'CreateFuncionario'>;

const CreateFuncionarioScreen = ({ navigation }: Props) => {

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [data_nascimento, setDataNascimento] = useState('');
  const [ativo, setAtivo] = useState(true);
  const [cargo, setCargo] = useState('');
  const [data_admissao, setDataAdmissao] = useState('');
  const [salario, setSalario] = useState('');
  const [matricula, setMatricula] = useState('');
  const [saving, setSaving] = useState(false);

  useFocusEffect(
    useCallback(() => {
      setNome('');
      setEmail('');
      setTelefone('');
      setDataNascimento('');
      setAtivo(true);
      setCargo('');
      setDataAdmissao('');
      setSalario('');
      setMatricula('');
    }, [])
  );

  const handleSave = async () => {
    setSaving(true);
    const dados: Record<string, any> = { nome, email, telefone, data_nascimento, ativo, cargo, data_admissao, salario, matricula };
    Object.keys(dados).forEach((k) => dados[k] === '' && delete dados[k]);
    const res = await fetch(`${API_URL}/funcionarios/api/`, {
      method: 'POST',
      headers: { ...authHeaders(), 'Content-Type': 'application/json' },
      body: JSON.stringify(dados),
    });
    navigation.navigate('Funcionarios');
    setSaving(false);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Novo funcionário</Text>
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
      <Text style={styles.label}>Cargo (game_master, recepcionista, tecnico, gerente)</Text>
      <TextInput
        value={cargo}
        onChangeText={setCargo}
        style={styles.input}
      />
      <Text style={styles.label}>Data de admissão (AAAA-MM-DD)</Text>
      <TextInput
        value={data_admissao}
        onChangeText={setDataAdmissao}
        style={styles.input}
      />
      <Text style={styles.label}>Salário</Text>
      <TextInput
        value={salario}
        onChangeText={setSalario}
        style={styles.input}
      />
      <Text style={styles.label}>Matrícula</Text>
      <TextInput
        value={matricula}
        onChangeText={setMatricula}
        style={styles.input}
      />
      {saving
        ? <ActivityIndicator size="large" color="#D9A94E" />
        : <Button title="Salvar" onPress={handleSave} color="#0E1426" />
      }
      <Button title="Voltar" onPress={() => navigation.navigate('Funcionarios')} />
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

export default CreateFuncionarioScreen;
