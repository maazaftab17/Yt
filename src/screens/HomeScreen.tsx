import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { LocalUser } from '../services/auth';
import styles from './authStyles';

interface HomeScreenProps {
  user: LocalUser;
  onLogout: () => void;
}

export default function HomeScreen({
  user,
  onLogout,
}: HomeScreenProps): React.JSX.Element {
  return (
    <View style={styles.safeArea} testID="home-screen">
      <View style={styles.homeContent}>
        <View style={styles.brand}>
          <View style={styles.brandMark}>
            <Text style={styles.brandMarkText}>T</Text>
          </View>
          <Text style={styles.brandName}>task</Text>
        </View>

        <Text style={styles.title}>Welcome, {user.name}</Text>
        <Text style={styles.subtitle}>{user.email}</Text>

        <Pressable
          accessibilityRole="button"
          onPress={onLogout}
          style={({ pressed }) => [
            styles.loginButton,
            pressed && styles.loginButtonPressed,
          ]}
          testID="logout-button"
        >
          <Text style={styles.loginButtonText}>Log out</Text>
        </Pressable>
      </View>
    </View>
  );
}
