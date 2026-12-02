import { BricolageGrotesque_700Bold } from '@expo-google-fonts/bricolage-grotesque/700Bold';
import { BricolageGrotesque_800ExtraBold } from '@expo-google-fonts/bricolage-grotesque/800ExtraBold';
import { Geist_400Regular } from '@expo-google-fonts/geist/400Regular';
import { Geist_500Medium } from '@expo-google-fonts/geist/500Medium';
import { Geist_600SemiBold } from '@expo-google-fonts/geist/600SemiBold';
import { Geist_700Bold } from '@expo-google-fonts/geist/700Bold';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { fontes } from '@/constants/theme';
import { AuthProvider, useAuth } from '@/contexts/auth';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontesProntas, erroFontes] = useFonts({
    [fontes.titulo]: BricolageGrotesque_800ExtraBold,
    [fontes.tituloBold]: BricolageGrotesque_700Bold,
    [fontes.texto]: Geist_400Regular,
    [fontes.textoMedio]: Geist_500Medium,
    [fontes.textoSemi]: Geist_600SemiBold,
    [fontes.textoBold]: Geist_700Bold,
  });

  if (!fontesProntas && !erroFontes) return null;

  return (
    <AuthProvider>
      <StatusBar style="dark" />
      <Navegacao />
    </AuthProvider>
  );
}

/**
 * Quem vê o quê:
 * - sem sessão → boas-vindas, apelido, entrar;
 * - com sessão, antes das permissões → permissoes;
 * - com sessão → início.
 * "celular" e "codigo" ficam livres: servem tanto para entrar quanto para salvar a conta.
 */
function Navegacao() {
  const { pronto, usuario, permissoesVistas } = useAuth();
  const logado = !!usuario;
  const destinoLogado = permissoesVistas ? '/' : '/permissoes';

  useEffect(() => {
    if (pronto) SplashScreen.hideAsync();
  }, [pronto]);

  if (!pronto) return null;

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#fff' } }}>
      <Stack.Protected guard={logado && permissoesVistas} redirectTo={logado ? '/permissoes' : '/boas-vindas'}>
        <Stack.Screen name="index" />
      </Stack.Protected>

      <Stack.Protected guard={logado && !permissoesVistas} redirectTo={logado ? '/' : '/boas-vindas'}>
        <Stack.Screen name="permissoes" options={{ gestureEnabled: false }} />
      </Stack.Protected>

      <Stack.Protected guard={!logado} redirectTo={destinoLogado}>
        <Stack.Screen name="boas-vindas" />
        <Stack.Screen name="apelido" />
        <Stack.Screen name="entrar" />
      </Stack.Protected>

      <Stack.Screen name="celular" />
      <Stack.Screen name="codigo" />
    </Stack>
  );
}
