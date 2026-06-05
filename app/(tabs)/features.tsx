import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';

const features = [
  { icon: 'speedometer-outline', title: 'تسريع الهاتف', desc: 'أوقف التطبيقات في الخلفية', color: '#00D4FF' },
  { icon: 'battery-charging-outline', title: 'توفير البطارية', desc: 'أطل عمر بطاريتك', color: '#00FF88' },
  { icon: 'shield-checkmark-outline', title: 'الحماية', desc: 'افحص الملفات الضارة', color: '#7B2FBE' },
  { icon: 'thermometer-outline', title: 'تبريد الهاتف', desc: 'راقب درجة حرارة جهازك', color: '#FF6B35' },
];

export default function FeaturesScreen() {
  return (
    <LinearGradient colors={['#080C1A', '#0F1629']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>⭐ المميزات</Text>
        {features.map((f, i) => (
          <View key={i} style={styles.card}>
            <View style={[styles.iconBox, { backgroundColor: f.color + '22' }]}>
              <Ionicons name={f.icon as any} size={26} color={f.color} />
            </View>
            <View style={styles.info}>
              <Text style={styles.name}>{f.title}</Text>
              <Text style={styles.desc}>{f.desc}</Text>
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
  iconBox: { width: 50, height: 50, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  info: { flex: 1, marginLeft: 12 },
  name: { fontSize: 15, fontWeight: '700', color: '#fff' },
  desc: { fontSize: 12, color: Colors.textSecondary, marginTop: 3 },
});
