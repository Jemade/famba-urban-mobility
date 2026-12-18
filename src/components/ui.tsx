import React from 'react';
import { Pressable, StyleSheet, Text, View, ViewStyle, ActivityIndicator, TextStyle } from 'react-native';
import Svg, { Defs, Pattern, Polygon, Rect, Path, Circle, Text as SvgText } from 'react-native-svg';
import { C, R } from '../theme';

export function Mark({ size = 36 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Polygon points="18,0 100,0 82,100 0,100" fill={C.yellow} />
      <Path d="M36 22 H78 L74 38 H52 L50 46 H70 L66 62 H46 L42 80 H24 Z" fill={C.black} />
    </Svg>
  );
}

export function Wordmark({ dark = false, size = 22 }: { dark?: boolean; size?: number }) {
  return (
    <View>
      <Text style={{ fontSize: size, fontWeight: '900', fontStyle: 'italic', letterSpacing: size * 0.08, color: dark ? C.black : C.white }}>FAMBA</Text>
      <Text style={{ fontSize: size * 0.4, fontWeight: '800', letterSpacing: size * 0.13, color: dark ? C.muted : C.yellow, marginTop: 1 }}>URBAN MOBILITY</Text>
    </View>
  );
}

export function Logo({ dark = false, size = 22 }: { dark?: boolean; size?: number }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
      <Mark size={size * 1.6} />
      <Wordmark dark={dark} size={size} />
    </View>
  );
}

export function Stripe({ height = 8 }: { height?: number }) {
  return (
    <Svg width="100%" height={height}>
      <Defs>
        <Pattern id="s" width="28" height={height} patternUnits="userSpaceOnUse" patternTransform="skewX(-35)">
          <Rect width="14" height={height} fill={C.yellow} />
          <Rect x="14" width="14" height={height} fill={C.black} />
        </Pattern>
      </Defs>
      <Rect width="100%" height={height} fill="url(#s)" />
    </Svg>
  );
}

export function Btn({ title, onPress, kind = 'yellow', loading, style, disabled }: { title: string; onPress?: () => void; kind?: 'yellow' | 'dark' | 'ghost'; loading?: boolean; style?: ViewStyle; disabled?: boolean }) {
  const bg = kind === 'yellow' ? C.yellow : kind === 'dark' ? C.black : C.white;
  const fg = kind === 'dark' ? C.yellow : C.black;
  return (
    <Pressable accessibilityRole="button" disabled={disabled || loading} onPress={onPress}
      style={({ pressed }) => [{ backgroundColor: bg, borderRadius: 14, paddingVertical: 15, paddingHorizontal: 14, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8, minHeight: 52, opacity: disabled ? 0.5 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] }, kind === 'ghost' && { borderWidth: 2, borderColor: C.black }, style]}>
      {loading && <ActivityIndicator color={fg} />}
      <Text style={{ color: fg, fontSize: 16, fontWeight: '800' }}>{title}</Text>
    </Pressable>
  );
}

export function Card({ children, style, onPress }: { children: React.ReactNode; style?: ViewStyle; onPress?: () => void }) {
  if (onPress) return <Pressable onPress={onPress} style={({ pressed }) => [s.card, style, pressed && { opacity: 0.85 }]}>{children}</Pressable>;
  return <View style={[s.card, style]}>{children}</View>;
}

export function Label({ children, style }: { children: React.ReactNode; style?: TextStyle }) {
  return <Text style={[s.label, style]}>{children}</Text>;
}
export function H2({ children }: { children: React.ReactNode }) {
  return <Text style={s.h2}>{children}</Text>;
}

export function Pill({ text, tone = 'ok' }: { text: string; tone?: 'ok' | 'warn' | 'yellow' }) {
  const map = { ok: [C.okBg, C.ok], warn: [C.warnBg, C.warn], yellow: [C.yellow, C.black] } as const;
  const [bg, fg] = map[tone];
  return <View style={{ backgroundColor: bg, borderRadius: 99, paddingHorizontal: 10, paddingVertical: 4, alignSelf: 'flex-start' }}><Text style={{ color: fg, fontSize: 12, fontWeight: '800' }}>{tone !== 'yellow' ? '● ' : ''}{text}</Text></View>;
}

export function Option({ title, note, right, selected, onPress }: { title: string; note?: string; right?: string; selected: boolean; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="radio" accessibilityState={{ selected }} onPress={onPress}
      style={[s.opt, selected && { borderColor: C.black, backgroundColor: C.yellowSoft }]}>
      <View style={[s.rad, selected && { borderWidth: 6, borderColor: C.black }]} />
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 15, fontWeight: '800' }}>{title}</Text>
        {note ? <Text style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>{note}</Text> : null}
      </View>
      {right ? <Text style={{ fontWeight: '800', fontSize: 15 }}>{right}</Text> : null}
    </Pressable>
  );
}

export function Chips({ values, value, onChange, format }: { values: number[]; value: number; onChange: (v: number) => void; format: (v: number) => string }) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 4 }}>
      {values.map(v => (
        <Pressable key={v} onPress={() => onChange(v)} accessibilityRole="radio" accessibilityState={{ selected: v === value }}
          style={[s.chip, v === value && { borderColor: C.black, backgroundColor: C.yellow }]}>
          <Text style={{ fontSize: 16, fontWeight: '800' }}>{format(v)}</Text>
        </Pressable>
      ))}
    </View>
  );
}

export function Row({ left, right, sub, rightStyle }: { left: string; right?: string; sub?: string; rightStyle?: TextStyle }) {
  return (
    <View style={s.row}>
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 15 }}>{left}</Text>
        {sub ? <Text style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>{sub}</Text> : null}
      </View>
      {right ? <Text style={[{ fontSize: 15, fontWeight: '700' }, rightStyle]}>{right}</Text> : null}
    </View>
  );
}

export function TapCard({ number, label }: { number: string; label?: string }) {
  return (
    <View style={s.tap}>
      <Svg style={StyleSheet.absoluteFill} viewBox="0 0 320 202" preserveAspectRatio="none">
        <Rect width="320" height="202" fill={C.white} />
        <Polygon points="0,160 320,110 320,202 0,202" fill={C.yellow} />
        <Rect y="180" width="320" height="22" fill={C.black} />
      </Svg>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Wordmark dark size={20} />
        <Text style={{ fontSize: 18, fontWeight: '900', letterSpacing: -2 }}>))))</Text>
      </View>
      <View style={{ flex: 1 }} />
      <Text style={{ fontFamily: 'monospace', fontSize: 15, fontWeight: '800', letterSpacing: 2, marginBottom: 28 }}>{label ?? number}</Text>
    </View>
  );
}

export function Bus() {
  return (
    <Svg width="100%" height={120} viewBox="0 0 360 120">
      <Rect x="8" y="18" width="330" height="80" rx="14" fill={C.yellow} />
      <Path d="M8 70 L338 50 L338 98 L22 98 Q8 98 8 84Z" fill={C.black} />
      <Rect x="22" y="28" width="230" height="28" rx="4" fill={C.black2} />
      <Rect x="264" y="28" width="62" height="56" rx="6" fill={C.black2} />
      <SvgText x="120" y="86" fontWeight="900" fontStyle="italic" fontSize="20" fill={C.yellow} letterSpacing="3">FAMBA</SvgText>
      <Circle cx="80" cy="100" r="14" fill="#222" /><Circle cx="80" cy="100" r="6" fill="#999" />
      <Circle cx="270" cy="100" r="14" fill="#222" /><Circle cx="270" cy="100" r="6" fill="#999" />
    </Svg>
  );
}

export function DemoBanner() {
  return <View style={{ backgroundColor: C.yellow, paddingVertical: 3 }}><Text style={{ textAlign: 'center', fontSize: 10, fontWeight: '800', color: C.black }}>DEVHUNT CONCEPT · NOT AN OFFICIAL FAMBA APP · DEMO DATA</Text></View>;
}

export const s = StyleSheet.create({
  card: { backgroundColor: C.white, borderRadius: R, padding: 16, marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 3, shadowOffset: { width: 0, height: 1 }, elevation: 1 },
  label: { fontSize: 12, color: C.muted, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.7 },
  h2: { fontSize: 13, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 0.8, marginTop: 14, marginBottom: 8, marginLeft: 2, color: '#333' },
  opt: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: C.white, borderWidth: 2, borderColor: C.line, borderRadius: 14, padding: 14, marginBottom: 10 },
  rad: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: '#999' },
  chip: { width: '31.5%', paddingVertical: 14, borderRadius: 12, borderWidth: 2, borderColor: C.line, backgroundColor: C.white, alignItems: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: '#EEE', gap: 10 },
  list: { backgroundColor: C.white, borderRadius: R, overflow: 'hidden', marginBottom: 12 },
  tap: { aspectRatio: 1.586, borderRadius: 18, overflow: 'hidden', padding: 18, marginBottom: 14, borderWidth: 1, borderColor: '#E5E5E5', backgroundColor: C.white, shadowColor: '#000', shadowOpacity: 0.18, shadowRadius: 15, shadowOffset: { width: 0, height: 8 }, elevation: 6 },
  big: { fontSize: 34, fontWeight: '900', letterSpacing: -0.5 },
  muted: { fontSize: 12, color: C.muted, lineHeight: 17 },
  screen: { padding: 16, paddingBottom: 32 },
});
