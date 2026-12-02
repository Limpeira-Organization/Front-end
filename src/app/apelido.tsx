import { RefreshCw } from 'lucide-react-native';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { Mascote } from '@/components/Mascote';
import { Botao, CaixaSelecao, Espaco, estilos as ui, Tela, Texto, Titulo } from '@/components/ui';
import { cores, fontes } from '@/constants/theme';
import { useAuth } from '@/contexts/auth';
import { sortearApelido } from '@/lib/apelido';
import { criarContaAnonima } from '@/services/auth';

const LIMITE_NOME = 30;

export default function Apelido() {
  const { entrar } = useAuth();
  const [apelido, setApelido] = useState(() => sortearApelido());
  const [nomeProprio, setNomeProprio] = useState('');
  const [focado, setFocado] = useState(false);
  const [aceite, setAceite] = useState(false);
  const [carregando, setCarregando] = useState(false);

  const giro = useSharedValue(0);
  const estiloGiro = useAnimatedStyle(() => ({ transform: [{ rotate: `${giro.value}deg` }] }));

  const nome = nomeProprio.trim() || apelido;

  function sortear() {
    setNomeProprio('');
    setApelido((atual) => sortearApelido(atual));
    giro.value = withTiming(giro.value + 360, { duration: 400 });
  }

  async function continuar() {
    setCarregando(true);
    try {
      // Ao salvar a sessão, a navegação leva sozinha para as permissões.
      await entrar(await criarContaAnonima(nome));
    } catch {
      Alert.alert('Não deu certo', 'Verifique sua internet e tente de novo.');
      setCarregando(false);
    }
  }

  return (
    <Tela voltar>
      <Titulo>Como quer ser chamado?</Titulo>
      <Texto>Esse nome aparece nos seus relatos. Nada de senha nem e-mail.</Texto>

      <View style={estilos.cartao}>
        <Mascote corpo={false} humor="feliz" tamanho={48} />
        <View style={{ flex: 1 }}>
          <Text style={estilos.mini}>Seu apelido</Text>
          <Text style={estilos.nome} numberOfLines={2} accessibilityLiveRegion="polite">
            {nome}
          </Text>
        </View>
        <Pressable
          onPress={sortear}
          accessibilityRole="button"
          accessibilityLabel="Sortear outro apelido"
          style={({ pressed }) => [estilos.sortear, pressed && { opacity: 0.7 }]}
        >
          <Animated.View style={estiloGiro}>
            <RefreshCw size={20} color={cores.laranjaEscuro} strokeWidth={2.4} />
          </Animated.View>
        </Pressable>
      </View>

      <View style={estilos.ou}>
        <View style={estilos.linha} />
        <Text style={estilos.ouTexto}>ou use seu nome</Text>
        <View style={estilos.linha} />
      </View>
      <TextInput
        value={nomeProprio}
        onChangeText={(t) => setNomeProprio(t.slice(0, LIMITE_NOME))}
        placeholder="Digite seu nome"
        placeholderTextColor="#9a948d"
        autoCapitalize="words"
        autoComplete="name"
        textContentType="name"
        returnKeyType="done"
        onFocus={() => setFocado(true)}
        onBlur={() => setFocado(false)}
        style={[ui.campo, focado && ui.campoFocado]}
      />

      <Espaco />

      <CaixaSelecao marcada={aceite} onChange={setAceite}>
        Li e aceito os <Text style={estilos.linkTermo}>Termos de Uso</Text> e a{' '}
        <Text style={estilos.linkTermo}>Política de Privacidade</Text>.
      </CaixaSelecao>
      <Botao onPress={continuar} desativado={!aceite} carregando={carregando}>
        Entrar
      </Botao>
    </Tela>
  );
}

const estilos = StyleSheet.create({
  cartao: {
    marginTop: 22,
    borderWidth: 1.5,
    borderColor: cores.borda,
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  mini: {
    fontFamily: fontes.textoSemi,
    fontSize: 11,
    color: cores.cinza,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  nome: { fontFamily: fontes.titulo, fontSize: 20, lineHeight: 23, color: cores.laranja },
  sortear: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: cores.creme,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ou: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 18, marginBottom: 10 },
  linha: { flex: 1, height: 1, backgroundColor: cores.borda },
  ouTexto: { fontFamily: fontes.texto, fontSize: 13, color: '#999' },
  linkTermo: { fontFamily: fontes.textoSemi, color: cores.tinta, textDecorationLine: 'underline' },
});
