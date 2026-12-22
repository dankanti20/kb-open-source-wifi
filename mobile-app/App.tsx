import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from 'expo-status-bar';
import React, { useCallback, useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, RefreshControl, ScrollView } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { config, Package } from './src/config';
import { getStatus, login, logout, Status } from './src/hotspot';
import Buy from './src/screens/Buy';
import Connected from './src/screens/Connected';
import Home from './src/screens/Home';
import Settings, { AppSettings } from './src/screens/Settings';
import { s } from './src/ui';

type Screen = 'home' | 'buy' | 'connected' | 'settings';

const KEY_SETTINGS = 'kb.settings';
const KEY_CODE = 'kb.lastCode';
const defaults: AppSettings = { hotspotUrl: config.defaultHotspotUrl, passwordMode: config.voucherPassword };

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [settings, setSettings] = useState<AppSettings>(defaults);
  const [status, setStatus] = useState<Status>({ loggedIn: false });
  const [pkg, setPkg] = useState<Package>(config.packages[0]);
  const [lastCode, setLastCode] = useState('');
  const [ready, setReady] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const check = useCallback(async (base: string) => {
    try {
      const st = await getStatus(base);
      setStatus(st);
      setScreen((cur) => (st.loggedIn ? 'connected' : cur === 'connected' ? 'home' : cur));
    } catch {
      // Not on the hotspot WiFi, or the router can't be reached: stay where we are.
    }
  }, []);

  useEffect(() => {
    (async () => {
      let st = defaults;
      try {
        const raw = await AsyncStorage.getItem(KEY_SETTINGS);
        if (raw) st = { ...defaults, ...JSON.parse(raw) };
        setLastCode((await AsyncStorage.getItem(KEY_CODE)) || '');
      } catch {}
      setSettings(st);
      setReady(true);
      check(st.hotspotUrl);
    })();
  }, [check]);

  async function connect(code: string) {
    const st = await login(settings.hotspotUrl, code, settings.passwordMode);
    try { await AsyncStorage.setItem(KEY_CODE, code.trim()); } catch {}
    setLastCode(code.trim());
    setStatus(st);
    setScreen('connected');
  }

  async function saveSettings(v: AppSettings) {
    setSettings(v);
    try { await AsyncStorage.setItem(KEY_SETTINGS, JSON.stringify(v)); } catch {}
    setScreen(status.loggedIn ? 'connected' : 'home');
    check(v.hotspotUrl);
  }

  async function onPull() {
    setRefreshing(true);
    await check(settings.hotspotUrl);
    setRefreshing(false);
  }

  if (!ready) return null;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={s.screen} edges={['top', 'bottom']}>
        <StatusBar style="dark" />
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView
            contentContainerStyle={s.scroll}
            keyboardShouldPersistTaps="handled"
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onPull} />}
          >
            {screen === 'home' && (
              <Home
                lastCode={lastCode}
                onConnect={connect}
                onBuy={(p) => { setPkg(p); setScreen('buy'); }}
                onSettings={() => setScreen('settings')}
              />
            )}
            {screen === 'buy' && <Buy initial={pkg} onBack={() => setScreen(status.loggedIn ? 'connected' : 'home')} />}
            {screen === 'connected' && (
              <Connected
                status={status}
                onRefresh={() => check(settings.hotspotUrl)}
                onLogout={async () => {
                  try { await logout(settings.hotspotUrl); } catch {}
                  setStatus({ loggedIn: false });
                  setScreen('home');
                }}
                onBuy={() => setScreen('buy')}
              />
            )}
            {screen === 'settings' && <Settings value={settings} onSave={saveSettings} onBack={() => setScreen(status.loggedIn ? 'connected' : 'home')} />}
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
