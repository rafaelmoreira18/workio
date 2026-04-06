import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function BookingDetailScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Detalhes do Agendamento</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  text: { fontSize: 18 },
});
