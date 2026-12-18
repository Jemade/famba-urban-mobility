import React, { useState } from 'react';
import { ScrollView, Text, TextInput, View } from 'react-native';
import { Btn, Card, Chips, H2, Label, Option, s } from '../components/ui';
import { money, PAY_METHODS } from '../data';
import { useStore } from '../store';
import { C } from '../theme';

export default function TopUp({ navigation }: any) {
  const { card, balance } = useStore();
  const [amt, setAmt] = useState(5);
  const [method, setMethod] = useState('ecocash');
  const [phone, setPhone] = useState('');
  const m = PAY_METHODS.find(x => x.id === method)!;
  const valid = !m.phone || /^0?7\d{8}$/.test(phone.replace(/\s/g, ''));
  return (
    <ScrollView contentContainerStyle={s.screen} keyboardShouldPersistTaps="handled">
      <Card>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <View><Label>Topping up</Label><Text style={{ fontWeight: '900', fontSize: 16 }}>{card ? `FMB •••• ${card.slice(-4)}` : 'No card linked'}</Text></View>
          <View style={{ alignItems: 'flex-end' }}><Label>Balance</Label><Text style={{ fontWeight: '900', fontSize: 16 }}>{money(balance)}</Text></View>
        </View>
      </Card>
      <H2>Amount (US$)</H2>
      <Chips values={[2, 5, 10, 15, 20, 30]} value={amt} onChange={setAmt} format={v => `$${v}`} />
      <H2>Pay with</H2>
      {PAY_METHODS.map(p => <Option key={p.id} title={p.name} note={p.note} selected={method === p.id} onPress={() => setMethod(p.id)} />)}
      {m.phone && (
        <Card>
          <Label>{m.name} number</Label>
          <TextInput value={phone} onChangeText={setPhone} keyboardType="phone-pad" placeholder="077 123 4567"
            style={{ borderWidth: 2, borderColor: C.line, borderRadius: 12, padding: 14, fontSize: 16, marginTop: 6 }} />
        </Card>
      )}
      <Btn title={`Continue · ${money(amt)}`} disabled={!valid} onPress={() => navigation.navigate('Review', {
        kind: 'topup', total: amt, method: m.name, phone,
        lines: [['Card', card ? `FMB •••• ${card.slice(-4)}` : '—'], ['Top-up amount', money(amt)], ['Fee', money(0)], ['New balance', money(balance + amt)]],
      })} />
      {!valid && <Text style={[s.muted, { marginTop: 8, textAlign: 'center' }]}>Enter a valid Zimbabwe mobile number.</Text>}
    </ScrollView>
  );
}
