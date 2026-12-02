import { router } from 'expo-router';
import { ArrowLeft, Check } from 'lucide-react-native';
import type { ReactNode } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { cores, espaco, fontes } from '@/constants/theme';

/* ---------- textos ---------- */

export function Titulo({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) {
  return (
    <Text accessibilityRole="header" style={[estilos.titulo, style]}>
      {children}
    </Text>
  );
}

export function Texto({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) {
  return <Text style={[estilos.texto, style]}>{children}</Text>;
}

/* ---------- tela ---------- */

type TelaProps = {
  children: ReactNode;
  /** Botão de voltar no topo. */
  voltar?: boolean;
  style?: StyleProp<ViewStyle>;
  fundo?: string;
};

/** Estrutura padrão: área segura, teclado não cobre os botões, rola em telas pequenas. */
export function Tela({ children, voltar, style, fundo = cores.branco }: TelaProps) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: fundo }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={[estilos.tela, style]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {voltar && <BotaoVoltar />}
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export const Espaco = () => <View style={{ flex: 1, minHeight: 16 }} />;

/* ---------- botões ---------- */

type Variante = 'laranja' | 'preto' | 'branco';

type BotaoProps = {
  children: ReactNode;
  onPress: () => void;
  variante?: Variante;
  icone?: ReactNode;
  desativado?: boolean;
  carregando?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Botao({ children, onPress, variante = 'laranja', icone, desativado, carregando, style }: BotaoProps) {
  const inativo = desativado || carregando;
  const corTexto = variante === 'branco' ? cores.tinta : cores.branco;
  return (
    <Pressable
      onPress={onPress}
      disabled={inativo}
      accessibilityRole="button"
      accessibilityState={{ disabled: !!inativo, busy: !!carregando }}
      style={({ pressed }) => [
        estilos.botao,
        estilos[variante],
        variante === 'laranja' && !desativado && estilos.sombraLaranja,
        desativado && { opacity: 0.4 },
        pressed && { transform: [{ scale: 0.98 }] },
        style,
      ]}
    >
      {carregando ? (
        <ActivityIndicator color={corTexto} />
      ) : (
        <>
          {icone}
          <Text style={[estilos.botaoTexto, { color: corTexto }]}>{children}</Text>
        </>
      )}
    </Pressable>
  );
}

export function BotaoLink({ children, onPress, style }: { children: ReactNode; onPress: () => void; style?: StyleProp<ViewStyle> }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" hitSlop={8} style={[{ marginTop: 14, alignSelf: 'center' }, style]}>
      {({ pressed }) => <Text style={[estilos.link, pressed && { opacity: 0.6 }]}>{children}</Text>}
    </Pressable>
  );
}

export function BotaoVoltar() {
  return (
    <Pressable
      onPress={() => (router.canGoBack() ? router.back() : router.replace('/boas-vindas'))}
      accessibilityRole="button"
      accessibilityLabel="Voltar"
      hitSlop={8}
      style={({ pressed }) => [estilos.voltar, pressed && { opacity: 0.7 }]}
    >
      <ArrowLeft size={20} color={cores.tinta} />
    </Pressable>
  );
}

/* ---------- caixa de seleção ---------- */

export function CaixaSelecao({ marcada, onChange, children }: { marcada: boolean; onChange: (v: boolean) => void; children: ReactNode }) {
  return (
    <Pressable
      onPress={() => onChange(!marcada)}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: marcada }}
      style={estilos.check}
    >
      <View style={[estilos.checkCaixa, marcada && estilos.checkMarcada]}>
        {marcada && <Check size={14} color={cores.branco} strokeWidth={3} />}
      </View>
      <Text style={estilos.checkTexto}>{children}</Text>
    </Pressable>
  );
}

/* ---------- estilos ---------- */

/** Tira o anel de foco do navegador nos campos (só na web; o foco já aparece na borda). */
export const semContorno = (Platform.OS === 'web' ? { outlineStyle: 'none' } : {}) as TextStyle;

export const estilos = StyleSheet.create({
  tela: { flexGrow: 1, paddingHorizontal: espaco.tela, paddingTop: 12, paddingBottom: 22 },
  titulo: { fontFamily: fontes.titulo, fontSize: 26, lineHeight: 29, letterSpacing: -0.3, color: cores.tinta },
  texto: { fontFamily: fontes.texto, fontSize: 15, lineHeight: 21, color: cores.cinza, marginTop: 8 },
  botao: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    width: '100%',
    minHeight: 54,
    borderRadius: 16,
    paddingHorizontal: 16,
    marginTop: 10,
  },
  laranja: { backgroundColor: cores.laranja },
  sombraLaranja: { boxShadow: `0 4px 0 ${cores.laranjaEscuro}`, marginBottom: 4 },
  preto: { backgroundColor: cores.tinta },
  branco: { backgroundColor: cores.branco, borderWidth: 1.5, borderColor: cores.borda },
  botaoTexto: { fontFamily: fontes.textoBold, fontSize: 16 },
  link: {
    fontFamily: fontes.textoSemi,
    fontSize: 15,
    color: cores.tinta,
    textDecorationLine: 'underline',
    textAlign: 'center',
  },
  voltar: {
    width: 40,
    height: 40,
    borderRadius: 99,
    backgroundColor: '#f3f1ee',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  check: { flexDirection: 'row', gap: 12, alignItems: 'flex-start', marginVertical: 14 },
  checkCaixa: {
    width: 22,
    height: 22,
    borderRadius: 7,
    borderWidth: 1.5,
    borderColor: '#b9b3ab',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  checkMarcada: { backgroundColor: cores.laranja, borderColor: cores.laranja },
  checkTexto: { flex: 1, fontFamily: fontes.texto, fontSize: 13.5, lineHeight: 19, color: '#555' },
  campo: {
    width: '100%',
    borderWidth: 1.5,
    borderColor: cores.borda,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
    fontFamily: fontes.texto,
    fontSize: 16,
    color: cores.tinta,
    ...semContorno,
  },
  campoFocado: { borderColor: cores.laranja },
  erro: { fontFamily: fontes.textoMedio, fontSize: 14, color: cores.erro, marginTop: 10 },
});
