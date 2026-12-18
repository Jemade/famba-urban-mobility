import React, { useState } from 'react';
import { Alert, ScrollView, Text, TextInput } from 'react-native';
import { Btn, Card, Chips, H2, Label, Option, TapCard, s } from '../components/ui';
import { CARD_TYPES, COLLECTION_POINTS, money } from '../data';
import { C } from '../theme';

export default function BuyCard({ navigation }: any) {
  const [type, setType] = useState<string>('standard');
  const [start, setStart] = useState(5);
  const [point, setPoint] = useState(COLLECTION_POINTS[0].id);
  const [stu, setStu] = useState('');
  const t = CARD_TYPES.find(x => x.id === type)!;
  const p = COLLECTION_POINTS.find(x => x.id === point)!;
  const next = () => {
    if (type === 'student' && !stu.trim()) { Alert.alert('Student number needed', 'Enter your student number. Bring your student ID when you collect the card.'); return; }
    navigation.navigate('Review', {
      kind: 'order', total: t.price + start,
      lines: [[t.name, money(t.price)], ['Starting balance', money(start)], ['Collect at', p.name]],
      order: { type: t.name, point: p.name, hours: p.hours, student: type === 'student' },
    });
  };
  return (
    <ScrollView contentContainerStyle={s.screen} keyboardShouldPersistTaps="handled">
      <TapCard number="" label="NEW CARD" />
      <H2>Card type</H2>
      {CARD_TYPES.map(c => <Option key={c.id} title={c.name} note={c.note} right={money(c.price)} selected={type === c.id} onPress={() => setType(c.id)} />)}
      {type === 'student' && (
        <Card>
          <Label>Student number</Label>
          <TextInput value={stu} onChangeText={setStu} placeholder="e.g. H230145X" autoCapitalize="characters"
            style={{ borderWidth: 2, borderColor: C.line, borderRadius: 12, padding: 14, fontSize: 16, marginTop: 6 }} />
        </Card>
      )}
      <H2>Starting balance</H2>
      <Chips values={[0, 5, 10]} value={start} onChange={setStart} format={v => `$${v}`} />
      <H2>Collect at</H2>
      {COLLECTION_POINTS.map(c => <Option key={c.id} title={c.name} note={c.hours} selected={point === c.id} onPress={() => setPoint(c.id)} />)}
      <Text style={[s.muted, { marginBottom: 12 }]}>Pay now from home. We'll send a collection code, and your card will be ready from the next working day.</Text>
      <Btn title={`Continue · ${money(t.price + start)}`} onPress={next} />
    </ScrollView>
  );
}
