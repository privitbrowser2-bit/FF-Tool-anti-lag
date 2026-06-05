import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Platform
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import AdBanner from '../../components/AdBanner';
import { Colors } from '../../constants/colors';
import { useRewardedAd } from '../../hooks/useAdMob';

type DeviceTier = 'high' | 'mid' | 'low';

interface Settings {
  dpi: string;
  sensitivity: { general: string; red_dot: string; scope2x: string; scope4x: string };
  graphics: string;
  fps: string;
  tips: string[];
}

const getSettings = (tier: DeviceTier): Settings => {
  const presets: Record<DeviceTier, Settings> = {
    high: {
      dpi: '800',
      sensitivity: { general: '100', red_dot: '85', scope2x: '75', scope4x: '65' },
      graphics: 'Ultra',
      fps: '90 FPS',
      tips: ['شغّل وضع الأداء العالي', 'أغلق التطبيقات في الخلفية', 'استخدم Gyroscope للتصويب الدقيق'],
    },
    mid: {
      dpi: '600',
      sensitivity: { general: '80', red_dot: '70', scope2x: '60', scope4x: '50' },
      graphics: 'High',
      fps: '60 FPS',
      tips: ['اضبط الجرافيك على عالٍ', 'أوقف الظلال لتحسين الأداء', 'استخدم 4 أصابع للتحكم الأفضل'],
    },
    low: {
      dpi: '400',
      sensitivity: { general: '60', red_dot: '55', scope2x: '45', scope4x: '35' },
      graphics: 'Medium',
      fps: '30 FPS',
      tips: ['استخدم وضع Smooth', 'أغلق البلوتوث والـ GPS', 'فعّل وضع توفير البطارية'],
    },
  };
  return presets[tier];
};

const detectTier = (): DeviceTier => {
  const version = typeof Platform.Version === 'number' ? Platform.Version : parseInt(Platform.Version, 10);
  if (version >= 12) return 'high';
  if (version >= 10) return 'mid';
  return 'low';
};

export default function FreefireScreen() {
  const tier = detectTier();
  const settings = getSettings(tier);
  const [unlocked, setUnlocked] = useState(false);
  const { showAd } = useRewardedAd();

  const tierLabel: Record<DeviceTier, string> = {
    high: '🔥 جهاز قوي',
    mid: '⚡ جهاز متوسط',
    low: '🟡 جهاز اقتصادي',
  };

  const handleUnlock = () => {
    showAd(() => setUnlocked(true));
    setUnlocked(true);
  };

  return (
    <LinearGradient colors={['#080C1A', '#0F1629']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>🎮 إعدادات Free Fire</Text>
        <Text style={styles.tierBadge}>{tierLabel[tier]}</Text>

        <AdBanner />

        {/* DPI & Sensitivity */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🎯 الحساسية والـ DPI</Text>
          <View style={styles.row}>
            <View style={styles.statCard}>
              <Text style={styles.statVal}>{settings.dpi}</Text>
              <Text style={styles.statLabel}>DPI</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statVal}>{settings.fps}</Text>
              <Text style={styles.statLabel}>معدل الإطارات</Text>
            </View>
          </View>
          {[
            { label: 'عام', val: settings.sensitivity.general },
            { label: 'نقطة حمراء', val: settings.sensitivity.red_dot },
            { label: 'مشهد 2x', val: settings.sensitivity.scope2x },
            { label: 'مشهد 4x', val: settings.sensitivity.scope4x },
          ].map((s, i) => (
            <View key={i} style={styles.sensRow}>
              <Text style={styles.sensLabel}>{s.label}</Text>
              <View style={styles.sensBar}>
                <View style={[styles.sensFill, { width: `${s.val}%` as any }]} />
              </View>
              <Text style={styles.sensVal}>{s.val}</Text>
            </View>
          ))}
        </View>

        {/* Pro Tips - locked */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>💡 نصائح الاحترافية</Text>
          {unlocked ? (
            settings.tips.map((tip, i) => (
              <View key={i} style={styles.tipRow}>
                <Ionicons name="checkmark-circle" size={18} color={Colors.success} />
                <Text style={styles.tipText}>{tip}</Text>
              </View>
            ))
          ) : (
            <TouchableOpacity style={styles.lockBtn} onPress={handleUnlock}>
              <LinearGradient colors={['#FF6B35', '#FFB800']} style={styles.lockBtnGrad}>
                <Ionicons name="lock-closed" size={20} color="#fff" />
                <Text style={styles.lockBtnText}>شاهد إعلان للحصول على النصائح</Text>
              </LinearGradient>
            </TouchableOpacity>
          )}
        </View>

        <AdBanner />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: 20, paddingTop: 60 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#fff', textAlign: 'center' },
  tierBadge: { fontSize: 14, color: Colors.primary, textAlign: 'center', marginTop: 6, marginBottom: 20 },
  section: { backgroundColor: '#151E35', borderRadius: 16, padding: 16, marginBottom: 16 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#fff', marginBottom: 14 },
  row: { flexDirection: 'row', gap: 12, marginBottom: 14 },
  statCard: { flex: 1, backgroundColor: '#0F1629', borderRadius: 12, padding: 16, alignItems: 'center' },
  statVal: { fontSize: 28, fontWeight: 'bold', color: Colors.primary },
  statLabel: { fontSize: 12, color: Colors.textSecondary, marginTop: 4 },
  sensRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  sensLabel: { width: 80, fontSize: 12, color: Colors.textSecondary },
  sensBar: { flex: 1, height: 8, backgroundColor: '#1A2540', borderRadius: 4, overflow: 'hidden' },
  sensFill: { height: '100%', backgroundColor: Colors.primary, borderRadius: 4 },
  sensVal: { width: 36, textAlign: 'right', fontSize: 13, fontWeight: 'bold', color: '#fff' },
  tipRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, gap: 10 },
  tipText: { flex: 1, fontSize: 14, color: Colors.textSecondary },
  lockBtn: { borderRadius: 12, overflow: 'hidden' },
  lockBtnGrad: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 14, gap: 8 },
  lockBtnText: { fontSize: 14, fontWeight: 'bold', color: '#fff' },
});
