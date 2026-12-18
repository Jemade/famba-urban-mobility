import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import Svg, { Polygon } from 'react-native-svg';
import { C, R } from '../theme';
import { Bus, Card, Label, Pill, s } from '../components/ui';
import { departures, hh, money } from '../data';
import { useStore } from '../store';

function Tile({ icon, title, sub, onPress }: { icon: string; title: string; sub: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" style={({ pressed }) => ({ flex: 1, backgroundColor: C.white, borderRadius: R, padding: 14, opacity: pressed ? 0.85 : 1 })}>
      <View style={{ width: 38, height: 38, borderRadius: 10, backgroundColor: C.black, alignItems: 'center', justifyContent: 'center' }}><Text style={{ fontSize: 18, color: C.yellow }}>{icon}</Text></View>
      <Text style={{ fontSize: 16, fontWeight: '900', marginTop: 10 }}>{title}</Text>
      <Text style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>{sub}</Text>
    </Pressable>
  );
}

export default function Home({ navigation }: any) {
  const { balance, user } = useStore();
  const [t, setT] = useState(departures());
  useEffect(() => { const i = setInterval(() => setT(departures()), 30000); return () => clearInterval(i); }, []);
  const mins = t.minsToNext;
  const countdown = mins == null ? 'Tomorrow' : mins >= 60 ? `${Math.floor(mins / 60)} h ${mins % 60} min` : `${mins} min`;
  return (
    <ScrollView contentContainerStyle={s.screen}>
      <Text style={{ fontSize: 15, color: C.muted, marginBottom: 10, marginLeft: 2 }}>Mhoro, <Text style={{ color: C.black, fontWeight: '800' }}>{user?.name?.split(' ')[0] ?? 'there'}</Text> 👋</Text>
      <Pressable onPress={() => navigation.navigate('RouteDetail', { id: 'kirkman' })} style={{ backgroundColor: C.black, borderRadius: R, padding: 18, marginBottom: 12, overflow: 'hidden' }}>
        <Svg style={{ position: 'absolute', right: 0, top: 0, bottom: 0 }} width={110} height="200" viewBox="0 0 110 200" preserveAspectRatio="none"><Polygon points="45,0 110,0 110,200 0,200" fill={C.yellow} /></Svg>
        <Label style={{ color: '#BBB' }}>Next bus · Madokero → CBD</Label>
        <Text style={[s.big, { color: C.white }]}>{countdown}</Text>
        <Text style={{ color: C.white, fontSize: 14 }}>{t.next ? <>Departs <Text style={{ fontWeight: '900' }}>{hh(t.next)}</Text> · via Kirkman</> : 'First bus 06:00 tomorrow'}</Text>
        <View style={{ marginTop: 10 }}><Pill text="On schedule" /></View>
      </Pressable>
      <View style={{ flexDirection: 'row', gap: 10, marginBottom: 10 }}>
        <Tile icon="▭" title={money(balance)} sub="Tap card balance" onPress={() => navigation.navigate('Card')} />
        <Tile icon="+" title="Top up" sub="EcoCash · OneMoney · card" onPress={() => navigation.navigate('TopUp')} />
      </View>
      <View style={{ flexDirection: 'row', gap: 10, marginBottom: 12 }}>
        <Tile icon="★" title="Buy a card" sub="Order from home" onPress={() => navigation.navigate('BuyCard')} />
        <Tile icon="➜" title="Routes & fares" sub="2 pilot routes" onPress={() => navigation.navigate('Routes')} />
      </View>
      <Card>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 10 }}>
          <View style={{ flex: 1 }}><Label>Service update</Label><Text style={{ fontSize: 14, marginTop: 4 }}>Westgate route departures may shift during the trial period.</Text></View>
          <Pill text="Trial" tone="warn" />
        </View>
      </Card>
      <Bus />
    </ScrollView>
  );
}
