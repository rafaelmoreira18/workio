import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors } from '@/theme';
import {
  mockContractors,
  mockProfile,
  type ServiceCategory,
  type Contractor,
} from '@/lib/mockData';
import type { FeedStackParamList } from '@/types/navigation.types';
import { useAuthStore } from '@/stores/authStore';

type Nav = NativeStackNavigationProp<FeedStackParamList, 'Home'>;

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

const categoryIcons: Record<ServiceCategory, keyof typeof Ionicons.glyphMap> = {
  Limpeza: 'sparkles-outline',
  Pintura: 'color-palette-outline',
  Elétrica: 'flash-outline',
  Hidráulica: 'water-outline',
  Jardinagem: 'leaf-outline',
  Reformas: 'hammer-outline',
  Mudança: 'cube-outline',
  'TI & Tecnologia': 'laptop-outline',
};

function ContractorCard({ contractor, onPress }: { contractor: Contractor; onPress: () => void }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.cardHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{contractor.name[0]}</Text>
        </View>
        <View style={styles.cardInfo}>
          <Text style={styles.cardName}>{contractor.name}</Text>
          <Text style={styles.cardCategory}>{contractor.category}</Text>
          <View style={styles.cardMeta}>
            <Ionicons name="location-outline" size={12} color={colors.textSecondary} />
            <Text style={styles.cardMetaText}>{contractor.location}</Text>
          </View>
        </View>
        <View
          style={[styles.badge, contractor.available ? styles.badgeAvailable : styles.badgeBusy]}
        >
          <Text
            style={[
              styles.badgeText,
              { color: contractor.available ? colors.available : colors.busy },
            ]}
          >
            {contractor.available ? 'Disponível' : 'Ocupado'}
          </Text>
        </View>
      </View>
      <Text style={styles.cardDescription} numberOfLines={2}>
        {contractor.description}
      </Text>
      <View style={styles.cardFooter}>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={14} color={colors.ratingText} />
          <Text style={styles.ratingText}>{contractor.rating.toFixed(1)}</Text>
          <Text style={styles.reviewCount}>({contractor.reviewCount} avaliações)</Text>
        </View>
        <Text style={styles.price}>
          A partir de <Text style={styles.priceValue}>R$ {contractor.priceFrom}</Text>
        </Text>
      </View>
    </TouchableOpacity>
  );
}

export default function HomeScreen() {
  const navigation = useNavigation<Nav>();
  const activeRole = useAuthStore((s) => s.activeRole);
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | null>(null);
  const [search, setSearch] = useState('');

  const filtered = mockContractors.filter((c) => {
    const matchCat = selectedCategory ? c.category === selectedCategory : true;
    const matchSearch = search.trim()
      ? c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.category.toLowerCase().includes(search.toLowerCase())
      : true;
    return matchCat && matchSearch;
  });

  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Olá, {mockProfile.display_name.split(' ')[0]} 👋</Text>
            <Text style={styles.subtitle}>Encontre o profissional ideal</Text>
          </View>
          <TouchableOpacity style={styles.notifBtn}>
            <Ionicons name="notifications-outline" size={24} color={colors.white} />
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <Ionicons
            name="search-outline"
            size={18}
            color={colors.textSecondary}
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar serviços ou profissionais..."
            placeholderTextColor={colors.inputPlaceholder}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesScroll}
          contentContainerStyle={styles.categoriesContent}
        >
          <TouchableOpacity
            style={[styles.categoryChip, !selectedCategory && styles.categoryChipActive]}
            onPress={() => setSelectedCategory(null)}
          >
            <Text
              style={[styles.categoryChipText, !selectedCategory && styles.categoryChipTextActive]}
            >
              Todos
            </Text>
          </TouchableOpacity>
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[styles.categoryChip, selectedCategory === cat && styles.categoryChipActive]}
              onPress={() => setSelectedCategory(cat === selectedCategory ? null : cat)}
            >
              <Ionicons
                name={categoryIcons[cat]}
                size={14}
                color={selectedCategory === cat ? colors.white : colors.primary}
                style={{ marginRight: 4 }}
              />
              <Text
                style={[
                  styles.categoryChipText,
                  selectedCategory === cat && styles.categoryChipTextActive,
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Results */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {filtered.length} profissional{filtered.length !== 1 ? 'is' : ''} encontrado
            {filtered.length !== 1 ? 's' : ''}
          </Text>
          {filtered.map((contractor) => (
            <ContractorCard
              key={contractor.id}
              contractor={contractor}
              onPress={() =>
                navigation.navigate('ContractorDetail', { contractorId: contractor.id })
              }
            />
          ))}
          {filtered.length === 0 && (
            <View style={styles.empty}>
              <Ionicons name="search-outline" size={48} color={colors.gray300} />
              <Text style={styles.emptyText}>Nenhum profissional encontrado</Text>
            </View>
          )}
        </View>
      </ScrollView>

      {activeRole === 'contractor' && (
        <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('CreateService')}>
          <Ionicons name="add-outline" size={28} color={colors.white} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 28,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  greeting: { fontSize: 20, fontWeight: '700', color: colors.white },
  subtitle: { fontSize: 14, color: colors.lightAccent, marginTop: 2 },
  notifBtn: { padding: 4 },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    marginHorizontal: 16,
    marginTop: -18,
    borderRadius: 12,
    paddingHorizontal: 14,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1, height: 44, fontSize: 14, color: colors.textPrimary },
  categoriesScroll: { marginTop: 16 },
  categoriesContent: { paddingHorizontal: 16, gap: 8 },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.surfaceTint,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  categoryChipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  categoryChipText: { fontSize: 13, color: colors.primary, fontWeight: '500' },
  categoryChipTextActive: { color: colors.white },
  section: { padding: 16 },
  sectionTitle: { fontSize: 13, color: colors.textSecondary, marginBottom: 12 },
  card: {
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: { fontSize: 20, fontWeight: '700', color: colors.white },
  cardInfo: { flex: 1 },
  cardName: { fontSize: 15, fontWeight: '600', color: colors.textPrimary },
  cardCategory: { fontSize: 13, color: colors.primary, marginTop: 1 },
  cardMeta: { flexDirection: 'row', alignItems: 'center', marginTop: 3 },
  cardMetaText: { fontSize: 12, color: colors.textSecondary, marginLeft: 2 },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  badgeAvailable: { backgroundColor: colors.availableBg },
  badgeBusy: { backgroundColor: colors.busyBg },
  badgeText: { fontSize: 11, fontWeight: '600' },
  cardDescription: { fontSize: 13, color: colors.textSecondary, lineHeight: 18, marginBottom: 10 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  ratingRow: { flexDirection: 'row', alignItems: 'center' },
  ratingText: { fontSize: 13, fontWeight: '600', color: colors.ratingText, marginLeft: 3 },
  reviewCount: { fontSize: 12, color: colors.textSecondary, marginLeft: 3 },
  price: { fontSize: 12, color: colors.textSecondary },
  priceValue: { fontSize: 14, fontWeight: '700', color: colors.primary },
  empty: { alignItems: 'center', paddingVertical: 48 },
  emptyText: { fontSize: 15, color: colors.textSecondary, marginTop: 12 },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
  },
});
