import { DrawerScreenProps } from '@react-navigation/drawer';
import { useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { API_URL, authHeaders } from '../api';
import { DrawerParamList } from '../navigation/DrawerNavigator';

type Props = DrawerScreenProps<DrawerParamList, 'CreateSala'>;

const CreateSalaScreen = ({ navigation }: Props) => {

  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [capacidade_minima, setCapacidadeMinima] = useState('');
  const [capacidade_maxima, setCapacidadeMaxima] = useState('');
  const [duracao_minutos, setDuracaoMinutos] = useState('');
  const [valor_base, setValorBase] = useState('');
  const [saving, setSaving] = useState(false);

  useFocusEffect(
    useCallback(() => {
      setNome('');
      setDescricao('');
      setCapacidadeMinima('');
      setCapacidadeMaxima('');
      setDuracaoMinutos('');
      setValorBase('');
    }, [])
  );

  const handleSave = async () => {
    setSaving(true);
    const res = await fetch(`${API_URL}/salas/api/`, {
      method: 'POST',
      headers: { ...authHeaders(), 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome, descricao, capacidade_minima, capacidade_maxima, duracao_minutos, valor_base }),
    });
    navigation.navigate('Salas');
    setSaving(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nova sala</Text>
      <Text style={styles.label}>Nome</Text>
      <TextInput
        value={nome}
        onChangeText={setNome}
        style={styles.input}
      />
      <Text style={styles.label}>Descrição</Text>
      <TextInput
        value={descricao}
        onChangeText={setDescricao}
        style={[styles.input, { height: 100 }]}
        multiline
      />
      <Text style={styles.label}>Capacidade mínima</Text>
      <TextInput
        value={capacidade_minima}
        onChangeText={setCapacidadeMinima}
        style={styles.input}
      />
      <Text style={styles.label}>Capacidade máxima</Text>
      <TextInput
        value={capacidade_maxima}
        onChangeText={setCapacidadeMaxima}
        style={styles.input}
      />
      <Text style={styles.label}>Duração (minutos)</Text>
      <TextInput
        value={duracao_minutos}
        onChangeText={setDuracaoMinutos}
        style={styles.input}
      />
      <Text style={styles.label}>Valor por pessoa</Text>
      <TextInput
        value={valor_base}
        onChangeText={setValorBase}
        style={styles.input}
      />
      {saving
        ? <ActivityIndicator size="large" color="#D9A94E" />
        : <Button title="Salvar" onPress={handleSave} color="#0E1426" />
      }
      <Button title="Voltar" onPress={() => navigation.navigate('Salas')} />
    </View>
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
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
  },
});

export default CreateSalaScreen;
