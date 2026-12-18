import React, { useState } from 'react';
import { ScrollView, Text, TextInput, View } from 'react-native';
import { Btn, Card, H2, Label, Option, Row, s } from '../components/ui';
import { money, PAY_METHODS } from '../data';
import { useStore } from '../store';
import { C } from '../theme';

export default function Review({ route, navigation }: any) {
  const p = route.params;
  const { topUp, addOrder } = useStore();
  const [method, setMethod] = useState<string>(p.method ?? 'EcoCash');
  const [phone, setPhone] = useState<string>(p.phone ?? '');
  const [busy, setBusy] = useState(false);
  const pay = () => {
    setBusy(true);
    // DEMO: replace with the real payment gateway (e.g. Paynow) once Famba confirms its provider.
    setTimeout(() => {
      const ref = 'FB-' + Math.random().toString(36).slice(2, 6).toUpperCase();
      const date = new Date().toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
      if (p.kind === 'topup') topUp(p.total, method);
      else addOrder({ ref, ...p.order, total: p.total, payMethod: method, date });
      setBusy(false);
      navigation.reset({ index: 1, routes: [{ name: 'Tabs' }, { name: 'Done', params: { ...p, ref, date, method } }] });
    }, 1800);
  };
  const isPhone = PAY_METHODS.find(x => x.name === method)?.phone;
  return (
    <ScrollView contentContainerStyle={s.screen} keyboardShouldPersistTaps="handled">
      <H2>Summary</H2>
      <View style={s.list}>
        {p.lines.map(([l, r]: string[]) => <Row key={l} left={l} right={r} />)}
        <View style={[s.row, { borderBottomWidth: 0 }]}><Text style={{ flex: 1, fontSize: 18, fontWeight: '900' }}>Total</Text><Text style={{ fontSize: 18, fontWeight: '900' }}>{money(p.total)}</Text></View>
      </View>
      {p.kind === 'order' ? (
        <>
          <H2>Pay with</H2>
          {PAY_METHODS.map(m => <Option key={m.id} title={m.name} note={m.note} selected={method === m.name} onPress={() => setMethod(m.name)} />)}
          {isPhone && <Card><Label>{method} number</Label><TextInput value={phone} onChangeText={setPhone} keyboardType="phone-pad" placeholder="077 123 4567" style={{ borderWidth: 2, borderColor: C.line, borderRadius: 12, padding: 14, fontSize: 16, marginTop: 6 }} /></Card>}
        </>
      ) : (
        <Card><Label>Paying with</Label><Text style={{ fontSize: 16, fontWeight: '900', marginTop: 2 }}>{method}</Text>{phone ? <Text style={s.muted}>{phone}</Text> : null}</Card>
      )}
      <Text style={[s.muted, { marginBottom: 12 }]}>{isPhone ? "You'll get a prompt on your phone to approve the payment with your PIN." : "You'll be taken to a secure page to enter your card details."}</Text>
      <Btn title={busy ? 'Waiting for approval…' : `Pay ${money(p.total)}`} loading={busy} disabled={isPhone && !/^0?7\d{8}$/.test(phone.replace(/\s/g, ''))} onPress={pay} />
    </ScrollView>
  );
}
