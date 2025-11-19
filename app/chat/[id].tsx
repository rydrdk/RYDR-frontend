import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';

const PRIMARY = '#ff914d';
const BLACK = '#000000';
const WHITE = '#FFFFFF';
const GRAY = '#666';
const LIGHT_GRAY = '#F5F5F5';

type Message = {
  id: string;
  text: string;
  sender: 'user' | 'other';
  senderName?: string;
  timestamp: Date;
};

export default function ChatDetailScreen() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const chatId = params.id as string;
  
  // Placeholder chat data
  const chatNames: Record<string, string> = {
    '1': 'John Rider',
    '2': 'Speed Demons',
    '3': 'Emma Cruise',
    '4': 'Road Warriors',
    '5': 'Tom Racer',
    '6': 'Lisa Highway',
  };

  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: 'Hey! How are you?', sender: 'other', senderName: chatNames[chatId] || 'User', timestamp: new Date(Date.now() - 3600000) },
    { id: '2', text: 'I\'m good! Planning a ride this weekend?', sender: 'user', timestamp: new Date(Date.now() - 3000000) },
    { id: '3', text: 'Absolutely! Want to join?', sender: 'other', senderName: chatNames[chatId] || 'User', timestamp: new Date(Date.now() - 1800000) },
    { id: '4', text: 'Count me in! 🏍️', sender: 'user', timestamp: new Date(Date.now() - 900000) },
  ]);
  const [inputText, setInputText] = useState('');
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    flatListRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  const sendMessage = () => {
    if (!inputText.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, newMessage]);
    setInputText('');

    // Auto-reply after 2 seconds
    setTimeout(() => {
      const reply: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Got it! See you soon! 👍',
        sender: 'other',
        senderName: chatNames[chatId] || 'User',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, reply]);
    }, 2000);
  };

  const renderMessage = ({ item }: { item: Message }) => (
    <View
      style={[
        styles.messageBubble,
        item.sender === 'user' ? styles.userBubble : styles.otherBubble,
      ]}
    >
      {item.sender === 'other' && item.senderName && (
        <Text style={styles.senderName}>{item.senderName}</Text>
      )}
      <Text
        style={[
          styles.messageText,
          item.sender === 'user' ? styles.userText : styles.otherText,
        ]}
      >
        {item.text}
      </Text>
      <Text
        style={[
          styles.timestamp,
          item.sender === 'user' ? styles.userTimestamp : styles.otherTimestamp,
        ]}
      >
        {item.timestamp.toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
        })}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={BLACK} />
          </TouchableOpacity>
          <View style={styles.headerInfo}>
            <Text style={styles.headerTitle}>{chatNames[chatId] || 'Chat'}</Text>
            <Text style={styles.headerSubtitle}>Active now</Text>
          </View>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="call-outline" size={22} color={BLACK} />
          </TouchableOpacity>
        </View>

        {/* Messages */}
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.messageList}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() =>
            flatListRef.current?.scrollToEnd({ animated: true })
          }
        />

        {/* Input */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            placeholderTextColor={GRAY}
            value={inputText}
            onChangeText={setInputText}
            multiline
            maxLength={500}
          />
          <TouchableOpacity
            style={[
              styles.sendButton,
              !inputText.trim() && styles.sendButtonDisabled,
            ]}
            onPress={sendMessage}
            disabled={!inputText.trim()}
          >
            <Ionicons
              name="send"
              size={20}
              color={inputText.trim() ? WHITE : GRAY}
            />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: WHITE,
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
    backgroundColor: WHITE,
  },
  backButton: {
    marginRight: 12,
  },
  headerInfo: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: BLACK,
  },
  headerSubtitle: {
    fontSize: 12,
    color: GRAY,
    marginTop: 2,
  },
  headerButton: {
    padding: 8,
  },
  messageList: {
    padding: 16,
  },
  messageBubble: {
    maxWidth: '75%',
    padding: 12,
    borderRadius: 16,
    marginBottom: 8,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: PRIMARY,
    borderBottomRightRadius: 4,
  },
  otherBubble: {
    alignSelf: 'flex-start',
    backgroundColor: LIGHT_GRAY,
    borderBottomLeftRadius: 4,
  },
  senderName: {
    fontSize: 12,
    fontWeight: '600',
    color: GRAY,
    marginBottom: 4,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 20,
  },
  userText: {
    color: WHITE,
  },
  otherText: {
    color: BLACK,
  },
  timestamp: {
    fontSize: 11,
    marginTop: 4,
  },
  userTimestamp: {
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'right',
  },
  otherTimestamp: {
    color: GRAY,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#e5e5e5',
    backgroundColor: WHITE,
  },
  input: {
    flex: 1,
    backgroundColor: LIGHT_GRAY,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 15,
    maxHeight: 100,
    marginRight: 8,
    color: BLACK,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: PRIMARY,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: LIGHT_GRAY,
  },
});
