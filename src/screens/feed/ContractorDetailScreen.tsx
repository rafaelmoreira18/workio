import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import type { CompositeNavigationProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { colors } from '@/theme';
import { mockContractors, mockConversations } from '@/lib/mockData';
import type { FeedStackParamList, MainTabParamList } from '@/types/navigation.types';

type Route = RouteProp<FeedStackParamList, 'ContractorDetail'>;
type Nav = CompositeNavigationProp<
  NativeStackNavigationProp<FeedStackParamList>,
  BottomTabNavigationProp<MainTabParamList>
>;

export default function ContractorDetailScreen() {
  const route = useRoute<Route>();
  const navigation = useNavigation<Nav>();
  const contractor =
    mockContractors.find((c) => c.id === route.params.contractorId) ?? mockContractors[0];

  function handleContact() {
    const existing = mockConversations.find((c) => c.contractorId === contractor.id);
    const conversationId = existing?.id ?? contractor.id;
    navigation.navigate('MessagesTab', {
      screen: 'Chat',
      params: { conversationId, participantName: contractor.name, contractorId: contractor.id },
    });
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero */}
      <View style={styles.hero}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{contractor.name[0]}</Text>
        </View>
        <Text style={styles.name}>{contractor.name}</Text>
        <Text style={styles.category}>{contractor.category}</Text>
        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={14} color={colors.lightAccent} />
          <Text style={styles.location}>{contractor.location}</Text>
        </View>
        <View
          style={[styles.badge, contractor.available ? styles.badgeAvailable : styles.badgeBusy]}
        >
          <Text style={styles.badgeText}>
            {contractor.available ? 'Disponível agora' : 'Ocupado'}
          </Text>
        </View>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Ionicons name="star" size={20} color={colors.ratingText} />
          <Text style={styles.statValue}>{contractor.rating.toFixed(1)}</Text>
          <Text style={styles.statLabel}>Avaliação</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Ionicons name="checkmark-circle-outline" size={20} color={colors.primary} />
          <Text style={styles.statValue}>{contractor.jobsDone}</Text>
          <Text style={styles.statLabel}>Trabalhos</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Ionicons name="chatbubble-outline" size={20} color={colors.primary} />
          <Text style={styles.statValue}>{contractor.reviewCount}</Text>
          <Text style={styles.statLabel}>Avaliações</Text>
        </View>
      </View>

      {/* About */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Sobre</Text>
        <Text style={styles.sectionText}>{contractor.description}</Text>
      </View>

      {/* Price */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preço</Text>
        <View style={styles.priceBox}>
          <Text style={styles.priceLabel}>A partir de</Text>
          <Text style={styles.priceValue}>
            R$ {contractor.priceFrom}
            <Text style={styles.priceUnit}>/hora</Text>
          </Text>
          <Text style={styles.priceNote}>Valor final negociado diretamente com o profissional</Text>
        </View>
      </View>

      {/* CTA */}
      <View style={styles.ctaContainer}>
        <TouchableOpacity style={styles.ctaBtn} onPress={handleContact}>
          <Ionicons
            name="chatbubble-outline"
            size={18}
            color={colors.white}
            style={{ marginRight: 8 }}
          />
          <Text style={styles.ctaBtnText}>Entrar em Contato</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.ctaBtnSecondary}
          onPress={() => navigation.navigate('JobsTab', { screen: 'CreateJob' })}
        >
          <Ionicons
            name="briefcase-outline"
            size={18}
            color={colors.primary}
            style={{ marginRight: 8 }}
          />
          <Text style={styles.ctaBtnSecondaryText}>Solicitar Serviço</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  hero: {
    backgroundColor: colors.primary,
    alignItems: 'center',
    paddingTop: 32,
    paddingBottom: 32,
    paddingHorizontal: 20,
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
  name: { fontSize: 22, fontWeight: '700', color: colors.white },
  category: { fontSize: 14, color: colors.lightAccent, marginTop: 2 },
  locationRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  location: { fontSize: 13, color: colors.lightAccent, marginLeft: 3 },
  badge: { marginTop: 12, paddingHorizontal: 14, paddingVertical: 5, borderRadius: 20 },
  badgeAvailable: { backgroundColor: 'rgba(255,255,255,0.2)' },
  badgeBusy: { backgroundColor: 'rgba(0,0,0,0.15)' },
  badgeText: { fontSize: 13, fontWeight: '600', color: colors.white },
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
  sectionTitle: { fontSize: 15, fontWeight: '600', color: colors.textPrimary, marginBottom: 8 },
  sectionText: { fontSize: 14, color: colors.textSecondary, lineHeight: 20 },
  priceBox: { alignItems: 'flex-start' },
  priceLabel: { fontSize: 12, color: colors.textSecondary },
  priceValue: { fontSize: 28, fontWeight: '700', color: colors.primary, marginTop: 2 },
  priceUnit: { fontSize: 16, fontWeight: '400', color: colors.textSecondary },
  priceNote: { fontSize: 12, color: colors.textSecondary, marginTop: 6, fontStyle: 'italic' },
  ctaContainer: { padding: 16, paddingBottom: 32, gap: 10 },
  ctaBtn: {
    backgroundColor: colors.cta,
    borderRadius: 12,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: colors.cta,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  ctaBtnText: { fontSize: 16, fontWeight: '700', color: colors.white },
  ctaBtnSecondary: {
    borderRadius: 12,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  ctaBtnSecondaryText: { fontSize: 16, fontWeight: '600', color: colors.primary },
});
