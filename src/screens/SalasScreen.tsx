import { Ionicons } from '@expo/vector-icons';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { request } from '../api';
import { confirmarExclusao } from '../utils/confirm';
import { DrawerParamList } from '../navigation/DrawerNavigator';

type Props = DrawerScreenProps<DrawerParamList, 'Salas'>;

export type Sala = {
  id: number;
  nome: string | number;
  descricao: string | number;
  capacidade_minima: string | number;
  capacidade_maxima: string | number;
  duracao_minutos: string | number;
  valor_base: string | number;
};

const SalasScreen = ({ navigation }: Props) => {

  const [salas, setSalas] = useState<Sala[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchSalas = async () => {
    setLoading(true);
    setError('');
    const result = await request('/salas/api/');
    if (result.ok) {
      setSalas(result.data);
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  useFocusEffect(
    useCallback(() => {
      fetchSalas();
    }, [])
  );

  const handleDelete = (item: Sala) => {
    confirmarExclusao(`Deseja excluir "${item.nome}"?`, async () => {
      const result = await request(`/salas/api/${item.id}/`, 'DELETE');
      if (result.ok) {
        setSalas(prev => prev.filter(c => c.id !== item.id));
      } else {
        setError(result.error);
      }
    });
  };

  const renderItem = ({ item }: { item: Sala }) => (
    <View style={styles.card}>
      <Text style={styles.name}>{item.nome}</Text>
      <Text style={styles.description}>{item.descricao}</Text>
      <TouchableOpacity
        style={styles.editButton}
        onPress={() => navigation.navigate('EditSala', { sala: item })}
      >
      <Text style={styles.editText}>Editar</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => handleDelete(item)}
      >
      <Text style={styles.editText}>Excluir</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Salas</Text>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      {loading ? (
        <ActivityIndicator size="large" color="#D9A94E" />
      ) : (
        <FlatList
          data={salas}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
          ListEmptyComponent={error ? null : <Text style={styles.empty}>Nenhum registro cadastrado.</Text>}
        />
      )}
      <TouchableOpacity
      style={styles.fab}
      onPress={() => navigation.navigate('CreateSala')}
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
  error: {
    color: '#E54848',
    marginTop: 10,
  },
  empty: {
    textAlign: 'center',
    color: '#666',
    marginTop: 24,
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

export default SalasScreen;
