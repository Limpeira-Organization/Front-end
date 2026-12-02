import { router } from 'expo-router';
import { Smartphone } from 'lucide-react-native';
import { useState } from 'react';
import { Alert, Modal, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { IconeApple, IconeGoogle, temLoginApple } from '@/components/icones';
import { Mascote } from '@/components/Mascote';
import { Botao, BotaoLink, Texto, Titulo } from '@/components/ui';
import { cores } from '@/constants/theme';
import { useAuth } from '@/contexts/auth';
import { entrarComProvedor } from '@/services/auth';

type Props = {
  visivel: boolean;
  onFechar: () => void;
  /** true quando aparece logo depois de um relato enviado. */
  depoisDoRelato?: boolean;
};

/**
 * Convite para salvar a conta, mostrado depois do 1º relato.
 * É opcional e nunca bloqueia nada: "Agora não" só fecha.
 */
export function SalvarContaSheet({ visivel, onFechar, depoisDoRelato = false }: Props) {
  const { usuario, entrar } = useAuth();
  const insets = useSafeAreaInsets();
  const [carregando, setCarregando] = useState<'google' | 'apple' | null>(null);

  async function salvarCom(provedor: 'google' | 'apple') {
    setCarregando(provedor);
    try {
      await entrar(await entrarComProvedor(provedor, usuario));
      onFechar();
    } catch {
      Alert.alert('Não deu certo', 'Não conseguimos salvar sua conta agora. Tente de novo em instantes.');
    } finally {
      setCarregando(null);
    }
  }

  return (
    <Modal visible={visivel} transparent animationType="fade" onRequestClose={onFechar} statusBarTranslucent>
      <View style={estilos.fundo}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onFechar} accessibilityLabel="Fechar" />
        <View style={[estilos.sheet, { paddingBottom: 22 + insets.bottom }]}>
          <View style={estilos.alca} />
          <Mascote humor="orgulhoso" tamanho={96} style={{ alignSelf: 'center' }} />
          <Titulo style={{ textAlign: 'center', fontSize: 22, marginTop: 6 }}>
            {depoisDoRelato ? 'Relato enviado! 🎉' : 'Salve sua conta'}
          </Titulo>
          <Texto style={{ textAlign: 'center', marginBottom: 14 }}>
            Salve sua conta para não perder seus protocolos se trocar de celular.
          </Texto>
          <Botao variante="branco" icone={<IconeGoogle />} carregando={carregando === 'google'} onPress={() => salvarCom('google')}>
            Salvar com Google
          </Botao>
          {temLoginApple && (
            <Botao variante="preto" icone={<IconeApple />} carregando={carregando === 'apple'} onPress={() => salvarCom('apple')}>
              Salvar com Apple
            </Botao>
          )}
          <Botao
            variante="branco"
            icone={<Smartphone size={20} color={cores.tinta} />}
            onPress={() => {
              onFechar();
              router.push({ pathname: '/celular', params: { modo: 'salvar' } });
            }}
          >
            Salvar com celular
          </Botao>
          <BotaoLink onPress={onFechar}>Agora não</BotaoLink>
        </View>
      </View>
    </Modal>
  );
}

const estilos = StyleSheet.create({
  fundo: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(20,20,20,0.45)' },
  sheet: {
    backgroundColor: cores.branco,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  alca: { width: 40, height: 5, borderRadius: 9, backgroundColor: '#ddd', alignSelf: 'center', marginBottom: 8 },
});
