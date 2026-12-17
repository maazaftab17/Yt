import React from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { createLocalAccount } from '../services/auth';
import { isValidEmail, isValidPassword } from '../utils/validation';
import styles from './authStyles';

export default function SignupScreen(): React.JSX.Element {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [nameError, setNameError] = React.useState('');
  const [emailError, setEmailError] = React.useState('');
  const [passwordError, setPasswordError] = React.useState('');
  const [confirmPasswordError, setConfirmPasswordError] = React.useState('');
  const [message, setMessage] = React.useState('');
  const [isMessageError, setIsMessageError] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleSubmit = async () => {
    const nextNameError = name.trim() ? '' : 'Enter your name';
    const nextEmailError = isValidEmail(email)
      ? ''
      : 'Enter a valid email address';
    const nextPasswordError = isValidPassword(password)
      ? ''
      : 'Password must be at least 6 characters';
    const nextConfirmPasswordError =
      confirmPassword === password ? '' : 'Passwords do not match';

    setNameError(nextNameError);
    setEmailError(nextEmailError);
    setPasswordError(nextPasswordError);
    setConfirmPasswordError(nextConfirmPasswordError);
    setMessage('');
    setIsMessageError(false);

    if (
      nextNameError ||
      nextEmailError ||
      nextPasswordError ||
      nextConfirmPasswordError
    ) {
      return;
    }

    setIsSubmitting(true);
    try {
      await createLocalAccount(name, email, password);
      setMessage('Account saved. You can now log in.');
    } catch (error) {
      setIsMessageError(true);
      setMessage(
        error instanceof Error
          ? error.message
          : 'Unable to create your account. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Text style={styles.title}>Create account</Text>
      <Text style={styles.subtitle}>Create an account to get started.</Text>

      <View style={styles.form}>
        <Text style={styles.label}>Name</Text>
        <TextInput
          accessibilityLabel="Name"
          autoCapitalize="words"
          onChangeText={value => {
            setName(value);
            setNameError('');
            setMessage('');
            setIsMessageError(false);
          }}
          placeholder="Your name"
          placeholderTextColor="#8B8996"
          style={[styles.input, nameError ? styles.inputError : null]}
          testID="signup-name"
          value={name}
        />
        {nameError ? (
          <Text style={styles.errorText} testID="signup-name-error">
            {nameError}
          </Text>
        ) : null}

        <Text style={[styles.label, styles.passwordLabel]}>Email</Text>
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
          style={[styles.input, emailError ? styles.inputError : null]}
          testID="signup-email"
          textContentType="emailAddress"
          value={email}
        />
        {emailError ? (
          <Text style={styles.errorText} testID="signup-email-error">
            {emailError}
          </Text>
        ) : null}

        <Text style={[styles.label, styles.passwordLabel]}>Password</Text>
        <TextInput
          accessibilityLabel="Password"
          autoCapitalize="none"
          onChangeText={value => {
            setPassword(value);
            setPasswordError('');
            setMessage('');
            setIsMessageError(false);
          }}
          placeholder="At least 6 characters"
          placeholderTextColor="#8B8996"
          secureTextEntry
          style={[styles.input, passwordError ? styles.inputError : null]}
          testID="signup-password"
          value={password}
        />
        {passwordError ? (
          <Text style={styles.errorText} testID="signup-password-error">
            {passwordError}
          </Text>
        ) : null}

        <Text style={[styles.label, styles.passwordLabel]}>
          Confirm password
        </Text>
        <TextInput
          accessibilityLabel="Confirm password"
          autoCapitalize="none"
          onChangeText={value => {
            setConfirmPassword(value);
            setConfirmPasswordError('');
            setMessage('');
            setIsMessageError(false);
          }}
          placeholder="Re-enter your password"
          placeholderTextColor="#8B8996"
          secureTextEntry
          style={[
            styles.input,
            confirmPasswordError ? styles.inputError : null,
          ]}
          testID="signup-confirm-password"
          value={confirmPassword}
        />
        {confirmPasswordError ? (
          <Text style={styles.errorText} testID="signup-confirm-password-error">
            {confirmPasswordError}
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
          testID="signup-submit"
        >
          <Text style={styles.loginButtonText}>
            {isSubmitting ? 'Creating account...' : 'Sign up'}
          </Text>
        </Pressable>

        {message ? (
          <Text
            style={[
              styles.messageText,
              isMessageError && styles.errorMessageText,
            ]}
            testID="signup-message"
          >
            {message}
          </Text>
        ) : null}
      </View>
    </>
  );
}
