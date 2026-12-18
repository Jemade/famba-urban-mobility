import React, { useEffect, useState } from 'react';
import { Alert, Text, View, Platform, Pressable } from 'react-native';
import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
import Svg, { Path } from 'react-native-svg';
import { SafeAreaView } from 'react-native-safe-area-context';
import { C } from '../theme';
import { Btn, Bus, Logo, Stripe } from '../components/ui';
import { useStore } from '../store';

WebBrowser.maybeCompleteAuthSession();

// Fill these in app.json > expo.extra, or as EXPO_PUBLIC_GOOGLE_* env vars at build time.
const IDS = {
  webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
  androidClientId: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID,
  iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID,
};
const configured = Platform.select({ android: !!IDS.androidClientId, ios: !!IDS.iosClientId, default: !!IDS.webClientId });

function GoogleG() {
  return (
    <Svg width={20} height={20} viewBox="0 0 48 48">
      <Path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <Path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <Path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <Path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </Svg>
  );
}

function GoogleButton() {
  const { signIn } = useStore();
  const [loading, setLoading] = useState(false);
  const [request, response, promptAsync] = Google.useAuthRequest({
    webClientId: IDS.webClientId ?? 'unset', androidClientId: IDS.androidClientId ?? 'unset', iosClientId: IDS.iosClientId ?? 'unset',
  });

  useEffect(() => {
    if (response?.type !== 'success') { if (response) setLoading(false); return; }
    const token = response.authentication?.accessToken;
    fetch('https://www.googleapis.com/oauth2/v3/userinfo', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json())
      .then(u => signIn({ name: u.name ?? u.email, email: u.email, picture: u.picture, provider: 'google' }))
      .catch(() => Alert.alert('Sign-in failed', 'Could not read your Google profile. Please try again.'))
      .finally(() => setLoading(false));
  }, [response]);

  return (
    <Pressable accessibilityRole="button" disabled={!request || loading}
      onPress={() => { setLoading(true); promptAsync().catch(() => setLoading(false)); }}
      style={({ pressed }) => ({ backgroundColor: C.white, borderRadius: 14, minHeight: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, opacity: pressed || loading ? 0.8 : 1 })}>
      <GoogleG />
      <Text style={{ fontSize: 16, fontWeight: '800', color: C.black }}>{loading ? 'Signing in…' : 'Continue with Google'}</Text>
    </Pressable>
  );
}

export default function SignIn() {
  const { signIn } = useStore();
  return (
    <View style={{ flex: 1, backgroundColor: C.black }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
        <View style={{ flex: 1, paddingHorizontal: 24, justifyContent: 'center' }}>
          <Logo size={30} />
          <Text style={{ color: C.white, fontSize: 30, fontWeight: '900', marginTop: 36, lineHeight: 36 }}>Your bus, your card,{'\n'}<Text style={{ color: C.yellow }}>in your pocket.</Text></Text>
          <Text style={{ color: '#BBB', fontSize: 15, marginTop: 12, lineHeight: 21 }}>Check the next bus from Madokero, buy a tap card from home and top up with mobile money.</Text>
          <View style={{ marginTop: 24 }}><Bus /></View>
        </View>
        <View style={{ paddingHorizontal: 24, paddingBottom: 16, gap: 12 }}>
          {configured ? <GoogleButton /> : (
            <Pressable accessibilityRole="button" onPress={() => Alert.alert('Google sign-in not set up yet', 'Add the Google OAuth client IDs to this build to turn on Google sign-in. You can continue as a guest for now.')}
              style={{ backgroundColor: C.white, borderRadius: 14, minHeight: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, opacity: 0.9 }}>
              <GoogleG /><Text style={{ fontSize: 16, fontWeight: '800' }}>Continue with Google</Text>
            </Pressable>
          )}
          <Btn title="Continue as guest" kind="dark" style={{ borderWidth: 2, borderColor: C.yellow }} onPress={() => signIn({ name: 'Guest', provider: 'guest' })} />
          <Text style={{ color: '#888', fontSize: 11, textAlign: 'center', marginTop: 4 }}>Devhunt concept app · not an official Famba app · demo data</Text>
        </View>
      </SafeAreaView>
      <Stripe height={10} />
    </View>
  );
}
