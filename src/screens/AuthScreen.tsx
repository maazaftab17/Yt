import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import LoginScreen from './LoginScreen';
import SignupScreen from './SignupScreen';
import HomeScreen from './HomeScreen';
import styles from './authStyles';
import { LocalUser } from '../services/auth';

type AuthMode = 'login' | 'signup';

export default function AuthScreen(): React.JSX.Element {
  const [authMode, setAuthMode] = React.useState<AuthMode>('login');
  const [user, setUser] = React.useState<LocalUser | null>(null);

  if (user) {
    return <HomeScreen user={user} onLogout={() => setUser(null)} />;
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.safeArea}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.content}>
          <View style={styles.brand}>
            <View style={styles.brandMark}>
              <Text style={styles.brandMarkText}>T</Text>
            </View>
            <Text style={styles.brandName}>task</Text>
          </View>

          <View style={styles.authTabs}>
            <Pressable
              accessibilityRole="button"
              onPress={() => setAuthMode('login')}
              style={[
                styles.authTab,
                authMode === 'login' && styles.authTabActive,
              ]}
              testID="login-tab"
            >
              <Text
                style={[
                  styles.authTabText,
                  authMode === 'login' && styles.authTabTextActive,
                ]}
              >
                Login
              </Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={() => setAuthMode('signup')}
              style={[
                styles.authTab,
                authMode === 'signup' && styles.authTabActive,
              ]}
              testID="signup-tab"
            >
              <Text
                style={[
                  styles.authTabText,
                  authMode === 'signup' && styles.authTabTextActive,
                ]}
              >
                Sign up
              </Text>
            </Pressable>
          </View>

          {authMode === 'login' ? (
            <LoginScreen onAuthenticated={setUser} />
          ) : (
            <SignupScreen />
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
