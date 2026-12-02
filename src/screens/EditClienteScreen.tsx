import { DrawerScreenProps } from '@react-navigation/drawer';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { request } from '../api';
import { DrawerParamList } from '../navigation/DrawerNavigator';

type Props = DrawerScreenProps<DrawerParamList, 'EditCliente'>;

const EditClienteScreen = ({ route, navigation }: Props) => {
  const { cliente } = route.params;
  const [nome, setNome] = useState(String(cliente.nome));
  const [email, setEmail] = useState(String(cliente.email));
  const [telefone, setTelefone] = useState(String(cliente.telefone));
  const [cpf, setCpf] = useState(String(cliente.cpf));
  const [cidade, setCidade] = useState(String(cliente.cidade));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setError('');
    setNome(String(cliente.nome));
    setEmail(String(cliente.email));
    setTelefone(String(cliente.telefone));
    setCpf(String(cliente.cpf));
    setCidade(String(cliente.cidade));
  }, [cliente]);

  const validar = () => {
    if (!nome.trim()) return 'Informe o nome do cliente.';
    if (!email.includes('@')) return 'Informe um e-mail válido.';
    if (!cpf.trim()) return 'Informe o CPF.';
    return '';
  };

  const handleSave = async () => {
    const erroValidacao = validar();
    if (erroValidacao) {
      setError(erroValidacao);
      return;
    }
    setSaving(true);
    setError('');
    const result = await request(`/clientes/api/${cliente.id}/`, 'PUT', { nome, email, telefone, cpf, cidade });
    setSaving(false);
    if (result.ok) {
      navigation.navigate('Clientes');
    } else {
      setError(result.error);
    }
  };

  return (
    <View style={styles.container}>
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
      <Text style={styles.label}>CPF</Text>
      <TextInput
        value={cpf}
        onChangeText={setCpf}
        style={styles.input}
      />
      <Text style={styles.label}>Cidade</Text>
      <TextInput
        value={cidade}
        onChangeText={setCidade}
        style={styles.input}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      {saving ? (
        <ActivityIndicator size="large" color="#D9A94E" />
      ) : (
        <Button title="Salvar" onPress={handleSave} color="#0E1426" />
      )}
      <Button title="Voltar" onPress={() => navigation.navigate('Clientes')} />
    </View>

  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff'
  },
  label: {
    fontWeight: 'bold',
    marginTop: 12,
    marginBottom: 4 },
  error: {
    color: '#E54848',
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
  },
});

export default EditClienteScreen;
