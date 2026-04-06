import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRoute, type RouteProp } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors } from '@/theme';
import { mockJobPosts } from '@/lib/mockData';
import type { JobsStackParamList } from '@/types/navigation.types';

type Route = RouteProp<JobsStackParamList, 'SendProposal'>;
type Nav = NativeStackNavigationProp<JobsStackParamList, 'SendProposal'>;

// Track submitted proposals per session (one per job)
const submittedProposals = new Set<string>();

function validate(fields: {
  value: string;
  deadline: string;
  presentation: string;
}): string | null {
  const val = parseFloat(fields.value);
  if (isNaN(val) || val <= 0) return 'Informe um valor proposto maior que zero.';
  const days = parseInt(fields.deadline, 10);
  if (isNaN(days) || days <= 0) return 'Informe um prazo estimado em dias maior que zero.';
  if (fields.presentation.trim().length < 20)
    return 'A apresentação deve ter pelo menos 20 caracteres.';
  return null;
}

export default function SendProposalScreen() {
  const route = useRoute<Route>();
  const navigation = useNavigation<Nav>();
  const { jobPostId, jobTitle } = route.params;

  const job = mockJobPosts.find((j) => j.id === jobPostId);

  const [value, setValue] = useState('');
  const [deadline, setDeadline] = useState('');
  const [presentation, setPresentation] = useState('');
  const [submitted, setSubmitted] = useState(submittedProposals.has(jobPostId));
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit() {
    if (submittedProposals.has(jobPostId)) {
      Alert.alert('Proposta já enviada', 'Você já enviou uma proposta para esta vaga.');
      return;
    }

    const error = validate({ value, deadline, presentation });
    if (error) {
      Alert.alert('Dados inválidos', error);
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      submittedProposals.add(jobPostId);
      if (job) job.bids += 1;
      setSubmitted(true);
      setSubmitting(false);

      setTimeout(() => navigation.goBack(), 1500);
    }, 600);
  }

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      {/* Job summary card */}
      <View style={styles.jobCard}>
        <Text style={styles.jobCardLabel}>Vaga</Text>
        <Text style={styles.jobCardTitle}>{jobTitle}</Text>
        {job && (
          <View style={styles.jobMeta}>
            <View style={styles.metaItem}>
              <Ionicons name="pricetag-outline" size={13} color={colors.textSecondary} />
              <Text style={styles.metaText}>{job.category}</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="location-outline" size={13} color={colors.textSecondary} />
              <Text style={styles.metaText}>{job.location}</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="cash-outline" size={13} color={colors.textSecondary} />
              <Text style={styles.metaText}>Orçamento: R$ {job.budget}</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="person-outline" size={13} color={colors.textSecondary} />
              <Text style={styles.metaText}>Por {job.postedBy}</Text>
            </View>
          </View>
        )}
      </View>

      {/* Form */}
      <View style={styles.form}>
        {submitted ? (
          <View style={styles.successBox}>
            <Ionicons name="checkmark-circle" size={48} color="#22c55e" />
            <Text style={styles.successTitle}>Proposta enviada!</Text>
            <Text style={styles.successText}>Aguarde o retorno do cliente.</Text>
          </View>
        ) : (
          <>
            <View style={styles.field}>
              <Text style={styles.label}>
                Valor proposto (R$) <Text style={styles.required}>*</Text>
              </Text>
              <TextInput
                style={styles.input}
                placeholder="0"
                placeholderTextColor={colors.inputPlaceholder}
                value={value}
                onChangeText={setValue}
                keyboardType="numeric"
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>
                Prazo estimado (dias) <Text style={styles.required}>*</Text>
              </Text>
              <TextInput
                style={styles.input}
                placeholder="Ex: 3"
                placeholderTextColor={colors.inputPlaceholder}
                value={deadline}
                onChangeText={setDeadline}
                keyboardType="numeric"
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>
                Apresentação <Text style={styles.required}>*</Text>
              </Text>
              <TextInput
                style={[styles.input, styles.textarea]}
                placeholder="Apresente-se e explique por que você é o ideal para este trabalho..."
                placeholderTextColor={colors.inputPlaceholder}
                value={presentation}
                onChangeText={setPresentation}
                maxLength={1000}
                multiline
                numberOfLines={5}
                textAlignVertical="top"
              />
              <Text style={styles.charCount}>{presentation.length}/1000</Text>
            </View>

            <TouchableOpacity
              style={[styles.submitBtn, submitting && styles.submitBtnDisabled]}
              onPress={handleSubmit}
              disabled={submitting}
            >
              <Text style={styles.submitBtnText}>
                {submitting ? 'Enviando...' : 'Enviar Proposta'}
              </Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  jobCard: {
    backgroundColor: colors.primary,
    padding: 20,
    paddingTop: 24,
  },
  jobCardLabel: {
    fontSize: 12,
    color: colors.lightAccent,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  jobCardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.white,
    marginTop: 4,
    marginBottom: 12,
  },
  jobMeta: { gap: 6 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  metaText: { fontSize: 13, color: colors.lightAccent },
  form: { padding: 16 },
  field: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '600', color: colors.textPrimary, marginBottom: 6 },
  required: { color: colors.error },
  input: {
    backgroundColor: colors.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: colors.textPrimary,
  },
  textarea: { minHeight: 130, textAlignVertical: 'top' },
  charCount: { fontSize: 11, color: colors.gray400, textAlign: 'right', marginTop: 4 },
  submitBtn: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  submitBtnDisabled: { opacity: 0.6 },
  submitBtnText: { fontSize: 16, fontWeight: '700', color: colors.white },
  successBox: { alignItems: 'center', paddingVertical: 48 },
  successTitle: { fontSize: 20, fontWeight: '700', color: colors.textPrimary, marginTop: 16 },
  successText: { fontSize: 14, color: colors.textSecondary, marginTop: 6 },
});
