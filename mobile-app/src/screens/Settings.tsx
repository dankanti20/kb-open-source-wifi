import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { colors, config } from '../config';
import { Button, Card, Field, Footer, Icon, s } from '../ui';

export type AppSettings = { hotspotUrl: string; passwordMode: 'same' | 'blank' };

type Props = { value: AppSettings; onSave: (v: AppSettings) => void; onBack: () => void };

export default function Settings({ value, onSave, onBack }: Props) {
  const [url, setUrl] = useState(value.hotspotUrl);
  const [mode, setMode] = useState(value.passwordMode);

  const Option = ({ id, title, sub }: { id: 'same' | 'blank'; title: string; sub: string }) => {
    const on = mode === id;
    return (
      <Pressable accessibilityRole="radio" accessibilityState={{ selected: on }} onPress={() => setMode(id)}
        style={{ borderRadius: 12, padding: 12, borderWidth: on ? 2 : 1, borderColor: on ? colors.accent : colors.line, gap: 2, minHeight: 56 }}>
        <Text style={{ fontWeight: '600', color: colors.ink }}>{title}</Text>
        <Text style={s.small}>{sub}</Text>
      </Pressable>
    );
  };

  return (
    <>
      <View style={s.brandRow}>
        <Pressable accessibilityRole="button" accessibilityLabel="Back" onPress={onBack} style={s.iconBtn}>
          <Icon name="back" size={20} color={colors.ink} />
        </Pressable>
        <Text style={[s.brandName, { fontSize: 17 }]}>Settings</Text>
      </View>

      <Card>
        <Field label="Hotspot address" value={url} onChangeText={setUrl} autoCapitalize="none" autoCorrect={false} keyboardType="url" placeholder={config.defaultHotspotUrl} style={{ fontSize: 16, letterSpacing: 0 }} />
        <Text style={s.small}>The router's login address. Ask {config.brandName} if you're not sure.</Text>
      </Card>

      <Card>
        <Text style={s.label}>Voucher password</Text>
        <Option id="same" title="Same as the code" sub="Most vouchers" />
        <Option id="blank" title="No password" sub="Use if 'same' is rejected" />
      </Card>

      <Button title="Save" onPress={() => onSave({ hotspotUrl: url.trim() || config.defaultHotspotUrl, passwordMode: mode })} />
      <Button title="Reset to default" kind="light" onPress={() => { setUrl(config.defaultHotspotUrl); setMode(config.voucherPassword); }} />

      <Footer />
    </>
  );
}
