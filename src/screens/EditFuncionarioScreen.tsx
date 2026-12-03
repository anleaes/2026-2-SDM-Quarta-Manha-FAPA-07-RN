import { DrawerScreenProps } from '@react-navigation/drawer';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Button, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { API_URL, authHeaders } from '../api';
import { DrawerParamList } from '../navigation/DrawerNavigator';

type Props = DrawerScreenProps<DrawerParamList, 'EditFuncionario'>;

const EditFuncionarioScreen = ({ route, navigation }: Props) => {
  const { funcionario } = route.params;
  const [nome, setNome] = useState(String(funcionario.nome ?? ''));
  const [email, setEmail] = useState(String(funcionario.email ?? ''));
  const [telefone, setTelefone] = useState(String(funcionario.telefone ?? ''));
  const [data_nascimento, setDataNascimento] = useState(String(funcionario.data_nascimento ?? ''));
  const [ativo, setAtivo] = useState(Boolean(funcionario.ativo));
  const [cargo, setCargo] = useState(String(funcionario.cargo ?? ''));
  const [data_admissao, setDataAdmissao] = useState(String(funcionario.data_admissao ?? ''));
  const [salario, setSalario] = useState(String(funcionario.salario ?? ''));
  const [matricula, setMatricula] = useState(String(funcionario.matricula ?? ''));
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setNome(String(funcionario.nome ?? ''));
    setEmail(String(funcionario.email ?? ''));
    setTelefone(String(funcionario.telefone ?? ''));
    setDataNascimento(String(funcionario.data_nascimento ?? ''));
    setAtivo(Boolean(funcionario.ativo));
    setCargo(String(funcionario.cargo ?? ''));
    setDataAdmissao(String(funcionario.data_admissao ?? ''));
    setSalario(String(funcionario.salario ?? ''));
    setMatricula(String(funcionario.matricula ?? ''));
  }, [funcionario]);

  const handleSave = async () => {
    setSaving(true);
    const dados: Record<string, any> = { nome, email, telefone, data_nascimento, ativo, cargo, data_admissao, salario, matricula };
    Object.keys(dados).forEach((k) => dados[k] === '' && delete dados[k]);
    const res = await fetch(
      `${API_URL}/funcionarios/api/${funcionario.id}/`,
      {
        method: 'PATCH',
        headers: { ...authHeaders(), 'Content-Type': 'application/json' },
        body: JSON.stringify(dados),
      }
    );
    navigation.navigate('Funcionarios');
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
      {saving ? (
        <ActivityIndicator size="large" color="#D9A94E" />
      ) : (
        <Button title="Salvar" onPress={handleSave} color="#0E1426" />
      )}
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

export default EditFuncionarioScreen;
