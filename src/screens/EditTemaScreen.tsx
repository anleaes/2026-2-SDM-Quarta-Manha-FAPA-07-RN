import { DrawerScreenProps } from '@react-navigation/drawer';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { request } from '../api';
import { ehNumero } from '../utils/confirm';
import { DrawerParamList } from '../navigation/DrawerNavigator';

type Props = DrawerScreenProps<DrawerParamList, 'EditTema'>;

const EditTemaScreen = ({ route, navigation }: Props) => {
  const { tema } = route.params;
  const [nome, setNome] = useState(String(tema.nome));
  const [descricao, setDescricao] = useState(String(tema.descricao));
  const [faixa_etaria_minima, setFaixaEtariaMinima] = useState(String(tema.faixa_etaria_minima));
  const [classificacao, setClassificacao] = useState(String(tema.classificacao));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setError('');
    setNome(String(tema.nome));
    setDescricao(String(tema.descricao));
    setFaixaEtariaMinima(String(tema.faixa_etaria_minima));
    setClassificacao(String(tema.classificacao));
  }, [tema]);

  const validar = () => {
    if (!nome.trim()) return 'Informe o nome do tema.';
    if (!ehNumero(faixa_etaria_minima)) return 'Informe a idade mínima em números.';
    if (!['livre', '10', '12', '14', '16', '18'].includes(classificacao.trim().toLowerCase())) return 'A classificação deve ser livre, 10, 12, 14, 16 ou 18.';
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
    const result = await request(`/temas/api/${tema.id}/`, 'PUT', { nome, descricao, faixa_etaria_minima, classificacao: classificacao.trim().toLowerCase() });
    setSaving(false);
    if (result.ok) {
      navigation.navigate('Temas');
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
      <Text style={styles.label}>Idade mínima</Text>
      <TextInput
        value={faixa_etaria_minima}
        onChangeText={setFaixaEtariaMinima}
        keyboardType="numeric"
        style={styles.input}
      />
      <Text style={styles.label}>Classificação (livre, 10, 12, 14, 16 ou 18)</Text>
      <TextInput
        value={classificacao}
        onChangeText={setClassificacao}
        style={styles.input}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      {saving ? (
        <ActivityIndicator size="large" color="#D9A94E" />
      ) : (
        <Button title="Salvar" onPress={handleSave} color="#0E1426" />
      )}
      <Button title="Voltar" onPress={() => navigation.navigate('Temas')} />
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

export default EditTemaScreen;
