import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors } from '@/theme';
import { mockJobPosts, mockProfile, type ServiceCategory } from '@/lib/mockData';
import type { JobsStackParamList } from '@/types/navigation.types';

type Nav = NativeStackNavigationProp<JobsStackParamList, 'CreateJob'>;

const categories: ServiceCategory[] = [
  'Limpeza',
  'Pintura',
  'Elétrica',
  'Hidráulica',
  'Jardinagem',
  'Reformas',
  'Mudança',
  'TI & Tecnologia',
];

const jobTypes = ['Fixo', 'Por hora'] as const;
type JobType = (typeof jobTypes)[number];

function validate(fields: {
  title: string;
  category: ServiceCategory | null;
  description: string;
  location: string;
  budget: string;
  jobType: JobType | null;
}): string | null {
  if (fields.title.trim().length < 5) return 'Título deve ter pelo menos 5 caracteres.';
  if (fields.title.trim().length > 80) return 'Título deve ter no máximo 80 caracteres.';
  if (!fields.category) return 'Selecione uma categoria.';
  if (fields.description.trim().length < 30) return 'Descrição deve ter pelo menos 30 caracteres.';
  if (fields.description.trim().length > 1000)
    return 'Descrição deve ter no máximo 1000 caracteres.';
  if (!fields.location.trim()) return 'Informe a localização.';
  const budget = parseFloat(fields.budget);
  if (isNaN(budget) || budget <= 0) return 'Orçamento deve ser maior que zero.';
  if (!fields.jobType) return 'Selecione o tipo de vaga.';
  return null;
}

export default function CreateJobScreen() {
  const navigation = useNavigation<Nav>();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ServiceCategory | null>(null);
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [budget, setBudget] = useState('');
  const [jobType, setJobType] = useState<JobType | null>(null);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit() {
    const error = validate({ title, category, description, location, budget, jobType });
    if (error) {
      Alert.alert('Dados inválidos', error);
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      // Add to mock list — swap for Supabase insert later
      mockJobPosts.unshift({
        id: `j${Date.now()}`,
        title: title.trim(),
        category: category!,
        description: description.trim(),
        location: location.trim(),
        budget: parseFloat(budget),
        postedBy: mockProfile.display_name,
        postedAt: 'agora',
        bids: 0,
      });

      setSubmitting(false);
      Alert.alert('Vaga publicada!', 'Sua vaga foi publicada com sucesso.', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    }, 600);
  }

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.form}>
        {/* Título */}
        <View style={styles.field}>
          <Text style={styles.label}>
            Título <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: Limpeza pós-obra em apartamento"
            placeholderTextColor={colors.inputPlaceholder}
            value={title}
            onChangeText={setTitle}
            maxLength={80}
          />
          <Text style={styles.charCount}>{title.length}/80</Text>
        </View>

        {/* Categoria */}
        <View style={styles.field}>
          <Text style={styles.label}>
            Categoria <Text style={styles.required}>*</Text>
          </Text>
          <TouchableOpacity style={styles.picker} onPress={() => setShowCategoryModal(true)}>
            <Text style={[styles.pickerText, !category && styles.pickerPlaceholder]}>
              {category ?? 'Selecionar categoria'}
            </Text>
            <Ionicons name="chevron-down" size={18} color={colors.gray400} />
          </TouchableOpacity>
        </View>

        {/* Descrição */}
        <View style={styles.field}>
          <Text style={styles.label}>
            Descrição <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={[styles.input, styles.textarea]}
            placeholder="Descreva o trabalho que precisa ser feito..."
            placeholderTextColor={colors.inputPlaceholder}
            value={description}
            onChangeText={setDescription}
            maxLength={1000}
            multiline
            numberOfLines={5}
            textAlignVertical="top"
          />
          <Text style={styles.charCount}>{description.length}/1000</Text>
        </View>

        {/* Localização */}
        <View style={styles.field}>
          <Text style={styles.label}>
            Localização <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: Pinheiros, SP"
            placeholderTextColor={colors.inputPlaceholder}
            value={location}
            onChangeText={setLocation}
          />
        </View>

        {/* Orçamento */}
        <View style={styles.field}>
          <Text style={styles.label}>
            Orçamento (R$) <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={styles.input}
            placeholder="0"
            placeholderTextColor={colors.inputPlaceholder}
            value={budget}
            onChangeText={setBudget}
            keyboardType="numeric"
          />
        </View>

        {/* Tipo */}
        <View style={styles.field}>
          <Text style={styles.label}>
            Tipo <Text style={styles.required}>*</Text>
          </Text>
          <View style={styles.radioRow}>
            {jobTypes.map((t) => (
              <TouchableOpacity
                key={t}
                style={[styles.radioBtn, jobType === t && styles.radioBtnActive]}
                onPress={() => setJobType(t)}
              >
                <Text style={[styles.radioBtnText, jobType === t && styles.radioBtnTextActive]}>
                  {t}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity
          style={[styles.submitBtn, submitting && styles.submitBtnDisabled]}
          onPress={handleSubmit}
          disabled={submitting}
        >
          <Text style={styles.submitBtnText}>{submitting ? 'Publicando...' : 'Publicar Vaga'}</Text>
        </TouchableOpacity>
      </View>

      <Modal visible={showCategoryModal} transparent animationType="slide">
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowCategoryModal(false)}
        >
          <View style={styles.modalSheet}>
            <Text style={styles.modalTitle}>Selecionar Categoria</Text>
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[styles.modalOption, category === cat && styles.modalOptionActive]}
                onPress={() => {
                  setCategory(cat);
                  setShowCategoryModal(false);
                }}
              >
                <Text
                  style={[styles.modalOptionText, category === cat && styles.modalOptionTextActive]}
                >
                  {cat}
                </Text>
                {category === cat && <Ionicons name="checkmark" size={18} color={colors.primary} />}
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  form: { padding: 16, gap: 4 },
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
  textarea: { minHeight: 120, textAlignVertical: 'top' },
  charCount: { fontSize: 11, color: colors.gray400, textAlign: 'right', marginTop: 4 },
  picker: {
    backgroundColor: colors.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    paddingHorizontal: 14,
    paddingVertical: 13,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pickerText: { fontSize: 14, color: colors.textPrimary },
  pickerPlaceholder: { color: colors.inputPlaceholder },
  radioRow: { flexDirection: 'row', gap: 12 },
  radioBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: colors.cardBorder,
    alignItems: 'center',
    backgroundColor: colors.white,
  },
  radioBtnActive: { borderColor: colors.primary, backgroundColor: colors.surfaceTint },
  radioBtnText: { fontSize: 14, fontWeight: '500', color: colors.textSecondary },
  radioBtnTextActive: { color: colors.primary, fontWeight: '700' },
  submitBtn: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  submitBtnDisabled: { opacity: 0.6 },
  submitBtnText: { fontSize: 16, fontWeight: '700', color: colors.white },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
  modalSheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: 36,
  },
  modalTitle: { fontSize: 16, fontWeight: '700', color: colors.textPrimary, marginBottom: 12 },
  modalOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
  },
  modalOptionActive: { backgroundColor: colors.surfaceTint },
  modalOptionText: { fontSize: 15, color: colors.textPrimary },
  modalOptionTextActive: { color: colors.primary, fontWeight: '600' },
});
