import { DrawerScreenProps } from '@react-navigation/drawer';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Button, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { API_URL, authHeaders } from '../api';
import { DrawerParamList } from '../navigation/DrawerNavigator';

type Props = DrawerScreenProps<DrawerParamList, 'EditJogo'>;

const EditJogoScreen = ({ route, navigation }: Props) => {
  const { jogo } = route.params;
  const [nome, setNome] = useState(String(jogo.nome ?? ''));
  const [historia, setHistoria] = useState(String(jogo.historia ?? ''));
  const [nivel_dificuldade, setNivelDificuldade] = useState(String(jogo.nivel_dificuldade ?? ''));
  const [tempo_limite_minutos, setTempoLimiteMinutos] = useState(String(jogo.tempo_limite_minutos ?? ''));
  const [pontuacao_maxima, setPontuacaoMaxima] = useState(String(jogo.pontuacao_maxima ?? ''));
  const [instrucoes, setInstrucoes] = useState(String(jogo.instrucoes ?? ''));
  const [valor_adicional, setValorAdicional] = useState(String(jogo.valor_adicional ?? ''));
  const [ativo, setAtivo] = useState(Boolean(jogo.ativo));
  const [sala, setSala] = useState(String(jogo.sala ?? ''));
  const [tema, setTema] = useState(String(jogo.tema ?? ''));
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setNome(String(jogo.nome ?? ''));
    setHistoria(String(jogo.historia ?? ''));
    setNivelDificuldade(String(jogo.nivel_dificuldade ?? ''));
    setTempoLimiteMinutos(String(jogo.tempo_limite_minutos ?? ''));
    setPontuacaoMaxima(String(jogo.pontuacao_maxima ?? ''));
    setInstrucoes(String(jogo.instrucoes ?? ''));
    setValorAdicional(String(jogo.valor_adicional ?? ''));
    setAtivo(Boolean(jogo.ativo));
    setSala(String(jogo.sala ?? ''));
    setTema(String(jogo.tema ?? ''));
  }, [jogo]);

  const handleSave = async () => {
    setSaving(true);
    const dados: Record<string, any> = { nome, historia, nivel_dificuldade, tempo_limite_minutos, pontuacao_maxima, instrucoes, valor_adicional, ativo, sala, tema };
    Object.keys(dados).forEach((k) => dados[k] === '' && delete dados[k]);
    const res = await fetch(
      `${API_URL}/jogos/api/${jogo.id}/`,
      {
        method: 'PATCH',
        headers: { ...authHeaders(), 'Content-Type': 'application/json' },
        body: JSON.stringify(dados),
      }
    );
    navigation.navigate('Jogos');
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
      <Text style={styles.label}>História</Text>
      <TextInput
        value={historia}
        onChangeText={setHistoria}
        style={[styles.input, { height: 100 }]}
        multiline
      />
      <Text style={styles.label}>Dificuldade (1 a 5)</Text>
      <TextInput
        value={nivel_dificuldade}
        onChangeText={setNivelDificuldade}
        style={styles.input}
      />
      <Text style={styles.label}>Tempo limite (min)</Text>
      <TextInput
        value={tempo_limite_minutos}
        onChangeText={setTempoLimiteMinutos}
        style={styles.input}
      />
      <Text style={styles.label}>Pontuação máxima</Text>
      <TextInput
        value={pontuacao_maxima}
        onChangeText={setPontuacaoMaxima}
        style={styles.input}
      />
      <Text style={styles.label}>Instruções</Text>
      <TextInput
        value={instrucoes}
        onChangeText={setInstrucoes}
        style={[styles.input, { height: 100 }]}
        multiline
      />
      <Text style={styles.label}>Adicional por pessoa (R$)</Text>
      <TextInput
        value={valor_adicional}
        onChangeText={setValorAdicional}
        style={styles.input}
      />
      <View style={styles.row}>
        <Text style={styles.label}>Ativo</Text>
        <Switch value={ativo} onValueChange={setAtivo} />
      </View>
      <Text style={styles.label}>ID da sala</Text>
      <TextInput
        value={sala}
        onChangeText={setSala}
        style={styles.input}
      />
      <Text style={styles.label}>ID do tema</Text>
      <TextInput
        value={tema}
        onChangeText={setTema}
        style={styles.input}
      />
      {saving ? (
        <ActivityIndicator size="large" color="#D9A94E" />
      ) : (
        <Button title="Salvar" onPress={handleSave} color="#0E1426" />
      )}
      <Button title="Voltar" onPress={() => navigation.navigate('Jogos')} />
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

export default EditJogoScreen;
