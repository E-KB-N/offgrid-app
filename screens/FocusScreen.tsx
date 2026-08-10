import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function FocusScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.eyebrow}>READY WHEN YOU ARE</Text>
        <Text style={styles.title}>Start a focus session</Text>
        <Text style={styles.description}>
          Choose Impulse, Scheduled, or Randomizer mode to put distractions out
          of reach.
        </Text>

        <Pressable
          accessibilityRole="button"
          onPress={() => {}}
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.primaryButtonText}>Set Up a Lock</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F6F4',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingBottom: 48,
  },
  eyebrow: {
    marginBottom: 10,
    color: '#216B54',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.6,
  },
  title: {
    color: '#14221D',
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: -0.7,
  },
  description: {
    maxWidth: 420,
    marginTop: 12,
    color: '#66736D',
    fontSize: 16,
    lineHeight: 24,
  },
  primaryButton: {
    minHeight: 54,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 32,
    borderRadius: 14,
    backgroundColor: '#173E32',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  buttonPressed: {
    opacity: 0.86,
  },
});