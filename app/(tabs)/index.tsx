import React from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Dimensions
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import AdBanner from '../../components/AdBanner';
import { Colors } from '../../constants/colors';

const { width } = Dimensions.get('window');

const features = [
  { icon: 'trash-outline', title: 'تنظيف الذاكرة', desc: 'احذف الملفات المؤقتة', route: '/cleaner', color: '#00D4FF' },
  { icon: 'phone-portrait-outline', title: 'معلومات الجهاز', desc: 'عرض مواصفات هاتفك', route: '/device', color: '#7B2FBE' },
  { icon: 'game-controller-outline', title: 'Free Fire', desc: 'أفضل إعدادات اللعبة', route: '/freefire', color: '#FF6B35' },
];

export default function HomeScreen() {
  return (
    <LinearGradient colors={['#080C1A', '#0F1629']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>⚡ Cleaner Pro</Text>
          <Text style={styles.subtitle}>منظف الهاتف الاحترافي</Text>
        </View>

        <AdBanner />

        {/* Cards */}
        {features.map((item, i) => (
          <TouchableOpacity
            key={i}
            style={styles.card}
            onPress={() => router.push(item.route as any)}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={[item.color + '22', item.color + '11']}
              style={styles.cardGradient}
            >
              <View style={[styles.iconBox, { backgroundColor: item.color + '33' }]}>
                <Ionicons name={item.icon as any} size={28} color={item.color} />
              </View>
              <View style={styles.cardText}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardDesc}>{item.desc}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
            </LinearGradient>
          </TouchableOpacity>
        ))}

        <AdBanner />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: 20, paddingTop: 60 },
  header: { alignItems: 'center', marginBottom: 24 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#fff', letterSpacing: 1 },
  subtitle: { fontSize: 14, color: Colors.textSecondary, marginTop: 4 },
  card: { borderRadius: 16, marginBottom: 14, overflow: 'hidden', borderWidth: 1, borderColor: '#1A2540' },
  cardGradient: { flexDirection: 'row', alignItems: 'center', padding: 18 },
  iconBox: { width: 52, height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  cardText: { flex: 1, marginLeft: 14 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#fff' },
  cardDesc: { fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
});
