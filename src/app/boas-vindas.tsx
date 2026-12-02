import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Logo } from '@/components/Logo';
import { Mascote } from '@/components/Mascote';
import { Botao, BotaoLink, Texto, Titulo } from '@/components/ui';
import { cores, espaco, fontes } from '@/constants/theme';

export default function BoasVindas() {
  return (
    <LinearGradient
      colors={['#ff9a3c', '#ffc58a', '#ffe1d2', cores.creme]}
      locations={[0, 0.4, 0.75, 1]}
      start={{ x: 0.4, y: 0 }}
      end={{ x: 0.6, y: 1 }}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={estilos.tela}>
        <Logo />

        <View style={estilos.centro}>
          <View style={estilos.balao}>
            <Text style={estilos.balaoTexto}>Oi! Eu sou a Fatia 🍊</Text>
            <View style={estilos.balaoPonta} />
          </View>
          <Mascote humor="feliz" tamanho={180} style={{ marginTop: 12 }} />
        </View>

        <Titulo style={{ fontSize: 32, lineHeight: 35 }}>Sua rua mais limpa, com uma foto.</Titulo>
        <Texto style={{ color: '#5a4a3f' }}>Relate mato alto e acompanhe a solução. Grátis e sem senha.</Texto>

        <Botao variante="preto" onPress={() => router.push('/apelido')} style={{ marginTop: 22 }}>
          Começar
        </Botao>
        <BotaoLink onPress={() => router.push('/entrar')}>Já tenho conta</BotaoLink>
      </SafeAreaView>
    </LinearGradient>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, paddingHorizontal: espaco.tela, paddingTop: 12, paddingBottom: 22 },
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 16 },
  balao: {
    backgroundColor: cores.branco,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 9,
    boxShadow: '0 6px 16px rgba(0,0,0,0.08)',
  },
  balaoTexto: { fontFamily: fontes.textoSemi, fontSize: 14, color: cores.tinta },
  balaoPonta: {
    position: 'absolute',
    bottom: -5,
    alignSelf: 'center',
    width: 10,
    height: 10,
    backgroundColor: cores.branco,
    transform: [{ rotate: '45deg' }],
  },
});
