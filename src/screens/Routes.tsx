import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { Card, Pill, s } from '../components/ui';
import { ROUTES } from '../data';
import { C } from '../theme';

export default function Routes({ navigation }: any) {
  return (
    <ScrollView contentContainerStyle={s.screen}>
      {ROUTES.map(r => (
        <Card key={r.id} onPress={() => navigation.navigate('RouteDetail', { id: r.id })}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 16, fontWeight: '900' }}>{r.name}</Text>
            <Text style={{ fontSize: 18, fontWeight: '900' }}>${r.fare.toFixed(2)}</Text>
          </View>
          <Text style={{ fontSize: 13, color: C.muted, marginTop: 4 }}>{r.via} · Hourly from 06:00 · ~{r.minutes} min</Text>
          <View style={{ flexDirection: 'row', gap: 6, marginTop: 10 }}>
            {r.status === 'running' ? <Pill text="Running" /> : <Pill text="Trial times" tone="warn" />}
            <Pill text={`Student $${r.studentFare.toFixed(2)}`} tone="yellow" />
          </View>
        </Card>
      ))}
      <Text style={s.muted}>Fares and frequency come from press reports of the October 2026 pilot and may change. Stops and times are demo data.</Text>
    </ScrollView>
  );
}
