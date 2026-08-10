import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth } from '../context/AuthContext';

export default function SettingsScreen() {
  const { user, signOut } = useAuth();
  const [signingOut, setSigningOut] = useState(false);

  const handleSignOut = async () => {
    setSigningOut(true);

    try {
      const { error } = await signOut();

      if (error) {
        Alert.alert('Sign-out failed', error.message);
      }
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.description}>
          Manage your OffGrid account and preferences.
        </Text>

        <View style={styles.accountCard}>
          <Text style={styles.label}>SIGNED IN AS</Text>
          <Text selectable style={styles.email}>
            {user?.email ?? 'No email available'}
          </Text>
        </View>

        <Pressable
          accessibilityRole="button"
          disabled={signingOut}
          onPress={() => void handleSignOut()}
          style={({ pressed }) => [
            styles.signOutButton,
            pressed && styles.buttonPressed,
            signingOut && styles.buttonDisabled,
          ]}
        >
          {signingOut ? (
            <ActivityIndicator color="#173E32" />
          ) : (
            <Text style={styles.signOutText}>Sign Out</Text>
          )}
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
    marginTop: 8,
    color: '#66736D',
    fontSize: 15,
    lineHeight: 22,
  },
  accountCard: {
    marginTop: 28,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E0E7E2',
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
  },
  label: {
    marginBottom: 7,
    color: '#7A857F',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  email: {
    color: '#1D2A25',
    fontSize: 16,
    fontWeight: '600',
  },
  signOutButton: {
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
    borderWidth: 1,
    borderColor: '#B9C9C0',
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
  },
  signOutText: {
    color: '#173E32',
    fontSize: 15,
    fontWeight: '700',
  },
  buttonPressed: {
    opacity: 0.84,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
});