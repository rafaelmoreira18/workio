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
import { useNavigation } from '@react-navigation/native';
import { colors } from '@/theme';
import { useAuthStore } from '@/stores/authStore';
import { mockProfile } from '@/lib/mockData';

export default function EditProfileScreen() {
  const navigation = useNavigation();
  const profile = useAuthStore((s) => s.profile);

  const [name, setName] = useState(profile?.display_name ?? mockProfile.display_name);
  const [bio, setBio] = useState(profile?.bio ?? mockProfile.bio ?? '');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState(
    profile?.location_text ?? mockProfile.location_text ?? '',
  );
  const [saving, setSaving] = useState(false);

  function handleSave() {
    if (!name.trim()) {
      Alert.alert('Nome obrigatório', 'Por favor informe seu nome.');
      return;
    }

    setSaving(true);
    setTimeout(() => {
      // Persist to mockProfile for session — swap for Supabase update later
      mockProfile.display_name = name.trim();
      mockProfile.bio = bio.trim();
      mockProfile.location_text = location.trim();
      setSaving(false);
      navigation.goBack();
    }, 500);
  }

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      {/* Avatar section */}
      <View style={styles.avatarSection}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{name.trim()[0]?.toUpperCase() ?? '?'}</Text>
        </View>
        <TouchableOpacity style={styles.changeAvatarBtn}>
          <Ionicons name="camera-outline" size={16} color={colors.primary} />
          <Text style={styles.changeAvatarText}>Alterar foto</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.form}>
        <View style={styles.field}>
          <Text style={styles.label}>
            Nome completo <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Seu nome"
            placeholderTextColor={colors.inputPlaceholder}
            maxLength={80}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Bio</Text>
          <TextInput
            style={[styles.input, styles.textarea]}
            value={bio}
            onChangeText={setBio}
            placeholder="Fale um pouco sobre você..."
            placeholderTextColor={colors.inputPlaceholder}
            maxLength={300}
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />
          <Text style={styles.charCount}>{bio.length}/300</Text>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Telefone</Text>
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            placeholder="(11) 99999-9999"
            placeholderTextColor={colors.inputPlaceholder}
            keyboardType="phone-pad"
            maxLength={20}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Localização</Text>
          <TextInput
            style={styles.input}
            value={location}
            onChangeText={setLocation}
            placeholder="Ex: São Paulo, SP"
            placeholderTextColor={colors.inputPlaceholder}
            maxLength={80}
          />
        </View>

        <TouchableOpacity
          style={[styles.saveBtn, saving && styles.saveBtnDisabled]}
          onPress={handleSave}
          disabled={saving}
        >
          <Text style={styles.saveBtnText}>{saving ? 'Salvando...' : 'Salvar'}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cancelBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.cancelBtnText}>Cancelar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  avatarSection: {
    backgroundColor: colors.primary,
    alignItems: 'center',
    paddingVertical: 28,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  avatarText: { fontSize: 36, fontWeight: '700', color: colors.primary },
  changeAvatarBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
  },
  changeAvatarText: { fontSize: 13, color: colors.white, fontWeight: '500' },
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
  textarea: { minHeight: 90, textAlignVertical: 'top' },
  charCount: { fontSize: 11, color: colors.gray400, textAlign: 'right', marginTop: 4 },
  saveBtn: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  saveBtnDisabled: { opacity: 0.6 },
  saveBtnText: { fontSize: 16, fontWeight: '700', color: colors.white },
  cancelBtn: { paddingVertical: 14, alignItems: 'center', marginTop: 6 },
  cancelBtnText: { fontSize: 15, color: colors.textSecondary },
});
