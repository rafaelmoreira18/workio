import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function BrowseJobsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Browse Jobs</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  text: { fontSize: 18 },
});
