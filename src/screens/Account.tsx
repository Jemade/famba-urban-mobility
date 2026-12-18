import React from 'react';
import { Alert, Image, Linking, ScrollView, Text, View } from 'react-native';
import { Btn, Card, H2, Label, Row, s } from '../components/ui';
import { money } from '../data';
import { useStore } from '../store';
import { C } from '../theme';

export default function Account() {
  const { user, orders, signOut } = useStore();
  return (
    <ScrollView contentContainerStyle={s.screen}>
      <Card>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          {user?.picture ? <Image source={{ uri: user.picture }} style={{ width: 56, height: 56, borderRadius: 28 }} /> :
            <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: C.yellow, alignItems: 'center', justifyContent: 'center' }}><Text style={{ fontSize: 22, fontWeight: '900' }}>{user?.name?.[0] ?? 'G'}</Text></View>}
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 18, fontWeight: '900' }}>{user?.name}</Text>
            <Text style={s.muted}>{user?.provider === 'google' ? user.email : 'Guest · sign in with Google to keep your card safe'}</Text>
          </View>
        </View>
      </Card>
      <H2>Card orders</H2>
      <View style={s.list}>
        {orders.length ? orders.map(o => <Row key={o.ref} left={`${o.type} · ${o.ref}`} sub={`${o.point} · ${o.date}`} right={money(o.total)} />) : <Row left="No orders yet" sub="Buy a card from the Buy card tab" />}
      </View>
      <H2>Help</H2>
      <View style={s.list}>
        <Row left="Fares & student discount" sub="Adult US$0.78 · Student US$0.50" />
        <Row left="Collection points" sub="Madokero terminus · Harare CBD office" />
      </View>
      <Btn title="Chat with Famba on WhatsApp" kind="dark" style={{ marginBottom: 10 }} onPress={() => Alert.alert('Demo', 'This would open Famba’s WhatsApp support line once they share the number.')} />
      <Btn title="Sign out" kind="ghost" onPress={signOut} />
      <Text style={[s.muted, { textAlign: 'center', marginTop: 16 }]}>Famba passenger app · concept by Devhunt · v1.0.0{'\n'}Not an official Famba app. Prices, stops and times are demo data.</Text>
    </ScrollView>
  );
}
