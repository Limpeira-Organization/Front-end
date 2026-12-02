import { router } from 'expo-router';
import { Smartphone } from 'lucide-react-native';
import { useState } from 'react';
import { Alert } from 'react-native';

import { IconeApple, IconeGoogle, temLoginApple } from '@/components/icones';
import { Mascote } from '@/components/Mascote';
import { Botao, BotaoLink, Espaco, Tela, Texto, Titulo } from '@/components/ui';
import { cores } from '@/constants/theme';
import { useAuth } from '@/contexts/auth';
import { entrarComProvedor } from '@/services/auth';

/** Para quem já salvou a conta e trocou de celular: recupera os protocolos. */
export default function Entrar() {
  const { entrar } = useAuth();
  const [carregando, setCarregando] = useState<'google' | 'apple' | null>(null);

  async function entrarCom(provedor: 'google' | 'apple') {
    setCarregando(provedor);
    try {
      // Ao salvar a sessão, a navegação segue sozinha.
      await entrar(await entrarComProvedor(provedor));
    } catch {
      Alert.alert('Não deu certo', 'Não conseguimos entrar agora. Tente de novo em instantes.');
      setCarregando(null);
    }
  }

  return (
    <Tela voltar>
      <Titulo>Bem-vindo de volta!</Titulo>
      <Texto>Entre do mesmo jeito que você salvou sua conta.</Texto>

      <Espaco />
      <Mascote humor="feliz" tamanho={130} style={{ alignSelf: 'center' }} />
      <Espaco />

      <Botao variante="branco" icone={<IconeGoogle />} carregando={carregando === 'google'} desativado={!!carregando} onPress={() => entrarCom('google')}>
        Continuar com Google
      </Botao>
      {temLoginApple && (
        <Botao variante="preto" icone={<IconeApple />} carregando={carregando === 'apple'} desativado={!!carregando} onPress={() => entrarCom('apple')}>
          Continuar com Apple
        </Botao>
      )}
      <Botao
        variante="branco"
        icone={<Smartphone size={20} color={cores.tinta} />}
        desativado={!!carregando}
        onPress={() => router.push({ pathname: '/celular', params: { modo: 'entrar' } })}
      >
        Continuar com celular
      </Botao>
      <BotaoLink onPress={() => router.replace('/apelido')}>Não tem conta? Começar sem cadastro</BotaoLink>
    </Tela>
  );
}
