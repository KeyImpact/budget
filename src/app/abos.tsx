// Platzhalter, Abos kommen in Schritt 4.
import { StyleSheet, Text, View } from 'react-native';

export default function AbosScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Abos kommen in Schritt 4.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#ffffff' },
  text: { fontSize: 16, color: '#6b7280' },
});
