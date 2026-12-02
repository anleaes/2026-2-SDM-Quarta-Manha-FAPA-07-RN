import { Ionicons } from '@expo/vector-icons';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { request } from '../api';
import { DrawerParamList } from '../navigation/DrawerNavigator';

type Props = DrawerScreenProps<DrawerParamList, 'Home'>;

type Resumo = { salas: number; temas: number; clientes: number };

const HomeScreen = ({ navigation }: Props) => {
  const [resumo, setResumo] = useState<Resumo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useFocusEffect(
    useCallback(() => {
      const carregar = async () => {
        setLoading(true);
        setError('');
        const [salas, temas, clientes] = await Promise.all([
          request('/salas/api/'),
          request('/temas/api/'),
          request('/clientes/api/'),
        ]);
        const falha = [salas, temas, clientes].find(r => !r.ok);
        if (falha) {
          setError(falha.error);
          setResumo(null);
        } else {
          setResumo({ salas: salas.data.length, temas: temas.data.length, clientes: clientes.data.length });
        }
        setLoading(false);
      };
      carregar();
    }, [])
  );

  const cards: { titulo: string; valor?: number; icone: keyof typeof Ionicons.glyphMap; destino: 'Salas' | 'Temas' | 'Clientes' }[] = [
    { titulo: 'Salas', valor: resumo?.salas, icone: 'key-outline', destino: 'Salas' },
    { titulo: 'Temas', valor: resumo?.temas, icone: 'color-palette-outline', destino: 'Temas' },
    { titulo: 'Clientes', valor: resumo?.clientes, icone: 'people-outline', destino: 'Clientes' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ENIGMA</Text>
      <Text style={styles.subtitle}>Gestão de Escape Room</Text>
      {loading ? <ActivityIndicator size="large" color="#D9A94E" /> : null}
      {error ? <Text style={styles.error}>{error}</Text> : null}
      {cards.map(card => (
        <TouchableOpacity key={card.titulo} style={styles.card} onPress={() => navigation.navigate(card.destino)}>
          <Ionicons name={card.icone} size={28} color="#0E1426" />
          <Text style={styles.cardTitle}>{card.titulo}</Text>
          <Text style={styles.cardValue}>{card.valor ?? '-'}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#0E1426',
    alignSelf: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    alignSelf: 'center',
    marginBottom: 24,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f4ff',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
  },
  cardTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    color: '#222',
    marginLeft: 12,
  },
  cardValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0E1426',
  },
  error: {
    color: '#E54848',
    marginBottom: 12,
  },
});

export default HomeScreen;
