import { Ionicons } from '@expo/vector-icons';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { API_URL, authHeaders } from '../api';
import { DrawerParamList } from '../navigation/DrawerNavigator';

type Props = DrawerScreenProps<DrawerParamList, 'Jogos'>;

export type Jogo = {
  id: number;
  nome: string | number;
  historia: string | number;
  nivel_dificuldade: string | number;
  tempo_limite_minutos: string | number;
  pontuacao_maxima: string | number;
  instrucoes: string | number;
  valor_adicional: string | number;
  ativo: boolean;
  sala: string | number;
  tema: string | number;
};

const JogosScreen = ({ navigation }: Props) => {

  const [jogos, setJogos] = useState<Jogo[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchJogos = async () => {
    setLoading(true);
    const response = await fetch(`${API_URL}/jogos/api/`, { headers: authHeaders() });
    const data = await response.json();
    setJogos(data);
    setLoading(false);
  };

  useFocusEffect(
    useCallback(() => {
      fetchJogos();
    }, [])
  );

  const handleDelete = async (id: number) => {
    const res = await fetch(`${API_URL}/jogos/api/${id}/`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    setJogos(prev => prev.filter(c => c.id !== id));
  };

  const renderItem = ({ item }: { item: Jogo }) => (
    <View style={styles.card}>
      <Text style={styles.name}>{String(item.nome)}</Text>
      <Text style={styles.description}>{String(item.historia)}</Text>
      <TouchableOpacity
        style={styles.editButton}
        onPress={() => navigation.navigate('EditJogo', { jogo: item })}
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
      <Text style={styles.title}>Jogos</Text>
      {loading ? (
        <ActivityIndicator size="large" color="#D9A94E" />
      ) : (
        <FlatList
          data={jogos}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
      <TouchableOpacity
      style={styles.fab}
      onPress={() => navigation.navigate('CreateJogo')}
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

export default JogosScreen;
