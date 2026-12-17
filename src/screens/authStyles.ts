import { StyleSheet } from 'react-native';

const authStyles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#F1F5F9',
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
  homeContent: {
    alignSelf: 'center',
    justifyContent: 'center',
    maxWidth: 460,
    paddingHorizontal: 26,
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
  authTabs: {
    backgroundColor: '#E8E5F2',
    borderRadius: 12,
    flexDirection: 'row',
    marginBottom: 24,
    padding: 4,
  },
  authTab: {
    alignItems: 'center',
    borderRadius: 9,
    flex: 1,
    paddingVertical: 10,
  },
  authTabActive: {
    backgroundColor: '#FFFFFF',
  },
  authTabText: {
    color: '#777480',
    fontWeight: '600',
  },
  authTabTextActive: {
    color: '#5D40D2',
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
  messageText: {
    color: '#26734D',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 14,
    textAlign: 'center',
  },
  errorMessageText: {
    color: '#B32626',
  },
});

export default authStyles;
