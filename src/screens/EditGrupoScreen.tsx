import { DrawerScreenProps } from '@react-navigation/drawer';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Button, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { API_URL, authHeaders } from '../api';
import { DrawerParamList } from '../navigation/DrawerNavigator';

type Props = DrawerScreenProps<DrawerParamList, 'EditGrupo'>;

const EditGrupoScreen = ({ route, navigation }: Props) => {
  const { grupo } = route.params;
  const [nome, setNome] = useState(String(grupo.nome ?? ''));
  const [tipo_grupo, setTipoGrupo] = useState(String(grupo.tipo_grupo ?? ''));
  const [tamanho_estimado, setTamanhoEstimado] = useState(String(grupo.tamanho_estimado ?? ''));
  const [observacoes, setObservacoes] = useState(String(grupo.observacoes ?? ''));
  const [cliente, setCliente] = useState(String(grupo.cliente ?? ''));
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setNome(String(grupo.nome ?? ''));
    setTipoGrupo(String(grupo.tipo_grupo ?? ''));
    setTamanhoEstimado(String(grupo.tamanho_estimado ?? ''));
    setObservacoes(String(grupo.observacoes ?? ''));
    setCliente(String(grupo.cliente ?? ''));
  }, [grupo]);

  const handleSave = async () => {
    setSaving(true);
    const dados: Record<string, any> = { nome, tipo_grupo, tamanho_estimado, observacoes, cliente };
    Object.keys(dados).forEach((k) => dados[k] === '' && delete dados[k]);
    const res = await fetch(
      `${API_URL}/grupos/api/${grupo.id}/`,
      {
        method: 'PATCH',
        headers: { ...authHeaders(), 'Content-Type': 'application/json' },
        body: JSON.stringify(dados),
      }
    );
    navigation.navigate('Grupos');
    setSaving(false);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Nome do grupo</Text>
      <TextInput
        value={nome}
        onChangeText={setNome}
        style={styles.input}
      />
      <Text style={styles.label}>Tipo (amigos, familia, empresa, escola, outro)</Text>
      <TextInput
        value={tipo_grupo}
        onChangeText={setTipoGrupo}
        style={styles.input}
      />
      <Text style={styles.label}>Tamanho estimado</Text>
      <TextInput
        value={tamanho_estimado}
        onChangeText={setTamanhoEstimado}
        style={styles.input}
      />
      <Text style={styles.label}>Observações</Text>
      <TextInput
        value={observacoes}
        onChangeText={setObservacoes}
        style={[styles.input, { height: 100 }]}
        multiline
      />
      <Text style={styles.label}>ID do cliente responsável</Text>
      <TextInput
        value={cliente}
        onChangeText={setCliente}
        style={styles.input}
      />
      {saving ? (
        <ActivityIndicator size="large" color="#D9A94E" />
      ) : (
        <Button title="Salvar" onPress={handleSave} color="#0E1426" />
      )}
      <Button title="Voltar" onPress={() => navigation.navigate('Grupos')} />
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

export default EditGrupoScreen;
