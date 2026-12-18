import React from 'react';
import { ScrollView, Share, Text, View } from 'react-native';
import { Btn, Card, Label, Row, s } from '../components/ui';
import { money } from '../data';
import { C } from '../theme';

export default function Done({ route, navigation }: any) {
  const p = route.params;
  const order = p.kind === 'order';
  const share = () => Share.share({ message: `Famba ${order ? 'card order' : 'top-up'} receipt\nRef: ${p.ref}\nAmount: ${money(p.total)}\nPaid with: ${p.method}\nDate: ${p.date}${order ? `\nCollect at: ${p.order.point} (${p.order.hours})` : ''}` });
  return (
    <ScrollView contentContainerStyle={s.screen}>
      <View style={{ width: 76, height: 76, borderRadius: 38, backgroundColor: C.yellow, alignItems: 'center', justifyContent: 'center', alignSelf: 'center', marginTop: 8, marginBottom: 12 }}><Text style={{ fontSize: 38, fontWeight: '900' }}>✓</Text></View>
      <Text style={{ fontSize: 24, fontWeight: '900', textAlign: 'center' }}>{order ? 'Order confirmed' : 'Top-up successful'}</Text>
      <Text style={[s.muted, { textAlign: 'center', fontSize: 14, marginTop: 4, marginBottom: 12 }]}>{order ? 'Show this code at the collection point to get your card.' : `${money(p.total)} added. It's on your card next time you tap.`}</Text>
      {order && (
        <>
          <View style={{ backgroundColor: C.black, borderRadius: 14, padding: 16, marginBottom: 12 }}><Text style={{ color: C.yellow, fontSize: 34, fontWeight: '900', letterSpacing: 6, textAlign: 'center', fontFamily: 'monospace' }}>{p.ref}</Text></View>
          <Card><Label>Collect at</Label><Text style={{ fontSize: 16, fontWeight: '900', marginTop: 2 }}>{p.order.point}</Text><Text style={s.muted}>{p.order.hours} · Ready from the next working day{p.order.student ? ' · Bring student ID' : ''}</Text></Card>
        </>
      )}
      <View style={s.list}>
        <Row left="Reference" right={p.ref} />
        <Row left="Paid with" right={p.method} />
        <Row left="Amount" right={money(p.total)} />
        <Row left="Date" right={p.date} />
      </View>
      <Btn title="Share receipt" kind="dark" style={{ marginBottom: 10 }} onPress={share} />
      <Btn title="Back to home" onPress={() => navigation.navigate('Tabs', { screen: 'Home' })} />
    </ScrollView>
  );
}
