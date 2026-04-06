import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function MyBidsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Minhas Propostas</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  text: { fontSize: 18 },
});
