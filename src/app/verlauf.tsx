// Platzhalter, der Verlauf kommt in Schritt 2.
import { StyleSheet, Text, View } from 'react-native';

export default function VerlaufScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Verlauf kommt in Schritt 2.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#ffffff' },
  text: { fontSize: 16, color: '#6b7280' },
});
