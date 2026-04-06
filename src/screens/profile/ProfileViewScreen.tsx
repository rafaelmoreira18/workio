import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors } from '@/theme';
import { mockProfile } from '@/lib/mockData';
import { useAuthStore } from '@/stores/authStore';
import type { ProfileStackParamList } from '@/types/navigation.types';

type Nav = NativeStackNavigationProp<ProfileStackParamList, 'ProfileView'>;

export default function ProfileViewScreen() {
  const navigation = useNavigation<Nav>();
  const { activeRole, switchRole, signOut, profile } = useAuthStore();
  const displayProfile = profile ?? mockProfile;

  function handleSignOut() {
    Alert.alert('Sair da conta', 'Tem certeza que deseja sair?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Sair', style: 'destructive', onPress: signOut },
    ]);
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{displayProfile.display_name[0]}</Text>
        </View>
        <Text style={styles.name}>{displayProfile.display_name}</Text>
        <Text style={styles.email}>rafael@workio.com</Text>
        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={14} color={colors.lightAccent} />
          <Text style={styles.location}>{displayProfile.location_text}</Text>
        </View>
      </View>

      {/* Rating */}
      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Ionicons name="star" size={20} color={colors.ratingText} />
          <Text style={styles.statValue}>{displayProfile.avg_rating_as_contractor ?? '—'}</Text>
          <Text style={styles.statLabel}>Avaliação</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Ionicons name="chatbubble-outline" size={20} color={colors.primary} />
          <Text style={styles.statValue}>{displayProfile.total_reviews_as_contractor}</Text>
          <Text style={styles.statLabel}>Avaliações</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Ionicons name="briefcase-outline" size={20} color={colors.primary} />
          <Text style={styles.statValue}>2</Text>
          <Text style={styles.statLabel}>Funções</Text>
        </View>
      </View>

      {/* Info */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Sobre mim</Text>
        <Text style={styles.bio}>{displayProfile.bio}</Text>
      </View>

      {/* Contact */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contato</Text>
        <View style={styles.infoRow}>
          <Ionicons name="call-outline" size={18} color={colors.primary} />
          <Text style={styles.infoText}>—</Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="mail-outline" size={18} color={colors.primary} />
          <Text style={styles.infoText}>rafael@workio.com</Text>
        </View>
      </View>

      {/* Role toggle */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Minha Função</Text>
        <View style={styles.roleRow}>
          <TouchableOpacity
            style={[styles.roleBtn, activeRole === 'client' && styles.roleBtnActive]}
            onPress={() => switchRole('client')}
          >
            <Ionicons
              name="person-outline"
              size={16}
              color={activeRole === 'client' ? colors.white : colors.primary}
              style={{ marginRight: 6 }}
            />
            <Text style={activeRole === 'client' ? styles.roleBtnTextActive : styles.roleBtnText}>
              Cliente
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.roleBtn, activeRole === 'contractor' && styles.roleBtnActive]}
            onPress={() => switchRole('contractor')}
          >
            <Ionicons
              name="hammer-outline"
              size={16}
              color={activeRole === 'contractor' ? colors.white : colors.primary}
              style={{ marginRight: 6 }}
            />
            <Text
              style={activeRole === 'contractor' ? styles.roleBtnTextActive : styles.roleBtnText}
            >
              Prestador
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Role-specific actions */}
      <View style={styles.section}>
        {activeRole === 'contractor' ? (
          <>
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => navigation.navigate('CreateService')}
            >
              <Ionicons name="construct-outline" size={20} color={colors.primary} />
              <Text style={styles.menuItemText}>Meus Serviços</Text>
              <Ionicons
                name="chevron-forward"
                size={18}
                color={colors.gray400}
                style={{ marginLeft: 'auto' }}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => navigation.navigate('Reviews', { userId: mockProfile.id })}
            >
              <Ionicons name="star-outline" size={20} color={colors.primary} />
              <Text style={styles.menuItemText}>Avaliações</Text>
              <Ionicons
                name="chevron-forward"
                size={18}
                color={colors.gray400}
                style={{ marginLeft: 'auto' }}
              />
            </TouchableOpacity>
          </>
        ) : (
          <>
            <TouchableOpacity style={styles.menuItem}>
              <Ionicons name="briefcase-outline" size={20} color={colors.primary} />
              <Text style={styles.menuItemText}>Minhas Vagas</Text>
              <Ionicons
                name="chevron-forward"
                size={18}
                color={colors.gray400}
                style={{ marginLeft: 'auto' }}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuItem}>
              <Ionicons name="wallet-outline" size={20} color={colors.primary} />
              <Text style={styles.menuItemText}>Histórico de Pagamentos</Text>
              <Ionicons
                name="chevron-forward"
                size={18}
                color={colors.gray400}
                style={{ marginLeft: 'auto' }}
              />
            </TouchableOpacity>
          </>
        )}
      </View>

      {/* Common actions */}
      <View style={styles.section}>
        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => navigation.navigate('EditProfile')}
        >
          <Ionicons name="create-outline" size={20} color={colors.primary} />
          <Text style={styles.menuItemText}>Editar Perfil</Text>
          <Ionicons
            name="chevron-forward"
            size={18}
            color={colors.gray400}
            style={{ marginLeft: 'auto' }}
          />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => navigation.navigate('NotificationSettings')}
        >
          <Ionicons name="notifications-outline" size={20} color={colors.primary} />
          <Text style={styles.menuItemText}>Notificações</Text>
          <Ionicons
            name="chevron-forward"
            size={18}
            color={colors.gray400}
            style={{ marginLeft: 'auto' }}
          />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.menuItem, styles.menuItemLast]} onPress={handleSignOut}>
          <Ionicons name="log-out-outline" size={20} color={colors.error} />
          <Text style={[styles.menuItemText, { color: colors.error }]}>Sair da conta</Text>
        </TouchableOpacity>
      </View>

      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    backgroundColor: colors.primary,
    alignItems: 'center',
    paddingTop: 32,
    paddingBottom: 32,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarText: { fontSize: 36, fontWeight: '700', color: colors.primary },
  name: { fontSize: 20, fontWeight: '700', color: colors.white },
  email: { fontSize: 13, color: colors.lightAccent, marginTop: 2 },
  locationRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  location: { fontSize: 13, color: colors.lightAccent, marginLeft: 3 },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    marginHorizontal: 16,
    marginTop: -20,
    borderRadius: 14,
    padding: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  stat: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 18, fontWeight: '700', color: colors.textPrimary, marginTop: 4 },
  statLabel: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  statDivider: { width: 1, backgroundColor: colors.gray200 },
  section: {
    backgroundColor: colors.white,
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  sectionTitle: { fontSize: 15, fontWeight: '600', color: colors.textPrimary, marginBottom: 10 },
  bio: { fontSize: 14, color: colors.textSecondary, lineHeight: 20 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  infoText: { fontSize: 14, color: colors.textPrimary },
  roleRow: { flexDirection: 'row', gap: 10 },
  roleBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  roleBtnActive: { backgroundColor: colors.primary },
  roleBtnText: { fontSize: 14, fontWeight: '600', color: colors.primary },
  roleBtnTextActive: { fontSize: 14, fontWeight: '600', color: colors.white },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
  },
  menuItemLast: { borderBottomWidth: 0 },
  menuItemText: { fontSize: 15, color: colors.textPrimary },
});
