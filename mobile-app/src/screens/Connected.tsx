import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { colors, config } from '../config';
import { Status } from '../hotspot';
import { Button, Card, Footer, Icon, s } from '../ui';

type Props = { status: Status; onRefresh: () => Promise<void>; onLogout: () => Promise<void>; onBuy: () => void };

function Stat({ label, value }: { label: string; value?: string }) {
  return (
    <View style={{ width: '48.5%', backgroundColor: colors.card, borderWidth: 1, borderColor: colors.line, borderRadius: 14, padding: 14, gap: 4 }}>
      <Text style={s.small}>{label}</Text>
      <Text style={{ fontWeight: '600', fontSize: 15, color: colors.ink }}>{value || '—'}</Text>
    </View>
  );
}

export default function Connected({ status, onRefresh, onLogout, onBuy }: Props) {
  const [busy, setBusy] = useState<'refresh' | 'logout' | null>(null);
  const run = async (k: 'refresh' | 'logout', fn: () => Promise<void>) => {
    setBusy(k);
    try { await fn(); } finally { setBusy(null); }
  };

  return (
    <>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Text style={[s.brandName, { fontSize: 17 }]}>{config.brandName}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: colors.accentSoft, paddingVertical: 6, paddingHorizontal: 10, borderRadius: 999 }}>
          <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.accent }} />
          <Text style={{ fontSize: 13, fontWeight: '600', color: colors.accentDark }}>Online</Text>
        </View>
      </View>

      <View style={{ backgroundColor: colors.accent, borderRadius: 20, paddingVertical: 24, paddingHorizontal: 20, alignItems: 'center', gap: 10 }}>
        <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: 'rgba(255,255,255,0.16)', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="check" size={32} width={2.4} />
        </View>
        <Text style={{ fontSize: 26, fontWeight: '700', color: '#fff' }}>You're connected</Text>
        <Text style={{ fontSize: 14, lineHeight: 20, color: colors.heroText, textAlign: 'center' }}>Enjoy browsing. Open the app any time to check your time.</Text>
      </View>

      <Card>
        <Text style={[s.small, { fontSize: 13 }]}>Time remaining</Text>
        <Text style={{ fontSize: 40, fontWeight: '700', color: colors.ink, letterSpacing: -0.8 }}>{status.timeLeft || 'No limit'}</Text>
        {status.uptime ? <Text style={s.small}>Connected for {status.uptime}</Text> : null}
      </Card>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        <Stat label="Voucher" value={status.username} />
        <Stat label="Downloaded" value={status.bytesOut} />
        <Stat label="Uploaded" value={status.bytesIn} />
        <Stat label="Your IP" value={status.ip} />
      </View>

      <View style={{ gap: 10 }}>
        <Button title="Refresh" onPress={() => run('refresh', onRefresh)} busy={busy === 'refresh'} />
        <Button title="Add more time" kind="accent" onPress={onBuy} />
        <Button title="Log out" kind="light" onPress={() => run('logout', onLogout)} busy={busy === 'logout'} />
      </View>

      <Footer />
    </>
  );
}
