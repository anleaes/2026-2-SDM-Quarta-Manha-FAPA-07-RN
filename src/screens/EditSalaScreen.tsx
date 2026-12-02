import { DrawerScreenProps } from '@react-navigation/drawer';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { request } from '../api';
import { ehNumero } from '../utils/confirm';
import { DrawerParamList } from '../navigation/DrawerNavigator';

type Props = DrawerScreenProps<DrawerParamList, 'EditSala'>;

const EditSalaScreen = ({ route, navigation }: Props) => {
  const { sala } = route.params;
  const [nome, setNome] = useState(String(sala.nome));
  const [descricao, setDescricao] = useState(String(sala.descricao));
  const [capacidade_minima, setCapacidadeMinima] = useState(String(sala.capacidade_minima));
  const [capacidade_maxima, setCapacidadeMaxima] = useState(String(sala.capacidade_maxima));
  const [duracao_minutos, setDuracaoMinutos] = useState(String(sala.duracao_minutos));
  const [valor_base, setValorBase] = useState(String(sala.valor_base));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setError('');
    setNome(String(sala.nome));
    setDescricao(String(sala.descricao));
    setCapacidadeMinima(String(sala.capacidade_minima));
    setCapacidadeMaxima(String(sala.capacidade_maxima));
    setDuracaoMinutos(String(sala.duracao_minutos));
    setValorBase(String(sala.valor_base));
  }, [sala]);

  const validar = () => {
    if (!nome.trim()) return 'Informe o nome da sala.';
    if (!ehNumero(capacidade_minima) || !ehNumero(capacidade_maxima)) return 'Informe a capacidade mínima e máxima em números.';
    if (Number(capacidade_minima) > Number(capacidade_maxima)) return 'A capacidade mínima não pode ser maior que a máxima.';
    if (!ehNumero(duracao_minutos)) return 'Informe a duração em minutos (número).';
    if (!ehNumero(valor_base)) return 'Informe o valor por pessoa (número).';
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
    const result = await request(`/salas/api/${sala.id}/`, 'PUT', { nome, descricao, capacidade_minima, capacidade_maxima, duracao_minutos, valor_base });
    setSaving(false);
    if (result.ok) {
      navigation.navigate('Salas');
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
        keyboardType="numeric"
        style={styles.input}
      />
      <Text style={styles.label}>Capacidade máxima</Text>
      <TextInput
        value={capacidade_maxima}
        onChangeText={setCapacidadeMaxima}
        keyboardType="numeric"
        style={styles.input}
      />
      <Text style={styles.label}>Duração (minutos)</Text>
      <TextInput
        value={duracao_minutos}
        onChangeText={setDuracaoMinutos}
        keyboardType="numeric"
        style={styles.input}
      />
      <Text style={styles.label}>Valor por pessoa</Text>
      <TextInput
        value={valor_base}
        onChangeText={setValorBase}
        keyboardType="decimal-pad"
        style={styles.input}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      {saving ? (
        <ActivityIndicator size="large" color="#D9A94E" />
      ) : (
        <Button title="Salvar" onPress={handleSave} color="#0E1426" />
      )}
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

export default EditSalaScreen;
