// Platzhalter, das Buchungsformular kommt in Schritt 2.
import { StyleSheet, Text, View } from 'react-native';

export default function ErfassenScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Erfassen kommt in Schritt 2.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#ffffff' },
  text: { fontSize: 16, color: '#6b7280' },
});
