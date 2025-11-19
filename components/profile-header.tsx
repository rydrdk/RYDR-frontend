import React from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Platform } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';

const PRIMARY = '#ff914d';
const BLACK = '#000000';

type Props = {
  name: string;
  bio: string;
  isEditing: boolean;
  onEdit: () => void;
  onSave: () => void;
  onChangeName: (s: string) => void;
  onChangeBio: (s: string) => void;
  onAvatarEdit?: () => void;
  clubEmblems?: string[];
};

export default function ProfileHeader({ name, bio, isEditing, onEdit, onSave, onChangeName, onChangeBio, onAvatarEdit, clubEmblems = [] }: Props) {
  return (
    <View style={styles.cardTop}>
      <TouchableOpacity onPress={onAvatarEdit} activeOpacity={0.8}>
        <Image
          source={require('@/assets/images/IconOnlyTrans.png')}
          style={styles.avatar}
          contentFit="cover"
        />
        <View style={styles.avatarBadge}>
          <Ionicons name="pencil" size={14} color="#fff" />
        </View>
      </TouchableOpacity>

      {isEditing ? (
        <TextInput
          value={name}
          onChangeText={onChangeName}
          style={[styles.name, styles.input]}
          placeholder="Display name"
          placeholderTextColor="#666"
        />
      ) : (
        <Text style={styles.name}>{name}</Text>
      )}

      {/* Club Emblems */}
      {clubEmblems.length > 0 && !isEditing && (
        <View style={styles.clubBadges}>
          {clubEmblems.map((emblem, index) => (
            <View key={index} style={styles.clubBadge}>
              <Text style={styles.clubBadgeText}>{emblem}</Text>
            </View>
          ))}
        </View>
      )}

      {isEditing ? (
        <TextInput
          value={bio}
          onChangeText={onChangeBio}
          style={[styles.bio, styles.input, { height: 80 }]}
          placeholder="Write a short bio"
          placeholderTextColor="#666"
          multiline
        />
      ) : (
        <Text style={styles.bio}>{bio}</Text>
      )}

      <View style={styles.actionsRow}>
        {isEditing ? (
          <TouchableOpacity style={[styles.button, styles.saveButton]} onPress={onSave}>
            <Text style={styles.saveText}>Save</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={[styles.button, styles.editButton]} onPress={onEdit}>
            <Text style={styles.editText}>Edit Profile</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cardTop: {
    width: '100%',
    maxWidth: 720,
    alignItems: 'center',
    borderRadius: 16,
    padding: 20,
    backgroundColor: '#fff',
    marginBottom: 12,
  },
  avatar: { width: 120, height: 120, borderRadius: 60, borderWidth: 2, borderColor: PRIMARY, marginBottom: 12 },
  name: { fontSize: 20, fontWeight: '700', color: BLACK, marginBottom: 8 },
  bio: { fontSize: 14, color: '#444', textAlign: 'center', marginBottom: 12 },
  input: { width: '100%', textAlign: 'center', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, borderColor: '#eee', borderWidth: 1, marginBottom: 8 },
  actionsRow: { flexDirection: 'row', marginTop: 8 },
  button: { paddingVertical: 10, paddingHorizontal: 18, borderRadius: 10, minWidth: 120, alignItems: 'center' },
  editButton: { backgroundColor: PRIMARY },
  editText: { color: '#fff', fontWeight: '600' },
  saveButton: { backgroundColor: '#000' },
  saveText: { color: '#fff', fontWeight: '600' },
  avatarBadge: {
    position: 'absolute',
    right: -6,
    bottom: -6,
    backgroundColor: PRIMARY,
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clubBadges: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  clubBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: PRIMARY,
  },
  clubBadgeText: {
    fontSize: 20,
  },
});
