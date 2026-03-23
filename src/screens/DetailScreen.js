import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const DetailScreen = ({ route }) => {
  const { metal, data } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{metal.name} Details</Text>

      <Text>Price: ₹ {data.price}</Text>
      <Text>Open: ₹ {data.open}</Text>
      <Text>Previous Close: ₹ {data.prev_close}</Text>
      <Text>Timestamp: {new Date(data.timestamp).toLocaleString()}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
});

export default DetailScreen;