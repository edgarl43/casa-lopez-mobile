import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING } from '../constants/colors';

// ═══════════════════════════════════════════════════════════════════════
// TYPES
// ═══════════════════════════════════════════════════════════════════════

interface Conversation {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: boolean;
}

// ═══════════════════════════════════════════════════════════════════════
// MOCK DATA
// ═══════════════════════════════════════════════════════════════════════

const CONVERSATIONS: Conversation[] = [
  {
    id: '1',
    name: 'Sarah Mitchell',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
    lastMessage: 'I have a few properties in Beverly Hills that match your criteria...',
    time: '2:30 PM',
    unread: true,
  },
  {
    id: '2',
    name: 'Michael Chen',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
    lastMessage: 'The viewing for 456 Palm Drive is confirmed for Saturday at 10 AM.',
    time: 'Yesterday',
    unread: false,
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
    lastMessage: 'Thank you for your interest in the Malibu property. Let me know if you have any questions.',
    time: 'Mon',
    unread: false,
  },
];

// ═══════════════════════════════════════════════════════════════════════
// CONVERSATION CARD COMPONENT
// ═══════════════════════════════════════════════════════════════════════

const ConversationCard = ({ conversation }: { conversation: Conversation }) => (
  <TouchableOpacity style={styles.conversationCard} activeOpacity={0.95}>
    <Image source={{ uri: conversation.avatar }} style={styles.avatar} />
    
    <View style={styles.conversationContent}>
      <View style={styles.conversationHeader}>
        <Text style={[styles.name, conversation.unread && styles.nameUnread]}>
          {conversation.name}
        </Text>
        <Text style={styles.time}>{conversation.time}</Text>
      </View>
      <Text style={styles.lastMessage} numberOfLines={2}>
        {conversation.lastMessage}
      </Text>
    </View>
    
    {conversation.unread && <View style={styles.unreadDot} />}
  </TouchableOpacity>
);

// ═══════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════════════

export default function MessagesScreen() {
  const [conversations] = useState<Conversation[]>(CONVERSATIONS);

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="chatbubble-outline" size={64} color={COLORS.LIGHT_GRAY} />
      <Text style={styles.emptyTitle}>No messages</Text>
      <Text style={styles.emptySubtitle}>
        Start a conversation with an agent
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.WARM_CREAM} />
      
      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* HEADER */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <View style={styles.header}>
        <Text style={styles.screenTitle}>Messages</Text>
      </View>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* CONVERSATION LIST */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <FlatList
        data={conversations}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ConversationCard conversation={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={renderEmpty}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />

      {/* NO TAB BAR - Handled by App.tsx navigation */}
    </SafeAreaView>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// STYLES
// ═══════════════════════════════════════════════════════════════════════

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WARM_CREAM,
  },

  // Header
  header: {
    paddingTop: 20,
    paddingHorizontal: SPACING.LG,
    paddingBottom: SPACING.LG,
  },
  screenTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: COLORS.DEEP_CHARCOAL,
  },

  // List
  listContent: {
    paddingHorizontal: SPACING.LG,
    paddingBottom: SPACING.LG,
    flexGrow: 1,
  },
  separator: {
    height: SPACING.SM,
  },

  // Conversation Card
  conversationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.PURE_WHITE,
    padding: SPACING.MD,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.LIGHT_GRAY,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginRight: SPACING.MD,
  },
  conversationContent: {
    flex: 1,
  },
  conversationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  name: {
    fontSize: 17,
    fontWeight: '500',
    color: COLORS.DEEP_CHARCOAL,
  },
  nameUnread: {
    fontWeight: '600',
  },
  time: {
    fontSize: 13,
    color: COLORS.SOFT_TAUPE,
  },
  lastMessage: {
    fontSize: 15,
    color: COLORS.SOFT_TAUPE,
    lineHeight: 20,
  },
  unreadDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.CHAMPAGNE_GOLD,
    marginLeft: SPACING.SM,
  },

  // Empty State
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.DEEP_CHARCOAL,
    marginTop: SPACING.MD,
  },
  emptySubtitle: {
    fontSize: 16,
    color: COLORS.SOFT_TAUPE,
    marginTop: SPACING.XS,
  },
});
