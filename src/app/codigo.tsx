import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { CodigoInput } from '@/components/CodigoInput';
import { Botao, BotaoLink, Espaco, estilos as ui, Tela, Texto, Titulo } from '@/components/ui';
import { cores, fontes } from '@/constants/theme';
import { useAuth } from '@/contexts/auth';
import { mascararTelefone } from '@/lib/telefone';
import { CODIGO_INVALIDO_TESTE, confirmarCodigo, enviarCodigo, ErroAuth } from '@/services/auth';

const ESPERA_REENVIO = 60;

export default function Codigo() {
  const { telefone = '', modo = 'entrar' } = useLocalSearchParams<{ telefone: string; modo?: 'entrar' | 'salvar' }>();
  const { usuario, permissoesVistas, entrar } = useAuth();
  const [codigo, setCodigo] = useState('');
  const [erro, setErro] = useState('');
  const [aviso, setAviso] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [segundos, setSegundos] = useState(ESPERA_REENVIO);

  useEffect(() => {
    if (segundos <= 0) return;
    const t = setTimeout(() => setSegundos((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [segundos]);

  async function reenviar(canal: 'sms' | 'whatsapp') {
    setErro('');
    setCodigo('');
    setSegundos(ESPERA_REENVIO);
    try {
      await enviarCodigo(telefone, canal);
      setAviso(canal === 'whatsapp' ? 'Código enviado pelo WhatsApp.' : 'Enviamos um novo código por SMS.');
    } catch {
      setErro('Não conseguimos reenviar o código. Tente de novo.');
      setSegundos(0);
    }
  }

  async function confirmar() {
    setCarregando(true);
    setErro('');
    try {
      const salvando = modo === 'salvar' && !!usuario;
      await entrar(await confirmarCodigo(telefone, codigo, salvando ? usuario : null));
      if (salvando) {
        router.dismissTo('/');
      } else {
        router.dismissAll();
        router.replace(permissoesVistas ? '/' : '/permissoes');
      }
    } catch (e) {
      if (e instanceof ErroAuth) {
        setErro(e.message);
        setCodigo(''); // código errado: limpa para digitar de novo
      } else {
        setErro('Não deu certo. Verifique sua internet e tente de novo.');
      }
      setCarregando(false);
    }
  }

  const tempo = `0:${String(segundos).padStart(2, '0')}`;

  return (
    <Tela voltar>
      <Titulo>Digite o código</Titulo>
      <Texto>
        Enviamos um código de 6 dígitos por SMS para{' '}
        <Text style={{ fontFamily: fontes.textoBold, color: cores.tinta }}>{mascararTelefone(telefone)}</Text>.
      </Texto>

      <CodigoInput
        valor={codigo}
        onChange={(v) => {
          setCodigo(v);
          setErro('');
        }}
        erro={!!erro}
      />
      {!!erro && <Text style={ui.erro}>{erro}</Text>}
      {!erro && !!aviso && <Text style={[ui.erro, { color: cores.folha }]}>{aviso}</Text>}

      <View style={estilos.reenviar}>
        {segundos > 0 ? (
          <Text style={estilos.reenviarTexto}>
            Não chegou? Reenviar em <Text style={{ fontFamily: fontes.textoBold }}>{tempo}</Text>
          </Text>
        ) : (
          <BotaoLink onPress={() => reenviar('sms')} style={{ marginTop: 0 }}>
            Reenviar código por SMS
          </BotaoLink>
        )}
      </View>
      <BotaoLink onPress={() => reenviar('whatsapp')} style={{ marginTop: 10, alignSelf: 'flex-start' }}>
        Receber pelo WhatsApp
      </BotaoLink>

      <Espaco />
      {__DEV__ && (
        <Text style={estilos.dev}>
          Modo de teste: qualquer código funciona ({CODIGO_INVALIDO_TESTE} mostra o erro).
        </Text>
      )}
      <Botao onPress={confirmar} desativado={codigo.length < 6} carregando={carregando}>
        Confirmar
      </Botao>
    </Tela>
  );
}

const estilos = StyleSheet.create({
  reenviar: { marginTop: 18, alignItems: 'flex-start' },
  reenviarTexto: { fontFamily: fontes.texto, fontSize: 14, color: cores.cinza },
  dev: {
    fontFamily: fontes.texto,
    fontSize: 12,
    color: cores.cinza,
    textAlign: 'center',
    backgroundColor: cores.fundoSuave,
    borderRadius: 10,
    padding: 8,
    marginBottom: 4,
  },
});
