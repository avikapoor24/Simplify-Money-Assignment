import React from 'react';
import { ActivityIndicator, View } from 'react-native';

const Loader = () => {
  return (
    <View style={{ padding: 20 }}>
      <ActivityIndicator size="large" />
    </View>
  );
};

export default Loader;