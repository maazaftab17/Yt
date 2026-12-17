/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Keychain from 'react-native-keychain';
import App from '../App';
import ComponentsDemoScreen from '../src/screens/ComponentsDemoScreen';

jest.mock('@react-native-async-storage/async-storage', () => {
  const values = new Map<string, string>();

  return {
    __esModule: true,
    default: {
      getItem: jest.fn(async (key: string) => values.get(key) ?? null),
      setItem: jest.fn(async (key: string, value: string) => {
        values.set(key, value);
      }),
      removeItem: jest.fn(async (key: string) => {
        values.delete(key);
      }),
      clear: jest.fn(async () => values.clear()),
    },
  };
});

jest.mock('react-native-keychain', () => {
  const credentials = new Map<string, { username: string; password: string }>();

  return {
    setGenericPassword: jest.fn(
      async (
        username: string,
        password: string,
        options: { service: string },
      ) => {
        credentials.set(options.service, { username, password });
        return { service: options.service, storage: 'mock' };
      },
    ),
    getGenericPassword: jest.fn(
      async (options: { service: string }) =>
        credentials.get(options.service) ?? false,
    ),
    resetGenericPassword: jest.fn(async (options?: { service?: string }) => {
      if (options?.service) {
        return credentials.delete(options.service);
      }
      credentials.clear();
      return true;
    }),
  };
});

jest.mock('react-native-safe-area-context', () => {
  const ReactModule = require('react');
  const { View: NativeView } = require('react-native');

  return {
    SafeAreaProvider: ({ children }: { children: React.ReactNode }) => children,
    SafeAreaView: ({
      children,
      ...props
    }: React.ComponentProps<typeof NativeView>) =>
      ReactModule.createElement(NativeView, props, children),
  };
});

beforeEach(async () => {
  jest.clearAllMocks();
  await AsyncStorage.clear();
  await Keychain.resetGenericPassword();
});

afterEach(() => {
  jest.restoreAllMocks();
});

test('renders correctly', async () => {
  await ReactTestRenderer.act(() => {
    ReactTestRenderer.create(<App />);
  });
});

test('demonstrates the requested React Native components', async () => {
  let renderer: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(<ComponentsDemoScreen />);
  });

  const tree = renderer!.root;
  expect(tree.findByProps({ testID: 'demo-view' })).toBeTruthy();
  expect(tree.findByProps({ testID: 'demo-text' })).toBeTruthy();
  expect(tree.findByProps({ testID: 'demo-image' })).toBeTruthy();
  expect(tree.findByProps({ testID: 'demo-text-input' })).toBeTruthy();
  expect(tree.findByProps({ testID: 'demo-pressable' })).toBeTruthy();
  expect(tree.findByProps({ testID: 'demo-scroll-view' })).toBeTruthy();
  expect(tree.findByProps({ testID: 'demo-flat-list' })).toBeTruthy();
});

async function renderApp(): Promise<ReactTestRenderer.ReactTestRenderer> {
  let renderer: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(<App />);
  });

  if (!renderer) {
    throw new Error('The app did not render.');
  }
  return renderer;
}

test('renders login fields and toggles password visibility', async () => {
  const renderer = await renderApp();
  const tree = renderer.root;
  expect(tree.findByProps({ testID: 'login-email' })).toBeTruthy();
  expect(tree.findByProps({ testID: 'login-submit' })).toBeTruthy();
  expect(
    tree.findByProps({ testID: 'login-password' }).props.secureTextEntry,
  ).toBe(true);

  await ReactTestRenderer.act(() => {
    tree.findByProps({ testID: 'toggle-password' }).props.onPress();
  });
  expect(
    tree.findByProps({ testID: 'login-password' }).props.secureTextEntry,
  ).toBe(false);
});

test('signup saves an account and successful login opens Home', async () => {
  const renderer = await renderApp();
  const tree = renderer.root;

  await ReactTestRenderer.act(() => {
    tree.findByProps({ testID: 'signup-tab' }).props.onPress();
  });
  await ReactTestRenderer.act(() => {
    tree.findByProps({ testID: 'signup-name' }).props.onChangeText('Test User');
    tree
      .findByProps({ testID: 'signup-email' })
      .props.onChangeText('user@example.com');
    tree
      .findByProps({ testID: 'signup-password' })
      .props.onChangeText('secret1');
    tree
      .findByProps({ testID: 'signup-confirm-password' })
      .props.onChangeText('secret1');
  });
  await ReactTestRenderer.act(async () => {
    await tree.findByProps({ testID: 'signup-submit' }).props.onPress();
  });

  expect(
    JSON.parse((await AsyncStorage.getItem('local_auth_accounts')) as string),
  ).toEqual([{ name: 'Test User', email: 'user@example.com' }]);
  expect(Keychain.setGenericPassword).toHaveBeenCalledWith(
    'user@example.com',
    'secret1',
    { service: 'com.yt.local-auth.user%40example.com' },
  );

  await ReactTestRenderer.act(() => {
    tree.findByProps({ testID: 'login-tab' }).props.onPress();
  });
  await ReactTestRenderer.act(() => {
    tree
      .findByProps({ testID: 'login-email' })
      .props.onChangeText('user@example.com');
    tree
      .findByProps({ testID: 'login-password' })
      .props.onChangeText('wrong-password');
  });
  await ReactTestRenderer.act(async () => {
    await tree.findByProps({ testID: 'login-submit' }).props.onPress();
  });
  expect(tree.findByProps({ testID: 'login-message' }).props.children).toBe(
    'Incorrect email or password.',
  );
  expect(tree.findAllByProps({ testID: 'home-screen' })).toHaveLength(0);

  await ReactTestRenderer.act(() => {
    tree
      .findByProps({ testID: 'login-password' })
      .props.onChangeText('secret1');
  });
  await ReactTestRenderer.act(async () => {
    await tree.findByProps({ testID: 'login-submit' }).props.onPress();
  });

  expect(tree.findByProps({ testID: 'home-screen' })).toBeTruthy();
  expect(tree.findByProps({ testID: 'logout-button' })).toBeTruthy();
});
