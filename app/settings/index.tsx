import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSettings } from '@/context/settings';

const PRIMARY = '#ff914d';
const BLACK = '#000000';
const GRAY = '#666';
const LIGHT = '#F5F5F5';

export default function SettingsScreen() {
  const [darkMode, setDarkMode] = useState(false);
  const [pushEnabled, setPushEnabled] = useState(true);
  const [friendRequests, setFriendRequests] = useState(true);
  const { language, units, setLanguage, setUnits } = useSettings();

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.sectionTitle}>Account</Text>
        <View style={styles.card}>
          <Row icon={<Ionicons name="person-circle-outline" size={22} color={BLACK} />} title="Profile" subtitle="@yourusername" onPress={() => {}} />
          <Divider />
          <Row icon={<Ionicons name="mail-outline" size={20} color={BLACK} />} title="Email" subtitle="you@example.com" onPress={() => {}} />
          <Divider />
          <Row icon={<Ionicons name="key-outline" size={20} color={BLACK} />} title="Change password" onPress={() => {}} />
        </View>

        <Text style={styles.sectionTitle}>Notifications</Text>
        <View style={styles.card}>
          <ToggleRow title="Push notifications" value={pushEnabled} onValueChange={setPushEnabled} />
          <Divider />
          <ToggleRow title="Friend requests" value={friendRequests} onValueChange={setFriendRequests} />
        </View>

        <Text style={styles.sectionTitle}>Appearance</Text>
        <View style={styles.card}>
          <ToggleRow title="Dark mode" value={darkMode} onValueChange={setDarkMode} />
        </View>

        <Text style={styles.sectionTitle}>Preferences</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <View style={styles.rowIcon}>
              <Ionicons name="language-outline" size={18} color={BLACK} />
            </View>
            <Text style={[styles.rowTitle, { flex: 1 }]}>Language</Text>
            <Segmented
              options={[{ label: 'EN', value: 'en' }, { label: 'DA', value: 'da' }]}
              value={language}
              onChange={(v) => setLanguage(v as 'en' | 'da')}
            />
          </View>
          <Divider />
          <View style={styles.row}>
            <View style={styles.rowIcon}>
              <Ionicons name="speedometer-outline" size={18} color={BLACK} />
            </View>
            <Text style={[styles.rowTitle, { flex: 1 }]}>Units</Text>
            <Segmented
              options={[{ label: 'km', value: 'metric' }, { label: 'mi', value: 'imperial' }]}
              value={units}
              onChange={(v) => setUnits(v as 'metric' | 'imperial')}
            />
          </View>
        </View>

        <Text style={styles.sectionTitle}>Privacy</Text>
        <View style={styles.card}>
          <Row icon={<MaterialCommunityIcons name="account-lock-outline" size={20} color={BLACK} />} title="Private account" subtitle="Only approved followers can see your content" onPress={() => {}} />
        </View>

        <View style={{ height: 24 }} />
        <TouchableOpacity style={styles.signOut} onPress={() => {}}>
          <Ionicons name="log-out-outline" size={18} color="#e74c3c" />
          <Text style={styles.signOutText}>Sign out</Text>
        </TouchableOpacity>
        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function Row({ icon, title, subtitle, onPress }: { icon?: React.ReactNode; title: string; subtitle?: string; onPress?: () => void }) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={styles.row}>
      {icon && <View style={styles.rowIcon}>{icon}</View>}
      <View style={{ flex: 1 }}>
        <Text style={styles.rowTitle}>{title}</Text>
        {subtitle ? <Text style={styles.rowSubtitle}>{subtitle}</Text> : null}
      </View>
      <Ionicons name="chevron-forward" size={18} color={GRAY} />
    </TouchableOpacity>
  );
}

function ToggleRow({ title, value, onValueChange }: { title: string; value: boolean; onValueChange: (v: boolean) => void }) {
  return (
    <View style={styles.row}>
      <View style={styles.rowIcon}>
        <Ionicons name="options-outline" size={18} color={BLACK} />
      </View>
      <Text style={[styles.rowTitle, { flex: 1 }]}>{title}</Text>
      <Switch value={value} onValueChange={onValueChange} thumbColor={value ? PRIMARY : undefined} />
    </View>
  );
}

function Divider() {
  return <View style={styles.divider} />;
}

function Segmented({
  options, value, onChange,
}: { options: { label: string; value: string }[]; value: string; onChange: (v: string) => void }) {
  return (
    <View style={styles.segmented}>
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <TouchableOpacity
            key={opt.value}
            onPress={() => onChange(opt.value)}
            style={[styles.segment, active && styles.segmentActive]}
            activeOpacity={0.8}
          >
            <Text style={[styles.segmentText, active && styles.segmentTextActive]}>{opt.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: LIGHT },
  container: { padding: 16 },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: GRAY, marginTop: 12, marginBottom: 8, textTransform: 'uppercase' },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    overflow: 'hidden',
    marginBottom: 16,
  },
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 14 },
  rowIcon: {
    width: 28, height: 28, borderRadius: 14, backgroundColor: '#f2f2f2', marginRight: 12, alignItems: 'center', justifyContent: 'center',
  },
  rowTitle: { fontSize: 16, color: BLACK, fontWeight: '600' },
  rowSubtitle: { fontSize: 12, color: GRAY, marginTop: 2 },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: '#e5e5e5', marginLeft: 52 },
  signOut: {
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 8,
    backgroundColor: '#fff',
    borderColor: '#e5e5e5',
    borderWidth: 1,
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  signOutText: { color: '#e74c3c', fontWeight: '700', marginLeft: 6 },
  segmented: { flexDirection: 'row', backgroundColor: '#f2f2f2', borderRadius: 8, overflow: 'hidden' },
  segment: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 },
  segmentActive: { backgroundColor: PRIMARY },
  segmentText: { color: '#444', fontWeight: '700', fontSize: 12 },
  segmentTextActive: { color: '#fff' },
});
