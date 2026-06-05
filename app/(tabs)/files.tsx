import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';

const files = [
  { icon: 'document-outline', name: 'تنزيلات', size: '256 MB', color: '#00D4FF' },
  { icon: 'image-outline', name: 'صور', size: '1.2 GB', color: '#7B2FBE' },
  { icon: 'videocam-outline', name: 'فيديوهات', size: '3.4 GB', color: '#FF6B35' },
  { icon: 'musical-notes-outline', name: 'موسيقى', size: '128 MB', color: '#00FF88' },
  { icon: 'folder-outline', name: 'WhatsApp', size: '890 MB', color: '#FFB800' },
];

export default function FilesScreen() {
  return (
    <LinearGradient colors={['#080C1A', '#0F1629']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>📁 إدارة الملفات</Text>
        {files.map((f, i) => (
          <View key={i} style={styles.card}>
            <View style={[styles.iconBox, { backgroundColor: f.color + '22' }]}>
              <Ionicons name={f.icon as any} size={24} color={f.color} />
            </View>
            <View style={styles.info}>
              <Text style={styles.name}>{f.name}</Text>
              <Text style={styles.size}>{f.size}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: 20, paddingTop: 60 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#fff', textAlign: 'center', marginBottom: 20 },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#151E35', borderRadius: 14, padding: 16, marginBottom: 10 },
  iconBox: { width: 46, height: 46, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  info: { flex: 1, marginLeft: 12 },
  name: { fontSize: 15, fontWeight: '600', color: '#fff' },
  size: { fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
});
