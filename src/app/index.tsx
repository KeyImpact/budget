// Übersicht. In Schritt 1 nur ein Datenbank-Check, die echte Übersicht folgt in Schritt 3.
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { useCategories } from '../db/use-categories.ts';

export default function UebersichtScreen() {
  const { categories, error, loading } = useCategories();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Übersicht</Text>
      {loading && <ActivityIndicator />}
      {error && <Text style={styles.error}>Fehler: {error}</Text>}
      {!loading && !error && (
        <Text style={styles.text}>Datenbank bereit. {categories.length} Kategorien geladen.</Text>
      )}
      <Text style={styles.hint}>Die echte Übersicht kommt in Schritt 3.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12, backgroundColor: '#ffffff' },
  title: { fontSize: 24, fontWeight: '600', color: '#111827' },
  text: { fontSize: 16, color: '#111827' },
  error: { fontSize: 16, color: '#b91c1c' },
  hint: { fontSize: 14, color: '#6b7280' },
});
