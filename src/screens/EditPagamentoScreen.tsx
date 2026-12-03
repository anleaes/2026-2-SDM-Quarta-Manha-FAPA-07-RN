import { DrawerScreenProps } from '@react-navigation/drawer';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Button, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { API_URL, authHeaders } from '../api';
import { DrawerParamList } from '../navigation/DrawerNavigator';

type Props = DrawerScreenProps<DrawerParamList, 'EditPagamento'>;

const EditPagamentoScreen = ({ route, navigation }: Props) => {
  const { pagamento } = route.params;
  const [valor, setValor] = useState(String(pagamento.valor ?? ''));
  const [metodo, setMetodo] = useState(String(pagamento.metodo ?? ''));
  const [status, setStatus] = useState(String(pagamento.status ?? ''));
  const [data_vencimento, setDataVencimento] = useState(String(pagamento.data_vencimento ?? ''));
  const [agendamento, setAgendamento] = useState(String(pagamento.agendamento ?? ''));
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setValor(String(pagamento.valor ?? ''));
    setMetodo(String(pagamento.metodo ?? ''));
    setStatus(String(pagamento.status ?? ''));
    setDataVencimento(String(pagamento.data_vencimento ?? ''));
    setAgendamento(String(pagamento.agendamento ?? ''));
  }, [pagamento]);

  const handleSave = async () => {
    setSaving(true);
    const dados: Record<string, any> = { valor, metodo, status, data_vencimento, agendamento };
    Object.keys(dados).forEach((k) => dados[k] === '' && delete dados[k]);
    const res = await fetch(
      `${API_URL}/pagamentos/api/${pagamento.id}/`,
      {
        method: 'PATCH',
        headers: { ...authHeaders(), 'Content-Type': 'application/json' },
        body: JSON.stringify(dados),
      }
    );
    navigation.navigate('Pagamentos');
    setSaving(false);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Valor (R$)</Text>
      <TextInput
        value={valor}
        onChangeText={setValor}
        style={styles.input}
      />
      <Text style={styles.label}>Forma (pix, cartao_credito, cartao_debito, dinheiro)</Text>
      <TextInput
        value={metodo}
        onChangeText={setMetodo}
        style={styles.input}
      />
      <Text style={styles.label}>Situação (pendente, pago, cancelado, estornado)</Text>
      <TextInput
        value={status}
        onChangeText={setStatus}
        style={styles.input}
      />
      <Text style={styles.label}>Vencimento (AAAA-MM-DD)</Text>
      <TextInput
        value={data_vencimento}
        onChangeText={setDataVencimento}
        style={styles.input}
      />
      <Text style={styles.label}>ID do agendamento</Text>
      <TextInput
        value={agendamento}
        onChangeText={setAgendamento}
        style={styles.input}
      />
      {saving ? (
        <ActivityIndicator size="large" color="#D9A94E" />
      ) : (
        <Button title="Salvar" onPress={handleSave} color="#0E1426" />
      )}
      <Button title="Voltar" onPress={() => navigation.navigate('Pagamentos')} />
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

export default EditPagamentoScreen;
