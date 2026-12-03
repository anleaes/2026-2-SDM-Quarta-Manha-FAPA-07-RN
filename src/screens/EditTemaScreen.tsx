import { DrawerScreenProps } from '@react-navigation/drawer';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { API_URL, authHeaders } from '../api';
import { DrawerParamList } from '../navigation/DrawerNavigator';

type Props = DrawerScreenProps<DrawerParamList, 'EditTema'>;

const EditTemaScreen = ({ route, navigation }: Props) => {
  const { tema } = route.params;
  const [nome, setNome] = useState(String(tema.nome));
  const [descricao, setDescricao] = useState(String(tema.descricao));
  const [faixa_etaria_minima, setFaixaEtariaMinima] = useState(String(tema.faixa_etaria_minima));
  const [classificacao, setClassificacao] = useState(String(tema.classificacao));
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setNome(String(tema.nome));
    setDescricao(String(tema.descricao));
    setFaixaEtariaMinima(String(tema.faixa_etaria_minima));
    setClassificacao(String(tema.classificacao));
  }, [tema]);

  const handleSave = async () => {
    setSaving(true);
    const res = await fetch(
      `${API_URL}/temas/api/${tema.id}/`,
      {
        method: 'PUT',
        headers: { ...authHeaders(), 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, descricao, faixa_etaria_minima, classificacao }),
      }
    );
    navigation.navigate('Temas');
    setSaving(false);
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
        style={styles.input}
      />
      <Text style={styles.label}>Classificação (livre, 10, 12, 14, 16 ou 18)</Text>
      <TextInput
        value={classificacao}
        onChangeText={setClassificacao}
        style={styles.input}
      />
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
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
  },
});

export default EditTemaScreen;
