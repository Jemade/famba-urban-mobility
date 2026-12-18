import React, { useLayoutEffect } from 'react';
import { Alert, ScrollView, Text, View } from 'react-native';
import Svg, { Circle, Path, Polyline, Rect, Text as SvgText } from 'react-native-svg';
import { Btn, Card, H2, Label, Pill, s } from '../components/ui';
import { departures, hh, ROUTES } from '../data';
import { C, R } from '../theme';

export default function RouteDetail({ route, navigation }: any) {
  const r = ROUTES.find(x => x.id === route.params?.id) ?? ROUTES[0];
  useLayoutEffect(() => navigation.setOptions({ title: `Madokero → CBD ${r.via.split(',')[0]}` }), [r]);
  const t = departures();
  const pts = [[30, 120], [100, 100], [170, 85], [240, 60], [320, 30]];
  const ptsStr = pts.map(p => p.join(',')).join(' ');
  return (
    <ScrollView contentContainerStyle={s.screen}>
      <View style={{ height: 150, borderRadius: R, overflow: 'hidden', marginBottom: 12 }}>
        <Svg width="100%" height="100%" viewBox="0 0 360 150" preserveAspectRatio="xMidYMid slice">
          <Rect width="360" height="150" fill="#E8E6DF" />
          <Path d="M0 40 L360 90 M60 0 L140 150 M220 0 L260 150" stroke="#FFF" strokeWidth={8} />
          <Polyline points={ptsStr} fill="none" stroke={C.black} strokeWidth={7} strokeLinecap="round" />
          <Polyline points={ptsStr} fill="none" stroke={C.yellow} strokeWidth={3} strokeDasharray="8 6" />
          {pts.map((p, i) => <Circle key={i} cx={p[0]} cy={p[1]} r={i === 0 || i === 4 ? 8 : 5} fill={i === 4 ? C.yellow : C.white} stroke={C.black} strokeWidth={3} />)}
          <SvgText x="14" y="145" fontSize="11" fontWeight="700">Madokero</SvgText>
          <SvgText x="290" y="18" fontSize="11" fontWeight="700">CBD</SvgText>
        </Svg>
      </View>
      <Card>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <View><Label>Next departure</Label><Text style={[s.big, { fontSize: 28 }]}>{t.next ? hh(t.next) : '06:00'}</Text>{!t.next && <Text style={s.muted}>Tomorrow</Text>}</View>
          <View style={{ alignItems: 'flex-end' }}><Label>Fare</Label><Text style={{ fontSize: 20, fontWeight: '900' }}>${r.fare.toFixed(2)}</Text><Text style={s.muted}>Student ${r.studentFare.toFixed(2)}</Text></View>
        </View>
      </Card>
      <H2>Stops</H2>
      <Card>
        {r.stops.map((st, i) => {
          const last = i === r.stops.length - 1;
          return (
            <View key={st.name} style={{ flexDirection: 'row', gap: 12 }}>
              <View style={{ alignItems: 'center', width: 18 }}>
                <View style={{ width: 16, height: 16, borderRadius: 8, borderWidth: 3, borderColor: C.black, backgroundColor: last ? C.yellow : C.white, marginTop: 2 }} />
                {!last && <View style={{ width: 3, flex: 1, backgroundColor: C.yellow }} />}
              </View>
              <View style={{ paddingBottom: last ? 0 : 16, flex: 1 }}>
                <Text style={{ fontWeight: '800', fontSize: 14 }}>{st.name}</Text>
                {st.note ? <Text style={s.muted}>{st.note}</Text> : null}
              </View>
            </View>
          );
        })}
      </Card>
      <H2>Today's departures</H2>
      <View style={s.list}>
        {t.list.length ? t.list.slice(0, 5).map((h, i) => (
          <View key={h} style={s.row}><Text style={{ flex: 1, fontWeight: '800', fontSize: 15 }}>{hh(h)}</Text>{i === 0 ? <Pill text="Next" tone="yellow" /> : <Text style={s.muted}>Scheduled</Text>}</View>
        )) : <View style={s.row}><Text>No more buses today. First bus 06:00.</Text></View>}
      </View>
      <Btn title="🔔  Remind me before departure" kind="dark" onPress={() => Alert.alert('Reminder set', "We'll remind you 10 minutes before the bus leaves.")} />
    </ScrollView>
  );
}
