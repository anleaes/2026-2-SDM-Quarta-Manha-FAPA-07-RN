import { DrawerScreenProps } from '@react-navigation/drawer';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Button, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { API_URL, authHeaders } from '../api';
import { DrawerParamList } from '../navigation/DrawerNavigator';

type Props = DrawerScreenProps<DrawerParamList, 'EditSessao'>;

const EditSessaoScreen = ({ route, navigation }: Props) => {
  const { sessao } = route.params;
  const [status, setStatus] = useState(String(sessao.status ?? ''));
  const [resultado, setResultado] = useState(String(sessao.resultado ?? ''));
  const [observacoes, setObservacoes] = useState(String(sessao.observacoes ?? ''));
  const [pontuacao_final, setPontuacaoFinal] = useState(String(sessao.pontuacao_final ?? ''));
  const [agendamento, setAgendamento] = useState(String(sessao.agendamento ?? ''));
  const [funcionario, setFuncionario] = useState(String(sessao.funcionario ?? ''));
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setStatus(String(sessao.status ?? ''));
    setResultado(String(sessao.resultado ?? ''));
    setObservacoes(String(sessao.observacoes ?? ''));
    setPontuacaoFinal(String(sessao.pontuacao_final ?? ''));
    setAgendamento(String(sessao.agendamento ?? ''));
    setFuncionario(String(sessao.funcionario ?? ''));
  }, [sessao]);

  const handleSave = async () => {
    setSaving(true);
    const dados: Record<string, any> = { status, resultado, observacoes, pontuacao_final, agendamento, funcionario };
    Object.keys(dados).forEach((k) => dados[k] === '' && delete dados[k]);
    const res = await fetch(
      `${API_URL}/sessoes/api/${sessao.id}/`,
      {
        method: 'PATCH',
        headers: { ...authHeaders(), 'Content-Type': 'application/json' },
        body: JSON.stringify(dados),
      }
    );
    navigation.navigate('Sessoes');
    setSaving(false);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Situação (agendada, em_andamento, concluida, cancelada)</Text>
      <TextInput
        value={status}
        onChangeText={setStatus}
        style={styles.input}
      />
      <Text style={styles.label}>Resultado (pendente, escapou, nao_escapou)</Text>
      <TextInput
        value={resultado}
        onChangeText={setResultado}
        style={styles.input}
      />
      <Text style={styles.label}>Observações</Text>
      <TextInput
        value={observacoes}
        onChangeText={setObservacoes}
        style={[styles.input, { height: 100 }]}
        multiline
      />
      <Text style={styles.label}>Pontuação final</Text>
      <TextInput
        value={pontuacao_final}
        onChangeText={setPontuacaoFinal}
        style={styles.input}
      />
      <Text style={styles.label}>ID do agendamento</Text>
      <TextInput
        value={agendamento}
        onChangeText={setAgendamento}
        style={styles.input}
      />
      <Text style={styles.label}>ID do game master</Text>
      <TextInput
        value={funcionario}
        onChangeText={setFuncionario}
        style={styles.input}
      />
      {saving ? (
        <ActivityIndicator size="large" color="#D9A94E" />
      ) : (
        <Button title="Salvar" onPress={handleSave} color="#0E1426" />
      )}
      <Button title="Voltar" onPress={() => navigation.navigate('Sessoes')} />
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

export default EditSessaoScreen;
