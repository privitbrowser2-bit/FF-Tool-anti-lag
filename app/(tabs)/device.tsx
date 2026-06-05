import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, Platform
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Constants from 'expo-constants';
import AdBanner from '../../components/AdBanner';
import { Colors } from '../../constants/colors';

export default function DeviceScreen() {
  const deviceName = Constants.deviceName || 'Unknown Device';
  const osVersion = `Android ${Platform.Version}`;
  const appVersion = Constants.expoConfig?.version || '2.0.0';

  const specs = [
    { icon: 'phone-portrait-outline', label: 'الجهاز', value: deviceName, color: '#00D4FF' },
    { icon: 'logo-android', label: 'نظام التشغيل', value: osVersion, color: '#00FF88' },
    { icon: 'hardware-chip-outline', label: 'المعمارية', value: Platform.select({ android: 'ARM64', default: 'Unknown' }), color: '#7B2FBE' },
    { icon: 'apps-outline', label: 'إصدار التطبيق', value: appVersion, color: '#FF6B35' },
    { icon: 'wifi-outline', label: 'الاتصال', value: 'متصل', color: '#FFB800' },
  ];

  return (
    <LinearGradient colors={['#080C1A', '#0F1629']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>📱 معلومات الجهاز</Text>

        <AdBanner />

        <View style={styles.deviceCard}>
          <Ionicons name="phone-portrait" size={60} color={Colors.primary} />
          <Text style={styles.deviceName}>{deviceName}</Text>
          <Text style={styles.deviceOS}>{osVersion}</Text>
        </View>

        {specs.map((spec, i) => (
          <View key={i} style={styles.specRow}>
            <View style={[styles.iconBox, { backgroundColor: spec.color + '22' }]}>
              <Ionicons name={spec.icon as any} size={22} color={spec.color} />
            </View>
            <Text style={styles.specLabel}>{spec.label}</Text>
            <Text style={styles.specValue}>{spec.value}</Text>
          </View>
        ))}

        <AdBanner />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: 20, paddingTop: 60 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#fff', marginBottom: 20, textAlign: 'center' },
  deviceCard: { alignItems: 'center', backgroundColor: '#151E35', borderRadius: 20, padding: 30, marginBottom: 20 },
  deviceName: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginTop: 10 },
  deviceOS: { fontSize: 14, color: Colors.textSecondary, marginTop: 4 },
  specRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#151E35', borderRadius: 14, padding: 14, marginBottom: 10 },
  iconBox: { width: 42, height: 42, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  specLabel: { flex: 1, fontSize: 14, color: Colors.textSecondary, marginLeft: 12 },
  specValue: { fontSize: 14, fontWeight: '600', color: '#fff' },
});
