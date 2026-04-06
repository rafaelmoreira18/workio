import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { AuthStackScreenProps } from '@/types/navigation.types';

type Props = AuthStackScreenProps<'EmailConfirm'>;

export default function EmailConfirmScreen(_: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Verifique seu E-mail</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  text: { fontSize: 18 },
});
