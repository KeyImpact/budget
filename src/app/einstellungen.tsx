// Einstellungen. In Schritt 1 zeigt dieser Screen die Standard-Kategorien aus der Datenbank.
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useCategories } from '../db/use-categories.ts';

const KIND_LABEL = { expense: 'Ausgabe', income: 'Einnahme', transfer: 'Umbuchung' } as const;

export default function EinstellungenScreen() {
  const { categories, error, loading } = useCategories();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Kategorien</Text>
      {loading && <Text style={styles.hint}>Lade …</Text>}
      {error && <Text style={styles.error}>Fehler: {error}</Text>}
      {categories.map((c) => (
        <View key={c.key} style={styles.row}>
          <Text style={styles.name}>{c.name}</Text>
          <Text style={styles.kind}>{KIND_LABEL[c.kind]}</Text>
        </View>
      ))}
      <Text style={styles.hint}>Bearbeiten und Ausblenden kommt in einem späteren Schritt.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 8, backgroundColor: '#ffffff' },
  heading: { fontSize: 20, fontWeight: '600', color: '#111827', marginBottom: 4 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  name: { fontSize: 16, color: '#111827' },
  kind: { fontSize: 14, color: '#6b7280' },
  error: { fontSize: 16, color: '#b91c1c' },
  hint: { fontSize: 14, color: '#6b7280', marginTop: 12 },
});
