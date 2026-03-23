import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { fetchMetalPrice } from '../services/api';
import Loader from './Loader';

const MetalTile = ({ metal, navigation }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadPrice();
  }, []);

  const loadPrice = async () => {
    try {
      setLoading(true);
      const res = await fetchMetalPrice(metal.symbol);
      setData(res);
      setError('');
    } catch (err) {
      setError('Error loading');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  if (error)
    return (
      <TouchableOpacity style={styles.tile} onPress={loadPrice}>
        <Text>{metal.name}</Text>
        <Text style={{ color: 'red' }}>{error} (Tap to retry)</Text>
      </TouchableOpacity>
    );

  return (
    <TouchableOpacity
      style={styles.tile}
      onPress={() => navigation.navigate('Detail', { metal, data })}
    >
      <Text style={styles.title}>{metal.name}</Text>
      <Text style={styles.price}>₹ {data.price}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  tile: {
    backgroundColor: '#f2f2f2',
    padding: 20,
    margin: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  title: { fontSize: 18, fontWeight: 'bold' },
  price: { fontSize: 16, marginTop: 5 },
});

export default MetalTile;