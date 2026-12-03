import { DrawerScreenProps } from '@react-navigation/drawer';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Button, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { API_URL, authHeaders } from '../api';
import { DrawerParamList } from '../navigation/DrawerNavigator';

type Props = DrawerScreenProps<DrawerParamList, 'EditHorario'>;

const EditHorarioScreen = ({ route, navigation }: Props) => {
  const { horario } = route.params;
  const [data, setData] = useState(String(horario.data ?? ''));
  const [hora_inicio, setHoraInicio] = useState(String(horario.hora_inicio ?? ''));
  const [hora_fim, setHoraFim] = useState(String(horario.hora_fim ?? ''));
  const [vagas_disponiveis, setVagasDisponiveis] = useState(String(horario.vagas_disponiveis ?? ''));
  const [status, setStatus] = useState(String(horario.status ?? ''));
  const [jogo, setJogo] = useState(String(horario.jogo ?? ''));
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setData(String(horario.data ?? ''));
    setHoraInicio(String(horario.hora_inicio ?? ''));
    setHoraFim(String(horario.hora_fim ?? ''));
    setVagasDisponiveis(String(horario.vagas_disponiveis ?? ''));
    setStatus(String(horario.status ?? ''));
    setJogo(String(horario.jogo ?? ''));
  }, [horario]);

  const handleSave = async () => {
    setSaving(true);
    const dados: Record<string, any> = { data, hora_inicio, hora_fim, vagas_disponiveis, status, jogo };
    Object.keys(dados).forEach((k) => dados[k] === '' && delete dados[k]);
    const res = await fetch(
      `${API_URL}/horarios/api/${horario.id}/`,
      {
        method: 'PATCH',
        headers: { ...authHeaders(), 'Content-Type': 'application/json' },
        body: JSON.stringify(dados),
      }
    );
    navigation.navigate('Horarios');
    setSaving(false);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Data (AAAA-MM-DD)</Text>
      <TextInput
        value={data}
        onChangeText={setData}
        style={styles.input}
      />
      <Text style={styles.label}>Início (HH:MM)</Text>
      <TextInput
        value={hora_inicio}
        onChangeText={setHoraInicio}
        style={styles.input}
      />
      <Text style={styles.label}>Fim (HH:MM)</Text>
      <TextInput
        value={hora_fim}
        onChangeText={setHoraFim}
        style={styles.input}
      />
      <Text style={styles.label}>Vagas</Text>
      <TextInput
        value={vagas_disponiveis}
        onChangeText={setVagasDisponiveis}
        style={styles.input}
      />
      <Text style={styles.label}>Situação (disponivel, lotado, bloqueado, encerrado)</Text>
      <TextInput
        value={status}
        onChangeText={setStatus}
        style={styles.input}
      />
      <Text style={styles.label}>ID do jogo</Text>
      <TextInput
        value={jogo}
        onChangeText={setJogo}
        style={styles.input}
      />
      {saving ? (
        <ActivityIndicator size="large" color="#D9A94E" />
      ) : (
        <Button title="Salvar" onPress={handleSave} color="#0E1426" />
      )}
      <Button title="Voltar" onPress={() => navigation.navigate('Horarios')} />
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

export default EditHorarioScreen;
