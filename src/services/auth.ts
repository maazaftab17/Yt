import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Keychain from 'react-native-keychain';

const ACCOUNTS_KEY = 'local_auth_accounts';
const KEYCHAIN_SERVICE_PREFIX = 'com.yt.local-auth.';

export interface LocalUser {
  name: string;
  email: string;
}

function isLocalUser(value: unknown): value is LocalUser {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  return (
    'name' in value &&
    typeof value.name === 'string' &&
    'email' in value &&
    typeof value.email === 'string'
  );
}

async function getAccounts(): Promise<LocalUser[]> {
  const storedAccounts = await AsyncStorage.getItem(ACCOUNTS_KEY);
  if (storedAccounts === null) {
    return [];
  }

  let parsedAccounts: unknown;
  try {
    parsedAccounts = JSON.parse(storedAccounts);
  } catch {
    throw new Error('Saved accounts are corrupted. Clear app data and retry.');
  }

  if (!Array.isArray(parsedAccounts) || !parsedAccounts.every(isLocalUser)) {
    throw new Error('Saved accounts are invalid. Clear app data and retry.');
  }

  return parsedAccounts;
}

function getCredentialService(email: string): string {
  return `${KEYCHAIN_SERVICE_PREFIX}${encodeURIComponent(email)}`;
}

export async function createLocalAccount(
  name: string,
  email: string,
  password: string,
): Promise<void> {
  const normalizedEmail = email.trim().toLowerCase();
  const accounts = await getAccounts();

  if (accounts.some(account => account.email === normalizedEmail)) {
    throw new Error('An account with this email already exists.');
  }

  const user = { name: name.trim(), email: normalizedEmail };
  const service = getCredentialService(normalizedEmail);
  const savedCredentials = await Keychain.setGenericPassword(
    normalizedEmail,
    password,
    { service },
  );

  if (!savedCredentials) {
    throw new Error('Could not securely save the password on this device.');
  }

  try {
    await AsyncStorage.setItem(
      ACCOUNTS_KEY,
      JSON.stringify([...accounts, user]),
    );
  } catch (error) {
    const credentialsRemoved = await Keychain.resetGenericPassword({ service });
    if (!credentialsRemoved) {
      throw new Error(
        'Could not save the account or remove its secure password entry.',
      );
    }
    throw error;
  }
}

export async function loginLocally(
  email: string,
  password: string,
): Promise<LocalUser> {
  const normalizedEmail = email.trim().toLowerCase();
  const accounts = await getAccounts();
  const user = accounts.find(account => account.email === normalizedEmail);

  if (!user) {
    throw new Error('No account found for this email. Please sign up first.');
  }

  const credentials = await Keychain.getGenericPassword({
    service: getCredentialService(normalizedEmail),
  });

  if (
    !credentials ||
    credentials.username !== normalizedEmail ||
    credentials.password !== password
  ) {
    throw new Error('Incorrect email or password.');
  }

  return user;
}
