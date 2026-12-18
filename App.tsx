import React, { useEffect } from 'react';
import { AppState, Text, View } from 'react-native';
import * as Updates from 'expo-updates';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { StoreProvider, useStore } from './src/store';
import { C } from './src/theme';
import { Logo } from './src/components/ui';
import SignIn from './src/screens/SignIn';
import Home from './src/screens/Home';
import Routes from './src/screens/Routes';
import RouteDetail from './src/screens/RouteDetail';
import MyCard from './src/screens/MyCard';
import BuyCard from './src/screens/BuyCard';
import TopUp from './src/screens/TopUp';
import Review from './src/screens/Review';
import Done from './src/screens/Done';
import Account from './src/screens/Account';

SplashScreen.preventAutoHideAsync().catch(() => {});

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const header = {
  headerStyle: { backgroundColor: C.black },
  headerTintColor: C.yellow,
  headerTitleStyle: { color: C.white, fontWeight: '800' as const },
  headerShadowVisible: false,
};

const icons: Record<string, string> = { Home: '⌂', Routes: '⇄', Card: '▭', BuyCard: '＋', Account: '◉' };

function Tabs() {
  return (
    <Tab.Navigator screenOptions={({ route }) => ({
      ...header,
      tabBarStyle: { backgroundColor: C.black, borderTopWidth: 0, height: 64, paddingTop: 6 },
      tabBarActiveTintColor: C.yellow,
      tabBarInactiveTintColor: '#9A9A9A',
      tabBarLabelStyle: { fontWeight: '800', fontSize: 11 },
      tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20, fontWeight: '900' }}>{icons[route.name]}</Text>,
    })}>
      <Tab.Screen name="Home" component={Home} options={{ headerTitle: () => <Logo size={18} />, headerTitleAlign: 'left' }} />
      <Tab.Screen name="Routes" component={Routes} options={{ title: 'Routes & fares', tabBarLabel: 'Routes' }} />
      <Tab.Screen name="Card" component={MyCard} options={{ title: 'My tap card', tabBarLabel: 'My card' }} />
      <Tab.Screen name="BuyCard" component={BuyCard} options={{ title: 'Buy a tap card', tabBarLabel: 'Buy card' }} />
      <Tab.Screen name="Account" component={Account} options={{ title: 'Account' }} />
    </Tab.Navigator>
  );
}

function Root() {
  const { ready, user } = useStore();
  useEffect(() => { if (ready) SplashScreen.hideAsync().catch(() => {}); }, [ready]);
  if (!ready) return null;
  return (
    <NavigationContainer theme={{ ...DefaultTheme, colors: { ...DefaultTheme.colors, background: C.bg, primary: C.yellow } }}>
      <Stack.Navigator screenOptions={header}>
        {!user ? (
          <Stack.Screen name="SignIn" component={SignIn} options={{ headerShown: false }} />
        ) : (
          <>
            <Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} />
            <Stack.Screen name="RouteDetail" component={RouteDetail} options={{ title: 'Route', headerBackTitle: 'Back' }} />
            <Stack.Screen name="TopUp" component={TopUp} options={{ title: 'Top up', headerBackTitle: 'Back' }} />
            <Stack.Screen name="Review" component={Review} options={{ title: 'Review payment', headerBackTitle: 'Back' }} />
            <Stack.Screen name="Done" component={Done} options={{ title: 'Done', headerBackVisible: false, headerLeft: () => null, gestureEnabled: false }} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// Pull the newest published update whenever the app opens or comes back to the foreground,
// then restart into it, so changes pushed to main reach phones within seconds.
function useLiveUpdates() {
  useEffect(() => {
    if (__DEV__ || !Updates.isEnabled) return;
    let busy = false;
    const check = async () => {
      if (busy) return;
      busy = true;
      try {
        const r = await Updates.checkForUpdateAsync();
        if (r.isAvailable) { await Updates.fetchUpdateAsync(); await Updates.reloadAsync(); }
      } catch {} finally { busy = false; }
    };
    check();
    const sub = AppState.addEventListener('change', st => { if (st === 'active') check(); });
    return () => sub.remove();
  }, []);
}

export default function App() {
  useLiveUpdates();
  return (
    <SafeAreaProvider>
      <StoreProvider>
        <View style={{ flex: 1, backgroundColor: C.black }}>
          <StatusBar style="light" />
          <View style={{ flex: 1 }}><Root /></View>
        </View>
      </StoreProvider>
    </SafeAreaProvider>
  );
}
