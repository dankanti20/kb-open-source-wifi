import React, { useState } from 'react';
import { Linking, Pressable, Text, View } from 'react-native';
import { colors, config, Package } from '../config';
import { Alert, Button, Card, Field, Footer, Icon, s } from '../ui';

type Props = { initial: Package; onBack: () => void };

export default function Buy({ initial, onBack }: Props) {
  const [picked, setPicked] = useState<Package>(initial);
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<string | null>(null);
  const online = !!config.buyUrl;

  async function pay() {
    const digits = phone.replace(/[^0-9]/g, '').replace(/^0/, '');
    if (digits.length < 10) { setError('Enter your phone number, e.g. 803 123 4567.'); return; }
    setError(null);
    const url = config.buyUrl
      .replace('{package}', encodeURIComponent(picked.id))
      .replace('{phone}', encodeURIComponent('234' + digits));
    try { await Linking.openURL(url); }
    catch { setError("Couldn't open the payment page. Check your internet connection."); }
  }

  return (
    <>
      <View style={s.brandRow}>
        <Pressable accessibilityRole="button" accessibilityLabel="Back" onPress={onBack} style={s.iconBtn}>
          <Icon name="back" size={20} color={colors.ink} />
        </Pressable>
        <Text style={[s.brandName, { fontSize: 17 }]}>{config.brandName}</Text>
      </View>

      <View style={{ gap: 6 }}>
        <Text style={[s.h1, { fontSize: 26 }]}>Buy a package</Text>
        <Text style={s.p}>Pick a plan, pay with mobile money, and type the code you receive on the first screen.</Text>
      </View>

      <View style={{ gap: 8 }}>
        <Text style={s.label}>1. Choose a plan</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {config.packages.map((p) => {
            const on = p.id === picked.id;
            return (
              <Pressable
                key={p.id}
                accessibilityRole="radio"
                accessibilityState={{ selected: on }}
                onPress={() => setPicked(p)}
                style={{ width: '48.5%', minHeight: 64, borderRadius: 12, paddingVertical: 10, paddingHorizontal: 12, backgroundColor: colors.card, borderWidth: on ? 2 : 1, borderColor: on ? colors.accent : colors.line, gap: 2 }}
              >
                <Text style={{ fontSize: 13, fontWeight: '600', color: colors.ink }}>{p.name}</Text>
                <Text style={{ fontSize: 18, fontWeight: '700', color: colors.ink }}>{p.price}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      {online ? (
        <Field label="2. Your phone number (+234)" value={phone} onChangeText={setPhone} placeholder="803 123 4567" keyboardType="phone-pad" style={{ letterSpacing: 0, fontSize: 16 }} />
      ) : null}

      <Card style={{ padding: 16, gap: 10 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={s.p}>Plan</Text><Text style={{ fontWeight: '600', color: colors.ink }}>{picked.name}</Text>
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={s.p}>Speed</Text><Text style={{ fontWeight: '600', color: colors.ink }}>10 Mbps · Unlimited</Text>
        </View>
        <View style={{ height: 1, backgroundColor: colors.line }} />
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <Text style={{ fontSize: 15, fontWeight: '600', color: colors.ink }}>Total</Text>
          <Text style={{ fontSize: 24, fontWeight: '700', color: colors.ink }}>{picked.price}</Text>
        </View>
      </Card>

      {error && <Alert text={error} />}

      {online ? (
        <Button title={`Pay ${picked.price}`} kind="accent" icon="lock" onPress={pay} />
      ) : (
        <Card style={{ padding: 16, gap: 8 }}>
          <Text style={{ fontWeight: '600', fontSize: 15, color: colors.ink }}>Online payment is coming soon</Text>
          <Text style={s.p}>For now, buy a {picked.name} voucher from any of our agents or call {config.supportPhone}.</Text>
        </Card>
      )}

      <Footer />
    </>
  );
}
