import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Animated
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import AdBanner from '../../components/AdBanner';
import { Colors } from '../../constants/colors';
import { useInterstitialAd } from '../../hooks/useAdMob';

const categories = [
  { icon: 'document-outline', title: 'ملفات مؤقتة', size: '128 MB', color: '#00D4FF' },
  { icon: 'images-outline', title: 'صور مكررة', size: '256 MB', color: '#7B2FBE' },
  { icon: 'apps-outline', title: 'كاش التطبيقات', size: '512 MB', color: '#FF6B35' },
  { icon: 'cloud-download-outline', title: 'تنزيلات قديمة', size: '89 MB', color: '#00FF88' },
];

export default function CleanerScreen() {
  const [cleaning, setCleaning] = useState(false);
  const [cleaned, setCleaned] = useState(false);
  const { showAd } = useInterstitialAd();

  const handleClean = () => {
    setCleaning(true);
    setTimeout(() => {
      setCleaning(false);
      setCleaned(true);
      showAd();
    }, 2500);
  };

  return (
    <LinearGradient colors={['#080C1A', '#0F1629']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>🧹 تنظيف الهاتف</Text>

        <AdBanner />

        <View style={styles.statsBox}>
          <Text style={styles.statsNum}>985 MB</Text>
          <Text style={styles.statsLabel}>يمكن تحريره</Text>
        </View>

        {categories.map((cat, i) => (
          <View key={i} style={styles.card}>
            <View style={[styles.iconBox, { backgroundColor: cat.color + '22' }]}>
              <Ionicons name={cat.icon as any} size={24} color={cat.color} />
            </View>
            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>{cat.title}</Text>
              <Text style={styles.cardSize}>{cat.size}</Text>
            </View>
            <Ionicons name="checkmark-circle" size={22} color={Colors.success} />
          </View>
        ))}

        <TouchableOpacity
          style={[styles.cleanBtn, cleaning && styles.cleanBtnDisabled]}
          onPress={handleClean}
          disabled={cleaning}
          activeOpacity={0.85}
        >
          <LinearGradient colors={['#00D4FF', '#7B2FBE']} style={styles.cleanBtnGrad}>
            <Text style={styles.cleanBtnText}>
              {cleaning ? '⏳ جارٍ التنظيف...' : cleaned ? '✅ تم التنظيف!' : '🚀 تنظيف الآن'}
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        <AdBanner />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: 20, paddingTop: 60 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#fff', marginBottom: 20, textAlign: 'center' },
  statsBox: { alignItems: 'center', padding: 30, backgroundColor: '#151E35', borderRadius: 20, marginBottom: 20 },
  statsNum: { fontSize: 48, fontWeight: 'bold', color: Colors.primary },
  statsLabel: { fontSize: 14, color: Colors.textSecondary, marginTop: 4 },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#151E35', borderRadius: 14, padding: 16, marginBottom: 10 },
  iconBox: { width: 46, height: 46, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  cardText: { flex: 1, marginLeft: 12 },
  cardTitle: { fontSize: 15, fontWeight: '600', color: '#fff' },
  cardSize: { fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  cleanBtn: { marginTop: 20, borderRadius: 16, overflow: 'hidden' },
  cleanBtnDisabled: { opacity: 0.7 },
  cleanBtnGrad: { padding: 18, alignItems: 'center' },
  cleanBtnText: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
});
