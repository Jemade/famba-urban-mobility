// DEMO DATA. Fares and routes follow press reports of the October 2026 Madokero pilot.
// Stops, times, prices of cards and collection points are placeholders until Famba confirms them.
export type Stop = { name: string; note?: string };
export type Route = { id: string; name: string; via: string; fare: number; studentFare: number; minutes: number; status: 'running' | 'trial'; stops: Stop[] };

export const ROUTES: Route[] = [
  {
    id: 'kirkman', name: 'Madokero → Harare CBD', via: 'via Kirkman', fare: 0.78, studentFare: 0.5, minutes: 45, status: 'running',
    stops: [
      { name: 'Madokero', note: 'Terminus · main rank' },
      { name: 'Madokero shops', note: 'Opposite the shopping centre' },
      { name: 'Kirkman Road', note: 'By the service station' },
      { name: 'Warren Park turn-off' },
      { name: 'Harare CBD', note: 'Copacabana rank' },
    ],
  },
  {
    id: 'westgate', name: 'Madokero → Harare CBD', via: 'via Westgate, Greencroft, Avondale', fare: 0.78, studentFare: 0.5, minutes: 55, status: 'trial',
    stops: [
      { name: 'Madokero', note: 'Terminus · main rank' },
      { name: 'Westgate', note: 'Westgate shopping centre' },
      { name: 'Greencroft', note: 'Greencroft shops' },
      { name: 'Avondale', note: 'Avondale shops' },
      { name: 'Harare CBD', note: 'Copacabana rank' },
    ],
  },
];

export const FIRST_HOUR = 6;
export const LAST_HOUR = 19;

export function departures(now = new Date()) {
  const mins = now.getHours() * 60 + now.getMinutes();
  const list: number[] = [];
  for (let h = FIRST_HOUR; h <= LAST_HOUR; h++) if (h * 60 > mins) list.push(h);
  return { list, next: list[0], minsToNext: list.length ? list[0] * 60 - mins : null };
}
export const hh = (h: number) => `${String(h).padStart(2, '0')}:00`;

export const CARD_TYPES = [
  { id: 'standard', name: 'Standard card', note: 'Adult fare US$0.78', price: 2 },
  { id: 'student', name: 'Student card', note: 'Student fare US$0.50 · bring student ID', price: 2 },
] as const;

export const COLLECTION_POINTS = [
  { id: 'madokero', name: 'Madokero terminus', hours: 'Mon–Sat, 06:00–18:00' },
  { id: 'cbd', name: 'Harare CBD office', hours: 'Mon–Fri, 08:00–17:00' },
];

export const PAY_METHODS = [
  { id: 'ecocash', name: 'EcoCash', note: 'Mobile money', phone: true },
  { id: 'onemoney', name: 'OneMoney', note: 'Mobile money', phone: true },
  { id: 'innbucks', name: 'InnBucks', note: 'Wallet', phone: true },
  { id: 'card', name: 'Visa / Mastercard', note: 'Bank card', phone: false },
];

export const money = (v: number) => `US$${v.toFixed(2)}`;
