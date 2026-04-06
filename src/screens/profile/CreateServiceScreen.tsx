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
import { colors } from '@/theme';
import type { ServiceCategory } from '@/lib/mockData';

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

const priceTypes = ['Fixo', 'Por hora', 'Milestone'] as const;
type PriceType = (typeof priceTypes)[number];

function validate(fields: {
  title: string;
  category: ServiceCategory | null;
  description: string;
  priceType: PriceType | null;
  priceMin: string;
  priceMax: string;
  area: string;
}): string | null {
  if (fields.title.trim().length < 5) return 'Título deve ter pelo menos 5 caracteres.';
  if (fields.title.trim().length > 80) return 'Título deve ter no máximo 80 caracteres.';
  if (!fields.category) return 'Selecione uma categoria.';
  if (fields.description.trim().length < 20) return 'Descrição deve ter pelo menos 20 caracteres.';
  if (fields.description.trim().length > 500) return 'Descrição deve ter no máximo 500 caracteres.';
  if (!fields.priceType) return 'Selecione um tipo de preço.';
  const min = parseFloat(fields.priceMin);
  if (isNaN(min) || min <= 0) return 'Preço mínimo deve ser maior que zero.';
  if (fields.priceMax.trim()) {
    const max = parseFloat(fields.priceMax);
    if (isNaN(max) || max <= min) return 'Preço máximo deve ser maior que o mínimo.';
  }
  const area = parseInt(fields.area, 10);
  if (isNaN(area) || area < 1 || area > 500)
    return 'Área de atendimento deve ser entre 1 e 500 km.';
  return null;
}

export default function CreateServiceScreen() {
  const navigation = useNavigation();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ServiceCategory | null>(null);
  const [description, setDescription] = useState('');
  const [priceType, setPriceType] = useState<PriceType | null>(null);
  const [priceMin, setPriceMin] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [area, setArea] = useState('');
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit() {
    const error = validate({ title, category, description, priceType, priceMin, priceMax, area });
    if (error) {
      Alert.alert('Dados inválidos', error);
      return;
    }

    setSubmitting(true);
    // Simulate async save — swap for Supabase insert later
    setTimeout(() => {
      setSubmitting(false);
      Alert.alert('Serviço publicado!', 'Seu serviço foi publicado com sucesso.', [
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
            placeholder="Ex: Limpeza residencial completa"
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
            placeholder="Descreva o serviço oferecido..."
            placeholderTextColor={colors.inputPlaceholder}
            value={description}
            onChangeText={setDescription}
            maxLength={500}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
          <Text style={styles.charCount}>{description.length}/500</Text>
        </View>

        {/* Tipo de preço */}
        <View style={styles.field}>
          <Text style={styles.label}>
            Tipo de preço <Text style={styles.required}>*</Text>
          </Text>
          <View style={styles.radioRow}>
            {priceTypes.map((pt) => (
              <TouchableOpacity
                key={pt}
                style={[styles.radioBtn, priceType === pt && styles.radioBtnActive]}
                onPress={() => setPriceType(pt)}
              >
                <Text style={[styles.radioBtnText, priceType === pt && styles.radioBtnTextActive]}>
                  {pt}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Preço mínimo */}
        <View style={styles.fieldRow}>
          <View style={[styles.field, { flex: 1 }]}>
            <Text style={styles.label}>
              Preço mín. (R$) <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={styles.input}
              placeholder="0"
              placeholderTextColor={colors.inputPlaceholder}
              value={priceMin}
              onChangeText={setPriceMin}
              keyboardType="numeric"
            />
          </View>
          <View style={[styles.field, { flex: 1 }]}>
            <Text style={styles.label}>Preço máx. (R$)</Text>
            <TextInput
              style={styles.input}
              placeholder="Opcional"
              placeholderTextColor={colors.inputPlaceholder}
              value={priceMax}
              onChangeText={setPriceMax}
              keyboardType="numeric"
            />
          </View>
        </View>

        {/* Área de atendimento */}
        <View style={styles.field}>
          <Text style={styles.label}>
            Área de atendimento (km) <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: 30"
            placeholderTextColor={colors.inputPlaceholder}
            value={area}
            onChangeText={setArea}
            keyboardType="numeric"
          />
        </View>

        {/* Submit */}
        <TouchableOpacity
          style={[styles.submitBtn, submitting && styles.submitBtnDisabled]}
          onPress={handleSubmit}
          disabled={submitting}
        >
          <Text style={styles.submitBtnText}>
            {submitting ? 'Publicando...' : 'Publicar Serviço'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Category modal */}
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
  fieldRow: { flexDirection: 'row', gap: 12 },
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
  textarea: { minHeight: 100, textAlignVertical: 'top' },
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
  radioRow: { flexDirection: 'row', gap: 8 },
  radioBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: colors.cardBorder,
    alignItems: 'center',
    backgroundColor: colors.white,
  },
  radioBtnActive: { borderColor: colors.primary, backgroundColor: colors.surfaceTint },
  radioBtnText: { fontSize: 13, fontWeight: '500', color: colors.textSecondary },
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
