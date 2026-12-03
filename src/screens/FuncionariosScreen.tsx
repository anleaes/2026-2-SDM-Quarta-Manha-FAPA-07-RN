import { Ionicons } from '@expo/vector-icons';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { API_URL, authHeaders } from '../api';
import { DrawerParamList } from '../navigation/DrawerNavigator';

type Props = DrawerScreenProps<DrawerParamList, 'Funcionarios'>;

export type Funcionario = {
  id: number;
  nome: string | number;
  email: string | number;
  telefone: string | number;
  data_nascimento: string | number;
  ativo: boolean;
  cargo: string | number;
  data_admissao: string | number;
  salario: string | number;
  matricula: string | number;
};

const FuncionariosScreen = ({ navigation }: Props) => {

  const [funcionarios, setFuncionarios] = useState<Funcionario[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchFuncionarios = async () => {
    setLoading(true);
    const response = await fetch(`${API_URL}/funcionarios/api/`, { headers: authHeaders() });
    const data = await response.json();
    setFuncionarios(data);
    setLoading(false);
  };

  useFocusEffect(
    useCallback(() => {
      fetchFuncionarios();
    }, [])
  );

  const handleDelete = async (id: number) => {
    const res = await fetch(`${API_URL}/funcionarios/api/${id}/`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    setFuncionarios(prev => prev.filter(c => c.id !== id));
  };

  const renderItem = ({ item }: { item: Funcionario }) => (
    <View style={styles.card}>
      <Text style={styles.name}>{String(item.nome)}</Text>
      <Text style={styles.description}>{String(item.cargo)}</Text>
      <TouchableOpacity
        style={styles.editButton}
        onPress={() => navigation.navigate('EditFuncionario', { funcionario: item })}
      >
      <Text style={styles.editText}>Editar</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => handleDelete(item.id)}
      >
      <Text style={styles.editText}>Excluir</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Funcionários</Text>
      {loading ? (
        <ActivityIndicator size="large" color="#D9A94E" />
      ) : (
        <FlatList
          data={funcionarios}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
      <TouchableOpacity
      style={styles.fab}
      onPress={() => navigation.navigate('CreateFuncionario')}
    >
      <Ionicons name="add" size={28} color="#fff"  />
    </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
    alignSelf: 'center',
  },
  card: {
    backgroundColor: '#f0f4ff',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: '#222',
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  editButton: {
    backgroundColor: '#0E1426',
    padding: 8,
    borderRadius: 6,
    marginRight: 8,
  },
  editText: {
    color: '#fff',
    fontWeight: '500'
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    backgroundColor: '#0E1426',
    borderRadius: 28,
    padding: 14,
    elevation: 4,
  },
  deleteButton: {
    backgroundColor: '#E54848',
    padding: 8,
    borderRadius: 6,
    marginRight: 8,
  },
});

export default FuncionariosScreen;
