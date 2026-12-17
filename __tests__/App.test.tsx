/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';
import ComponentsDemoScreen from '../src/screens/ComponentsDemoScreen';

jest.mock('react-native-safe-area-context', () => {
  const ReactModule = require('react');
  const {View: NativeView} = require('react-native');

  return {
    SafeAreaProvider: ({children}: {children: React.ReactNode}) => children,
    SafeAreaView: ({
      children,
      ...props
    }: React.ComponentProps<typeof NativeView>) =>
      ReactModule.createElement(NativeView, props, children),
  };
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
  expect(tree.findByProps({testID: 'demo-view'})).toBeTruthy();
  expect(tree.findByProps({testID: 'demo-text'})).toBeTruthy();
  expect(tree.findByProps({testID: 'demo-image'})).toBeTruthy();
  expect(tree.findByProps({testID: 'demo-text-input'})).toBeTruthy();
  expect(tree.findByProps({testID: 'demo-pressable'})).toBeTruthy();
  expect(tree.findByProps({testID: 'demo-scroll-view'})).toBeTruthy();
  expect(tree.findByProps({testID: 'demo-flat-list'})).toBeTruthy();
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
  expect(tree.findByProps({testID: 'login-email'})).toBeTruthy();
  expect(tree.findByProps({testID: 'login-submit'})).toBeTruthy();
  expect(
    tree.findByProps({testID: 'login-password'}).props.secureTextEntry,
  ).toBe(true);

  await ReactTestRenderer.act(() => {
    tree.findByProps({testID: 'toggle-password'}).props.onPress();
  });
  expect(
    tree.findByProps({testID: 'login-password'}).props.secureTextEntry,
  ).toBe(false);
});

test('shows validation errors and accepts valid-looking credentials', async () => {
  const renderer = await renderApp();
  const tree = renderer.root;

  await ReactTestRenderer.act(() => {
    tree.findByProps({testID: 'login-submit'}).props.onPress();
  });
  expect(tree.findByProps({testID: 'login-email-error'})).toBeTruthy();
  expect(tree.findByProps({testID: 'login-password-error'})).toBeTruthy();

  await ReactTestRenderer.act(() => {
    tree
      .findByProps({testID: 'login-email'})
      .props.onChangeText('user@example.com');
    tree.findByProps({testID: 'login-password'}).props.onChangeText('secure1');
  });
  await ReactTestRenderer.act(() => {
    tree.findByProps({testID: 'login-submit'}).props.onPress();
  });

  expect(tree.findByProps({testID: 'login-message'})).toBeTruthy();
  expect(tree.findAllByProps({testID: 'login-email-error'})).toHaveLength(0);
  expect(tree.findAllByProps({testID: 'login-password-error'})).toHaveLength(0);
});
