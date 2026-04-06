import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { AuthStackScreenProps } from '@/types/navigation.types';

type Props = AuthStackScreenProps<'ResetPassword'>;

export default function ResetPasswordScreen(_: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Redefinir Senha</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  text: { fontSize: 18 },
});
