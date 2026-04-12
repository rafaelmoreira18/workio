import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRoute, type RouteProp } from '@react-navigation/native';
import { colors } from '@/theme';
import { useConversationsStore } from '@/stores/conversationsStore';
import type { MessagesStackParamList } from '@/types/navigation.types';
import type { Message } from '@/lib/mockData';

type Route = RouteProp<MessagesStackParamList, 'Chat'>;

function MessageBubble({ message }: { message: Message }) {
  return (
    <View style={[styles.bubbleWrapper, message.sentByMe ? styles.bubbleRight : styles.bubbleLeft]}>
      <View style={[styles.bubble, message.sentByMe ? styles.bubbleSent : styles.bubbleReceived]}>
        <Text
          style={[
            styles.bubbleText,
            message.sentByMe ? styles.bubbleTextSent : styles.bubbleTextReceived,
          ]}
        >
          {message.text}
        </Text>
      </View>
      <Text
        style={[styles.timestamp, message.sentByMe ? styles.timestampRight : styles.timestampLeft]}
      >
        {message.timestamp}
      </Text>
    </View>
  );
}

export default function ChatScreen() {
  const route = useRoute<Route>();
  const { conversationId, participantName } = route.params;

  const conversations = useConversationsStore((s) => s.conversations);
  const addMessage = useConversationsStore((s) => s.addMessage);
  const markAsRead = useConversationsStore((s) => s.markAsRead);

  const conv = conversations.find((c) => c.id === conversationId);
  const messages = conv?.messages ?? [];

  const [input, setInput] = useState('');
  const listRef = useRef<FlatList<Message>>(null);

  useEffect(() => {
    markAsRead(conversationId);
  }, [conversationId, markAsRead]);

  function sendMessage() {
    const text = input.trim();
    if (!text) return;
    addMessage(conversationId, text);
    setInput('');
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
  }

  const initials = participantName
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={90}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerAvatar}>
          <Text style={styles.headerAvatarText}>{initials}</Text>
        </View>
        <View style={styles.headerInfo}>
          <Text style={styles.headerName}>{participantName}</Text>
          <View style={styles.onlineRow}>
            <View style={styles.onlineDot} />
            <Text style={styles.onlineText}>Online</Text>
          </View>
        </View>
      </View>

      {/* Messages */}
      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MessageBubble message={item} />}
        contentContainerStyle={styles.listContent}
        onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: false })}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="chatbubbles-outline" size={48} color={colors.gray300} />
            <Text style={styles.emptyText}>Nenhuma mensagem ainda</Text>
            <Text style={styles.emptySubtext}>Diga olá para começar a conversa!</Text>
          </View>
        }
      />

      {/* Input bar */}
      <View style={styles.inputBar}>
        <TextInput
          style={styles.input}
          placeholder="Escreva uma mensagem..."
          placeholderTextColor={colors.inputPlaceholder}
          value={input}
          onChangeText={setInput}
          maxLength={500}
          multiline
          returnKeyType="send"
          onSubmitEditing={sendMessage}
          blurOnSubmit
        />
        <TouchableOpacity
          style={[styles.sendBtn, !input.trim() && styles.sendBtnDisabled]}
          onPress={sendMessage}
          disabled={!input.trim()}
        >
          <Ionicons name="send" size={18} color={colors.white} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 2,
  },
  headerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  headerAvatarText: { fontSize: 15, fontWeight: '700', color: colors.white },
  headerInfo: { flex: 1 },
  headerName: { fontSize: 15, fontWeight: '600', color: colors.textPrimary },
  onlineRow: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
  onlineDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#22c55e', marginRight: 5 },
  onlineText: { fontSize: 12, color: '#22c55e', fontWeight: '500' },
  listContent: { padding: 16, paddingBottom: 8 },
  bubbleWrapper: { marginBottom: 12, maxWidth: '78%' },
  bubbleLeft: { alignSelf: 'flex-start' },
  bubbleRight: { alignSelf: 'flex-end' },
  bubble: { borderRadius: 16, paddingHorizontal: 14, paddingVertical: 10 },
  bubbleSent: { backgroundColor: colors.primary, borderBottomRightRadius: 4 },
  bubbleReceived: {
    backgroundColor: colors.white,
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  bubbleText: { fontSize: 14, lineHeight: 20 },
  bubbleTextSent: { color: colors.white },
  bubbleTextReceived: { color: colors.textPrimary },
  timestamp: { fontSize: 11, color: colors.textSecondary, marginTop: 3 },
  timestampLeft: { alignSelf: 'flex-start', marginLeft: 4 },
  timestampRight: { alignSelf: 'flex-end', marginRight: 4 },
  emptyContainer: { alignItems: 'center', paddingVertical: 60 },
  emptyText: { fontSize: 16, color: colors.textSecondary, marginTop: 12, fontWeight: '500' },
  emptySubtext: { fontSize: 13, color: colors.gray400, marginTop: 4 },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: colors.white,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: colors.gray100,
    gap: 10,
  },
  input: {
    flex: 1,
    backgroundColor: colors.gray100,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    color: colors.textPrimary,
    maxHeight: 100,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnDisabled: { backgroundColor: colors.gray300 },
});
