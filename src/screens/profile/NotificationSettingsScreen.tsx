import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Switch } from 'react-native';
import { colors } from '@/theme';

type NotifKey = 'newMessages' | 'newProposals' | 'jobUpdates' | 'payments' | 'workioNews';

const settings: { key: NotifKey; label: string; description: string }[] = [
  {
    key: 'newMessages',
    label: 'Novas mensagens',
    description: 'Notificações quando receber mensagens',
  },
  {
    key: 'newProposals',
    label: 'Novas propostas recebidas',
    description: 'Alertas de propostas nas suas vagas',
  },
  {
    key: 'jobUpdates',
    label: 'Atualizações de vaga',
    description: 'Status e alterações nas vagas',
  },
  {
    key: 'payments',
    label: 'Pagamentos e cobranças',
    description: 'Confirmações e avisos financeiros',
  },
  { key: 'workioNews', label: 'Novidades do Workio', description: 'Novos recursos e comunicados' },
];

export default function NotificationSettingsScreen() {
  const [enabled, setEnabled] = useState<Record<NotifKey, boolean>>({
    newMessages: true,
    newProposals: true,
    jobUpdates: true,
    payments: true,
    workioNews: false,
  });

  function toggle(key: NotifKey) {
    setEnabled((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.section}>
        {settings.map((item, index) => (
          <View
            key={item.key}
            style={[styles.row, index === settings.length - 1 && styles.rowLast]}
          >
            <View style={styles.rowInfo}>
              <Text style={styles.rowLabel}>{item.label}</Text>
              <Text style={styles.rowDescription}>{item.description}</Text>
            </View>
            <Switch
              value={enabled[item.key]}
              onValueChange={() => toggle(item.key)}
              trackColor={{ false: colors.gray200, true: colors.primary }}
              thumbColor={colors.white}
            />
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  section: {
    backgroundColor: colors.white,
    marginHorizontal: 16,
    marginTop: 20,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
    gap: 12,
  },
  rowLast: { borderBottomWidth: 0 },
  rowInfo: { flex: 1 },
  rowLabel: { fontSize: 15, fontWeight: '500', color: colors.textPrimary },
  rowDescription: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
