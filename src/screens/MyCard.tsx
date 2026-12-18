import React, { useState } from 'react';
import { Alert, Modal, ScrollView, Text, TextInput, View } from 'react-native';
import { Btn, Card, H2, Label, Pill, Row, TapCard, s } from '../components/ui';
import { money } from '../data';
import { useStore } from '../store';
import { C } from '../theme';

const mask = (n: string) => `FMB •••• ${n.replace(/\D/g, '').slice(-4)}`;

export default function MyCard({ navigation }: any) {
  const { card, balance, tx, linkCard } = useStore();
  const [open, setOpen] = useState(false);
  const [num, setNum] = useState('');
  const save = () => {
    const d = num.replace(/\D/g, '');
    if (d.length !== 10) { Alert.alert('Check the number', 'Type the 10-digit number printed on the back of your card.'); return; }
    linkCard(`FMB ${d.slice(0, 4)} ${d.slice(4)}`); setOpen(false); setNum('');
  };
  return (
    <ScrollView contentContainerStyle={s.screen}>
      {card ? <TapCard number={mask(card)} /> : <TapCard number="" label="NO CARD LINKED" />}
      <Card>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <View><Label>Balance</Label><Text style={s.big}>{money(balance)}</Text><Text style={s.muted}>≈ {Math.floor(balance / 0.78)} rides at $0.78</Text></View>
          <Pill text="Active" />
        </View>
      </Card>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Btn title="+ Top up" style={{ flex: 1 }} onPress={() => navigation.navigate('TopUp')} />
        <Btn title="Link a card" kind="ghost" style={{ flex: 1 }} onPress={() => setOpen(true)} />
      </View>
      <H2>Recent activity</H2>
      <View style={s.list}>
        {tx.slice(0, 8).map(t => <Row key={t.id} left={t.title} sub={t.when} right={`${t.amount < 0 ? '−' : '+'}$${Math.abs(t.amount).toFixed(2)}`} rightStyle={{ color: t.amount < 0 ? C.danger : C.ok }} />)}
      </View>
      <Btn title="Report lost card" kind="ghost" onPress={() => Alert.alert('Block this card?', 'Your balance stays safe and moves to your new card.', [{ text: 'Cancel', style: 'cancel' }, { text: 'Block card', style: 'destructive', onPress: () => Alert.alert('Card blocked', 'Order a replacement from Buy card.') }])} />

      <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' }}>
          <View style={{ backgroundColor: C.bg, borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, paddingBottom: 36 }}>
            <Text style={{ fontSize: 20, fontWeight: '900', marginBottom: 6 }}>Link your tap card</Text>
            <Text style={[s.muted, { marginBottom: 12 }]}>Type the 10-digit number printed on the back of your Famba card.</Text>
            <TextInput value={num} onChangeText={setNum} keyboardType="number-pad" maxLength={12} placeholder="0000 000000" autoFocus
              style={{ backgroundColor: C.white, borderWidth: 2, borderColor: C.line, borderRadius: 12, padding: 14, fontSize: 18, letterSpacing: 2, marginBottom: 12 }} />
            <Btn title="Link card" onPress={save} />
            <Btn title="Cancel" kind="ghost" style={{ marginTop: 10 }} onPress={() => setOpen(false)} />
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}
