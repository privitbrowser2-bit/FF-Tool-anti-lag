import { Link, Stack } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Oops!' }} />
      <View style={styles.container}>
        <Text style={styles.title}>الصفحة غير موجودة</Text>
        <Link href="/" style={styles.link}>العودة للرئيسية</Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#080C1A' },
  title: { fontSize: 20, color: '#fff', marginBottom: 20 },
  link: { color: '#00D4FF', fontSize: 16 },
});
