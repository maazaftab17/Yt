import React from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { isValidEmail, isValidPassword } from '../utils/validation';
import { LocalUser, loginLocally } from '../services/auth';
import styles from './authStyles';

interface LoginScreenProps {
  onAuthenticated: (user: LocalUser) => void;
}

export default function LoginScreen({
  onAuthenticated,
}: LoginScreenProps): React.JSX.Element {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [isPasswordVisible, setIsPasswordVisible] = React.useState(false);
  const [emailError, setEmailError] = React.useState('');
  const [passwordError, setPasswordError] = React.useState('');
  const [message, setMessage] = React.useState('');
  const [isMessageError, setIsMessageError] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleSubmit = async () => {
    const nextEmailError = isValidEmail(email)
      ? ''
      : 'Enter a valid email address';
    const nextPasswordError = isValidPassword(password)
      ? ''
      : 'Password must be at least 6 characters';

    setEmailError(nextEmailError);
    setPasswordError(nextPasswordError);
    setMessage('');
    setIsMessageError(false);

    if (nextEmailError || nextPasswordError) {
      return;
    }

    setIsSubmitting(true);
    try {
      const user = await loginLocally(email, password);
      onAuthenticated(user);
    } catch (error) {
      setIsMessageError(true);
      setMessage(
        error instanceof Error
          ? error.message
          : 'Unable to log in. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Text style={styles.title}>Welcome back</Text>
      <Text style={styles.subtitle}>Sign in with your email and password.</Text>

      <View style={styles.form}>
        <Text style={styles.label}>Email</Text>
        <TextInput
          accessibilityLabel="Email"
          autoCapitalize="none"
          autoComplete="email"
          autoCorrect={false}
          keyboardType="email-address"
          onChangeText={value => {
            setEmail(value);
            setEmailError('');
            setMessage('');
            setIsMessageError(false);
          }}
          placeholder="name@example.com"
          placeholderTextColor="#8B8996"
          returnKeyType="next"
          style={[styles.input, emailError ? styles.inputError : null]}
          testID="login-email"
          textContentType="emailAddress"
          value={email}
        />
        {emailError ? (
          <Text style={styles.errorText} testID="login-email-error">
            {emailError}
          </Text>
        ) : null}

        <Text style={[styles.label, styles.passwordLabel]}>Password</Text>
        <View
          style={[
            styles.passwordInput,
            passwordError ? styles.inputError : null,
          ]}
        >
          <TextInput
            accessibilityLabel="Password"
            autoCapitalize="none"
            autoComplete="password"
            onChangeText={value => {
              setPassword(value);
              setPasswordError('');
              setMessage('');
              setIsMessageError(false);
            }}
            placeholder="Enter your password"
            placeholderTextColor="#8B8996"
            returnKeyType="done"
            secureTextEntry={!isPasswordVisible}
            style={styles.passwordTextInput}
            testID="login-password"
            textContentType="password"
            value={password}
          />
          <Pressable
            accessibilityLabel={
              isPasswordVisible ? 'Hide password' : 'Show password'
            }
            accessibilityRole="button"
            onPress={() => setIsPasswordVisible(visible => !visible)}
            style={styles.visibilityButton}
            testID="toggle-password"
          >
            <Text style={styles.visibilityText}>
              {isPasswordVisible ? 'Hide' : 'Show'}
            </Text>
          </Pressable>
        </View>
        {passwordError ? (
          <Text style={styles.errorText} testID="login-password-error">
            {passwordError}
          </Text>
        ) : null}

        <Pressable
          accessibilityRole="button"
          onPress={handleSubmit}
          disabled={isSubmitting}
          style={({ pressed }) => [
            styles.loginButton,
            pressed && styles.loginButtonPressed,
          ]}
          testID="login-submit"
        >
          <Text style={styles.loginButtonText}>
            {isSubmitting ? 'Signing in...' : 'Login'}
          </Text>
        </Pressable>

        {message ? (
          <Text
            style={[
              styles.messageText,
              isMessageError && styles.errorMessageText,
            ]}
            testID="login-message"
          >
            {message}
          </Text>
        ) : null}
      </View>
    </>
  );
}
