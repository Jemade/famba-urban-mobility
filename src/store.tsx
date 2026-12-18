import React, { createContext, useContext, useEffect, useState } from 'react';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

export type User = { name: string; email?: string; picture?: string; provider: 'google' | 'guest' };
export type Tx = { id: string; title: string; when: string; amount: number };
export type Order = { ref: string; type: string; point: string; hours: string; total: number; payMethod: string; date: string; student: boolean };

type State = {
  ready: boolean;
  user: User | null;
  card: string | null;
  balance: number;
  tx: Tx[];
  orders: Order[];
};
type Ctx = State & {
  signIn: (u: User) => void;
  signOut: () => void;
  linkCard: (n: string) => void;
  topUp: (amount: number, method: string) => void;
  addOrder: (o: Order) => void;
};

const KEY = 'famba_state_v1';
const initial: State = {
  ready: false, user: null, card: 'FMB 0000 4821', balance: 4.22, orders: [],
  tx: [
    { id: '1', title: 'Bus fare · Madokero → CBD', when: 'Today 07:02', amount: -0.78 },
    { id: '2', title: 'Bus fare · CBD → Madokero', when: 'Yesterday 17:31', amount: -0.78 },
    { id: '3', title: 'Top up · EcoCash', when: 'Yesterday 06:40', amount: 5 },
    { id: '4', title: 'Bus fare · Madokero → CBD', when: '16 Dec 07:05', amount: -0.78 },
  ],
};

const storage = {
  get: async () => (Platform.OS === 'web' ? globalThis.localStorage?.getItem(KEY) ?? null : SecureStore.getItemAsync(KEY)),
  set: async (v: string) => (Platform.OS === 'web' ? globalThis.localStorage?.setItem(KEY, v) : SecureStore.setItemAsync(KEY, v)),
};

const StoreCtx = createContext<Ctx>(null as any);
export const useStore = () => useContext(StoreCtx);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [s, setS] = useState<State>(initial);

  useEffect(() => {
    storage.get().then(raw => {
      if (raw) { try { setS({ ...initial, ...JSON.parse(raw), ready: true }); return; } catch {} }
      setS(p => ({ ...p, ready: true }));
    }).catch(() => setS(p => ({ ...p, ready: true })));
  }, []);

  useEffect(() => {
    if (!s.ready) return;
    const { ready, ...rest } = s;
    storage.set(JSON.stringify(rest)).catch(() => {});
  }, [s]);

  const now = () => new Date().toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

  const ctx: Ctx = {
    ...s,
    signIn: user => setS(p => ({ ...p, user })),
    signOut: () => setS(p => ({ ...p, user: null })),
    linkCard: card => setS(p => ({ ...p, card })),
    topUp: (amount, method) => setS(p => ({
      ...p, balance: +(p.balance + amount).toFixed(2),
      tx: [{ id: String(Date.now()), title: `Top up · ${method}`, when: now(), amount }, ...p.tx],
    })),
    addOrder: o => setS(p => ({ ...p, orders: [o, ...p.orders] })),
  };
  return <StoreCtx.Provider value={ctx}>{children}</StoreCtx.Provider>;
}
