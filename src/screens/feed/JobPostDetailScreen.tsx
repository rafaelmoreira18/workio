import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function JobPostDetailScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Detalhes da Vaga</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  text: { fontSize: 18 },
});
