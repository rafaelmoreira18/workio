import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors } from '@/theme';
import { useConversationsStore } from '@/stores/conversationsStore';
import type { MessagesStackParamList } from '@/types/navigation.types';
import type { Conversation } from '@/lib/mockData';

type Nav = NativeStackNavigationProp<MessagesStackParamList, 'Inbox'>;

function ConversationItem({ conv, onPress }: { conv: Conversation; onPress: () => void }) {
  return (
    <TouchableOpacity style={styles.item} activeOpacity={0.7} onPress={onPress}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{conv.participantName[0]}</Text>
        {conv.unread > 0 && (
          <View style={styles.unreadDot}>
            <Text style={styles.unreadDotText}>{conv.unread}</Text>
          </View>
        )}
      </View>
      <View style={styles.itemContent}>
        <View style={styles.itemHeader}>
          <Text style={[styles.participantName, conv.unread > 0 && styles.participantNameUnread]}>
            {conv.participantName}
          </Text>
          <Text style={styles.time}>{conv.lastMessageAt}</Text>
        </View>
        <Text
          style={[styles.lastMessage, conv.unread > 0 && styles.lastMessageUnread]}
          numberOfLines={1}
        >
          {conv.lastMessage || 'Iniciar conversa'}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

export default function InboxScreen() {
  const navigation = useNavigation<Nav>();
  const conversations = useConversationsStore((s) => s.conversations);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mensagens</Text>
        <TouchableOpacity>
          <Ionicons name="create-outline" size={24} color={colors.white} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        {conversations.length === 0 ? (
          <View style={styles.empty}>
            <Ionicons name="chatbubbles-outline" size={56} color={colors.gray300} />
            <Text style={styles.emptyTitle}>Nenhuma conversa ainda</Text>
            <Text style={styles.emptySubtitle}>
              Entre em contato com um profissional para começar
            </Text>
          </View>
        ) : (
          conversations.map((conv) => (
            <ConversationItem
              key={conv.id}
              conv={conv}
              onPress={() =>
                navigation.navigate('Chat', {
                  conversationId: conv.id,
                  participantName: conv.participantName,
                })
              }
            />
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: { fontSize: 20, fontWeight: '700', color: colors.white },
  list: { flex: 1 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: { fontSize: 20, fontWeight: '700', color: colors.white },
  unreadDot: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: colors.cta,
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  unreadDotText: { fontSize: 11, fontWeight: '700', color: colors.white },
  itemContent: { flex: 1 },
  itemHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 3 },
  participantName: { fontSize: 15, color: colors.textPrimary, fontWeight: '500' },
  participantNameUnread: { fontWeight: '700' },
  time: { fontSize: 12, color: colors.textSecondary },
  lastMessage: { fontSize: 13, color: colors.textSecondary },
  lastMessageUnread: { color: colors.textPrimary, fontWeight: '500' },
  empty: { alignItems: 'center', paddingVertical: 80, paddingHorizontal: 32 },
  emptyTitle: { fontSize: 17, fontWeight: '600', color: colors.textPrimary, marginTop: 16 },
  emptySubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 6,
    textAlign: 'center',
    lineHeight: 20,
  },
});
