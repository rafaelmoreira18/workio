import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function StripeReturnScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Stripe Return</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  text: { fontSize: 18 },
});
