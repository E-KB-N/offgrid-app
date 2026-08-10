import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function StatsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Your focus</Text>
        <Text style={styles.description}>
          Completed sessions, total focus hours, and recent history will appear
          here.
        </Text>

        <View style={styles.emptyCard}>
          <Text style={styles.emptyValue}>0h</Text>
          <Text style={styles.emptyLabel}>Focused so far</Text>
          <View style={styles.divider} />
          <Text style={styles.emptyMessage}>
            Complete your first lock session to begin tracking progress.
          </Text>
        </View>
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
    paddingHorizontal: 24,
    paddingTop: 28,
  },
  title: {
    color: '#14221D',
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  description: {
    maxWidth: 420,
    marginTop: 8,
    color: '#66736D',
    fontSize: 15,
    lineHeight: 22,
  },
  emptyCard: {
    marginTop: 28,
    padding: 22,
    borderWidth: 1,
    borderColor: '#E0E7E2',
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
  },
  emptyValue: {
    color: '#173E32',
    fontSize: 36,
    fontWeight: '800',
  },
  emptyLabel: {
    marginTop: 2,
    color: '#66736D',
    fontSize: 14,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    marginVertical: 20,
    backgroundColor: '#E8ECE9',
  },
  emptyMessage: {
    color: '#66736D',
    fontSize: 14,
    lineHeight: 21,
  },
});