import React from 'react';
import { ActivityIndicator, Linking, Pressable, StyleSheet, Text, TextInput, TextInputProps, View, ViewStyle } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { colors, config } from './config';

type IconName = 'wifi' | 'arrow' | 'back' | 'check' | 'lock' | 'phone' | 'gear';

export function Icon({ name, size = 20, color = '#fff', width = 2 }: { name: IconName; size?: number; color?: string; width?: number }) {
  const p = { stroke: color, strokeWidth: width, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none' };
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {name === 'wifi' && (
        <>
          <Path d="M2 8.5a15 15 0 0 1 20 0" {...p} />
          <Path d="M5 12a10 10 0 0 1 14 0" {...p} />
          <Path d="M8.5 15.5a5 5 0 0 1 7 0" {...p} />
          <Circle cx={12} cy={19} r={1} {...p} />
        </>
      )}
      {name === 'arrow' && (<><Path d="M5 12h14" {...p} /><Path d="m13 6 6 6-6 6" {...p} /></>)}
      {name === 'back' && (<><Path d="M19 12H5" {...p} /><Path d="m11 18-6-6 6-6" {...p} /></>)}
      {name === 'check' && <Path d="m5 12 5 5 9-10" {...p} />}
      {name === 'lock' && (<><Rect x={3} y={11} width={18} height={10} rx={2} {...p} /><Path d="M7 11V7a5 5 0 0 1 10 0v4" {...p} /></>)}
      {name === 'phone' && <Path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" {...p} />}
      {name === 'gear' && (<><Circle cx={12} cy={12} r={3} {...p} /><Path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" {...p} /></>)}
    </Svg>
  );
}

export function Card({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[s.card, style]}>{children}</View>;
}

type BtnKind = 'dark' | 'accent' | 'light';
export function Button({ title, onPress, kind = 'dark', icon, busy, disabled }: { title: string; onPress: () => void; kind?: BtnKind; icon?: IconName; busy?: boolean; disabled?: boolean }) {
  const bg = kind === 'dark' ? colors.ink : kind === 'accent' ? colors.accent : colors.card;
  const fg = kind === 'light' ? colors.ink : '#fff';
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={busy || disabled}
      style={({ pressed }) => [s.btn, { backgroundColor: bg, opacity: pressed || disabled ? 0.8 : 1 }, kind === 'light' && s.btnLight]}
    >
      {busy ? <ActivityIndicator color={fg} /> : (
        <>
          {icon === 'lock' && <Icon name="lock" size={18} color={fg} />}
          <Text style={[s.btnText, { color: fg }]}>{title}</Text>
          {icon && icon !== 'lock' && <Icon name={icon} size={18} color={fg} />}
        </>
      )}
    </Pressable>
  );
}

export function Field(props: TextInputProps & { label: string }) {
  const { label, style, ...rest } = props;
  return (
    <View style={{ gap: 8 }}>
      <Text style={s.label}>{label}</Text>
      <TextInput placeholderTextColor="#8A8F98" style={[s.input, style]} {...rest} />
    </View>
  );
}

export function Alert({ text }: { text: string }) {
  return <View style={s.alert} accessibilityRole="alert"><Text style={s.alertText}>{text}</Text></View>;
}

export function Footer() {
  const digits = config.supportPhone.replace(/[^0-9+]/g, '');
  const canCall = digits.length > 5;
  return (
    <View style={s.foot}>
      <Pressable disabled={!canCall} onPress={() => Linking.openURL('tel:' + digits)} style={{ flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 32 }}>
        <Icon name="phone" size={16} color={colors.muted} />
        <Text style={s.footText}>Need help? Call <Text style={canCall ? { color: colors.accentDark, fontWeight: '600' } : undefined}>{config.supportPhone}</Text></Text>
      </Pressable>
      <Text style={s.footText}>© {config.brandName}</Text>
    </View>
  );
}

export const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.ground },
  scroll: { padding: 20, paddingTop: 16, gap: 20, flexGrow: 1 },
  card: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.line, borderRadius: 18, padding: 20, gap: 14 },
  h1: { fontSize: 24, lineHeight: 29, fontWeight: '700', color: colors.ink },
  h2: { fontSize: 18, fontWeight: '700', color: colors.ink },
  p: { fontSize: 14, lineHeight: 20, color: colors.muted },
  small: { fontSize: 12, lineHeight: 17, color: colors.muted },
  label: { fontSize: 13, fontWeight: '600', color: colors.ink },
  input: { height: 52, borderWidth: 1.5, borderColor: colors.field, borderRadius: 12, paddingHorizontal: 16, fontSize: 18, letterSpacing: 1.2, backgroundColor: colors.fieldBg, color: colors.ink },
  btn: { height: 52, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  btnLight: { borderWidth: 1, borderColor: colors.field },
  btnText: { fontSize: 16, fontWeight: '600' },
  alert: { backgroundColor: colors.errorSoft, borderRadius: 12, paddingVertical: 12, paddingHorizontal: 14 },
  alertText: { color: colors.error, fontSize: 14, lineHeight: 20 },
  foot: { marginTop: 'auto', borderTopWidth: 1, borderTopColor: colors.line, paddingTop: 14, gap: 4 },
  footText: { fontSize: 13, color: colors.muted },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  logo: { width: 44, height: 44, borderRadius: 12, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' },
  brandName: { fontSize: 20, fontWeight: '700', color: colors.ink, letterSpacing: -0.2 },
  iconBtn: { width: 44, height: 44, borderRadius: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.line, alignItems: 'center', justifyContent: 'center' },
});
