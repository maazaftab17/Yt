import React, {useState} from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {isValidEmail, isValidPassword} from '../utils/validation';

function LoginScreen(): React.JSX.Element {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [message, setMessage] = useState('');

  const handleLogin = () => {
    const nextEmailError = isValidEmail(email)
      ? ''
      : 'Enter a valid email address';
    const nextPasswordError = isValidPassword(password)
      ? ''
      : 'Password must be at least 6 characters';

    setEmailError(nextEmailError);
    setPasswordError(nextPasswordError);
    setMessage('');

    if (nextEmailError || nextPasswordError) {
      return;
    }

    setMessage('Your details are valid. Authentication is not connected.');
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled">
          <View style={styles.content}>
            <View style={styles.brand}>
              <View style={styles.brandMark}>
                <Text style={styles.brandMarkText}>T</Text>
              </View>
              <Text style={styles.brandName}>task</Text>
            </View>

            <Text style={styles.title}>Welcome back</Text>
            <Text style={styles.subtitle}>
              Sign in with your email and password.
            </Text>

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

              <Text style={[styles.label, styles.passwordLabel]}>
                Password
              </Text>
              <View
                style={[
                  styles.passwordInput,
                  passwordError ? styles.inputError : null,
                ]}>
                <TextInput
                  accessibilityLabel="Password"
                  autoCapitalize="none"
                  autoComplete="password"
                  onChangeText={value => {
                    setPassword(value);
                    setPasswordError('');
                    setMessage('');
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
                  onPress={() =>
                    setIsPasswordVisible(visible => !visible)
                  }
                  style={styles.visibilityButton}
                  testID="toggle-password">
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
                onPress={handleLogin}
                style={({pressed}) => [
                  styles.loginButton,
                  pressed && styles.loginButtonPressed,
                ]}
                testID="login-submit">
                <Text style={styles.loginButtonText}>Login</Text>
              </Pressable>

              {message ? (
                <Text style={styles.successText} testID="login-message">
                  {message}
                </Text>
              ) : null}
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#F8F7FC',
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 26,
    paddingVertical: 36,
  },
  content: {
    alignSelf: 'center',
    maxWidth: 460,
    width: '100%',
  },
  brand: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    flexDirection: 'row',
    marginBottom: 52,
  },
  brandMark: {
    alignItems: 'center',
    backgroundColor: '#5D40D2',
    borderRadius: 16,
    height: 54,
    justifyContent: 'center',
    width: 54,
  },
  brandMarkText: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '700',
  },
  brandName: {
    color: '#30246C',
    fontSize: 27,
    fontWeight: '800',
    marginLeft: 13,
  },
  title: {
    color: '#17151D',
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginBottom: 7,
  },
  subtitle: {
    color: '#777480',
    fontSize: 15,
    marginBottom: 30,
  },
  form: {
    width: '100%',
  },
  label: {
    color: '#34313D',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderColor: '#D9D7E0',
    borderRadius: 13,
    borderWidth: 1,
    color: '#201D2D',
    fontSize: 16,
    height: 58,
    paddingHorizontal: 16,
  },
  inputError: {
    borderColor: '#B32626',
  },
  passwordLabel: {
    marginTop: 21,
  },
  passwordInput: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: '#D9D7E0',
    borderRadius: 13,
    borderWidth: 1,
    flexDirection: 'row',
    height: 58,
    paddingLeft: 16,
    paddingRight: 13,
  },
  passwordTextInput: {
    color: '#201D2D',
    flex: 1,
    fontSize: 16,
    height: '100%',
  },
  visibilityButton: {
    paddingHorizontal: 7,
    paddingVertical: 8,
  },
  visibilityText: {
    color: '#5D40D2',
    fontSize: 15,
    fontWeight: '700',
  },
  errorText: {
    color: '#B32626',
    fontSize: 12,
    marginTop: 6,
  },
  loginButton: {
    alignItems: 'center',
    backgroundColor: '#5D40D2',
    borderRadius: 14,
    height: 60,
    justifyContent: 'center',
    marginTop: 27,
  },
  loginButtonPressed: {
    backgroundColor: '#4930B5',
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  successText: {
    color: '#26734D',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 14,
    textAlign: 'center',
  },
});

export default LoginScreen;