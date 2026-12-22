import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { colors, config, Package } from '../config';
import { Alert, Button, Card, Field, Footer, Icon, s } from '../ui';

type Props = {
  onConnect: (code: string) => Promise<void>;
  onBuy: (p: Package) => void;
  onSettings: () => void;
  lastCode: string;
};

export default function Home({ onConnect, onBuy, onSettings, lastCode }: Props) {
  const [code, setCode] = useState(lastCode);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function connect() {
    if (!code.trim()) { setError('Type your voucher code first.'); return; }
    setBusy(true); setError(null);
    try { await onConnect(code); }
    catch (e) { setError(e instanceof Error ? e.message : String(e)); }
    finally { setBusy(false); }
  }

  return (
    <>
      <View style={[s.brandRow, { justifyContent: 'space-between' }]}>
        <View style={s.brandRow}>
          <View style={s.logo}><Icon name="wifi" size={24} width={2.2} /></View>
          <View style={{ gap: 2 }}>
            <Text style={s.brandName}>{config.brandName}</Text>
            <Text style={{ fontSize: 13, color: colors.muted }}>{config.tagline}</Text>
          </View>
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel="Settings" onPress={onSettings} style={s.iconBtn}>
          <Icon name="gear" size={20} color={colors.ink} />
        </Pressable>
      </View>

      <Card>
        <Text style={s.h1}>Already have a voucher?</Text>
        <Text style={s.p}>Type the code printed on your card or sent to you by SMS.</Text>
        {error && <Alert text={error} />}
        <Field
          label="Voucher code"
          value={code}
          onChangeText={setCode}
          placeholder="e.g. 1df49z"
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="go"
          onSubmitEditing={connect}
        />
        <Button title="Connect" icon="arrow" onPress={connect} busy={busy} />
      </Card>

      <View style={{ gap: 10 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <Text style={s.h2}>Buy a package</Text>
          <Text style={s.small}>All unlimited data</Text>
        </View>
        {config.packages.map((p) => (
          <Pressable
            key={p.id}
            accessibilityRole="button"
            accessibilityLabel={`Buy ${p.name} for ${p.price}`}
            onPress={() => onBuy(p)}
            style={({ pressed }) => ({ backgroundColor: colors.card, borderWidth: 1, borderColor: colors.line, borderRadius: 14, paddingVertical: 12, paddingRight: 12, paddingLeft: 16, minHeight: 64, flexDirection: 'row', alignItems: 'center', gap: 12, opacity: pressed ? 0.85 : 1 })}
          >
            <View style={{ flex: 1, gap: 3 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Text style={{ fontWeight: '600', fontSize: 15, color: colors.ink }}>{p.name}</Text>
                {p.popular && (
                  <Text style={{ fontSize: 11, fontWeight: '600', backgroundColor: colors.tag, color: colors.tagInk, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 999, overflow: 'hidden' }}>Popular</Text>
                )}
              </View>
              <Text style={s.small}>{p.detail}</Text>
            </View>
            <Text style={{ fontWeight: '700', fontSize: 17, color: colors.ink }}>{p.price}</Text>
            <View style={{ height: 36, paddingHorizontal: 14, borderRadius: 10, backgroundColor: colors.accent, justifyContent: 'center' }}>
              <Text style={{ color: '#fff', fontWeight: '600', fontSize: 14 }}>Buy</Text>
            </View>
          </Pressable>
        ))}
        <Text style={s.small}>
          {config.buyUrl ? 'Pay with mobile money or card. Your code arrives instantly by SMS.' : `To buy, visit any of our agents or call ${config.supportPhone}.`}
        </Text>
      </View>

      <Footer />
    </>
  );
}
