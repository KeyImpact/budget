// Wurzel-Layout: fünf Tabs unten in der App.
import { Tabs } from 'expo-router';

export default function RootLayout() {
  return (
    <Tabs screenOptions={{ headerShown: true }}>
      <Tabs.Screen name="index" options={{ title: 'Übersicht' }} />
      <Tabs.Screen name="erfassen" options={{ title: 'Erfassen' }} />
      <Tabs.Screen name="verlauf" options={{ title: 'Verlauf' }} />
      <Tabs.Screen name="abos" options={{ title: 'Abos' }} />
      <Tabs.Screen name="einstellungen" options={{ title: 'Einstellungen' }} />
    </Tabs>
  );
}
