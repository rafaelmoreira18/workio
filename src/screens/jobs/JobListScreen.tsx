import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors } from '@/theme';
import { type ServiceCategory, type JobPost } from '@/lib/mockData';
import { useAuthStore } from '@/stores/authStore';
import { useJobsStore } from '@/stores/jobsStore';
import { useConversationsStore } from '@/stores/conversationsStore';
import type { JobsStackParamList } from '@/types/navigation.types';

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

type Nav = NativeStackNavigationProp<JobsStackParamList, 'JobList'>;

function JobCard({ job, onMessage }: { job: JobPost; onMessage: () => void }) {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.8}>
      <View style={styles.cardTop}>
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryBadgeText}>{job.category}</Text>
        </View>
        <Text style={styles.postedAt}>{job.postedAt}</Text>
      </View>
      <Text style={styles.cardTitle}>{job.title}</Text>
      <Text style={styles.cardDescription} numberOfLines={2}>
        {job.description}
      </Text>
      <View style={styles.cardFooter}>
        <View style={styles.footerLeft}>
          <View style={styles.metaItem}>
            <Ionicons name="location-outline" size={13} color={colors.textSecondary} />
            <Text style={styles.metaText}>{job.location}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="person-outline" size={13} color={colors.textSecondary} />
            <Text style={styles.metaText}>{job.postedBy}</Text>
          </View>
        </View>
        <View style={styles.footerRight}>
          <Text style={styles.budget}>R$ {job.budget}</Text>
          <View style={styles.bidsRow}>
            <Ionicons name="hammer-outline" size={12} color={colors.textSecondary} />
            <Text style={styles.bidsText}>{job.bids} propostas</Text>
          </View>
        </View>
      </View>
      <TouchableOpacity style={styles.applyBtn} onPress={onMessage}>
        <Ionicons
          name="chatbubble-outline"
          size={15}
          color={colors.primary}
          style={{ marginRight: 6 }}
        />
        <Text style={styles.applyBtnText}>Enviar Mensagem</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

export default function JobListScreen() {
  const navigation = useNavigation<Nav>();
  const rootNavigation = useNavigation<any>(); // eslint-disable-line @typescript-eslint/no-explicit-any
  const activeRole = useAuthStore((s) => s.activeRole);
  const jobs = useJobsStore((s) => s.jobs);
  const getOrCreateConversation = useConversationsStore((s) => s.getOrCreateConversation);
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | null>(null);
  const [search, setSearch] = useState('');

  const filtered = jobs.filter((j) => {
    const matchCat = selectedCategory ? j.category === selectedCategory : true;
    const matchSearch = search.trim()
      ? j.title.toLowerCase().includes(search.toLowerCase()) ||
        j.category.toLowerCase().includes(search.toLowerCase())
      : true;
    return matchCat && matchSearch;
  });

  return (
    <View style={styles.container} pointerEvents="box-none">
      {/* Sticky top bar */}
      <View style={styles.topBar}>
        <View style={styles.searchRow}>
          <View style={styles.searchContainer}>
            <Ionicons name="search-outline" size={16} color={colors.textSecondary} />
            <TextInput
              style={styles.searchInput}
              placeholder="Buscar vagas..."
              placeholderTextColor={colors.inputPlaceholder}
              value={search}
              onChangeText={setSearch}
            />
          </View>
          <TouchableOpacity style={styles.filterBtn}>
            <Ionicons name="options-outline" size={18} color={colors.primary} />
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsContent}
        >
          <TouchableOpacity
            style={[styles.chip, !selectedCategory && styles.chipActive]}
            onPress={() => setSelectedCategory(null)}
          >
            <Text style={[styles.chipText, !selectedCategory && styles.chipTextActive]}>Todos</Text>
          </TouchableOpacity>
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[styles.chip, selectedCategory === cat && styles.chipActive]}
              onPress={() => setSelectedCategory(cat === selectedCategory ? null : cat)}
            >
              <Text style={[styles.chipText, selectedCategory === cat && styles.chipTextActive]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* List */}
      <ScrollView
        style={styles.list}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 90, paddingHorizontal: 16 }}
      >
        <Text style={styles.resultCount}>
          {filtered.length} vaga{filtered.length !== 1 ? 's' : ''} encontrada
          {filtered.length !== 1 ? 's' : ''}
        </Text>
        {filtered.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            onMessage={() => {
              const convId = getOrCreateConversation(job.postedBy);
              rootNavigation.navigate('MessagesTab', {
                screen: 'Chat',
                params: { conversationId: convId, participantName: job.postedBy },
              });
            }}
          />
        ))}
        {filtered.length === 0 && (
          <View style={styles.empty}>
            <Ionicons name="briefcase-outline" size={48} color={colors.gray300} />
            <Text style={styles.emptyText}>Nenhuma vaga encontrada</Text>
          </View>
        )}
      </ScrollView>

      {activeRole === 'client' && (
        <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('CreateJob')}>
          <Ionicons name="add-outline" size={28} color={colors.white} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  topBar: {
    backgroundColor: colors.white,
    paddingTop: 12,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 10,
    marginBottom: 10,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.gray100,
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 38,
    gap: 6,
  },
  searchInput: { flex: 1, fontSize: 13, color: colors.textPrimary },
  filterBtn: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: colors.surfaceTint,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipsContent: { paddingHorizontal: 16, gap: 6 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 16,
    backgroundColor: colors.gray100,
  },
  chipActive: { backgroundColor: colors.primary },
  chipText: { fontSize: 12, color: colors.gray600, fontWeight: '500' },
  chipTextActive: { color: colors.white, fontWeight: '600' },
  list: { flex: 1, marginTop: 8 },
  resultCount: { fontSize: 13, color: colors.textSecondary, marginBottom: 12 },
  card: {
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryBadge: {
    backgroundColor: colors.surfaceTint,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 8,
  },
  categoryBadgeText: { fontSize: 12, color: colors.primary, fontWeight: '600' },
  postedAt: { fontSize: 12, color: colors.textSecondary },
  cardTitle: { fontSize: 15, fontWeight: '700', color: colors.textPrimary, marginBottom: 6 },
  cardDescription: { fontSize: 13, color: colors.textSecondary, lineHeight: 18, marginBottom: 12 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 14 },
  footerLeft: { gap: 4 },
  footerRight: { alignItems: 'flex-end' },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { fontSize: 12, color: colors.textSecondary },
  budget: { fontSize: 18, fontWeight: '700', color: colors.primary },
  bidsRow: { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 2 },
  bidsText: { fontSize: 12, color: colors.textSecondary },
  applyBtn: {
    backgroundColor: colors.surfaceTint,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 8,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  applyBtnText: { fontSize: 14, fontWeight: '600', color: colors.primary },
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
