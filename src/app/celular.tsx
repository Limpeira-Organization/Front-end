import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { Botao, Espaco, estilos as ui, semContorno, Tela, Texto, Titulo } from '@/components/ui';
import { cores, fontes } from '@/constants/theme';
import { celularValido, formatarTelefone, soDigitos } from '@/lib/telefone';
import { enviarCodigo } from '@/services/auth';

/** Pede o número para mandar o código. Serve para entrar e para salvar a conta. */
export default function Celular() {
  const { modo = 'entrar' } = useLocalSearchParams<{ modo?: 'entrar' | 'salvar' }>();
  const [telefone, setTelefone] = useState('');
  const [focado, setFocado] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');

  const valido = celularValido(telefone);

  async function enviar() {
    setCarregando(true);
    setErro('');
    try {
      await enviarCodigo(soDigitos(telefone));
      router.push({ pathname: '/codigo', params: { telefone: soDigitos(telefone), modo } });
    } catch {
      setErro('Não conseguimos enviar o código. Tente de novo.');
    } finally {
      setCarregando(false);
    }
  }

  return (
    <Tela voltar>
      <Titulo>{modo === 'salvar' ? 'Salvar com celular' : 'Qual é o seu celular?'}</Titulo>
      <Texto>
        {modo === 'salvar'
          ? 'Seus relatos e protocolos ficam ligados a este número.'
          : 'Use o mesmo número com que você salvou sua conta.'}
      </Texto>

      <View style={[ui.campo, estilos.campo, focado && ui.campoFocado]}>
        <Text style={estilos.ddi}>+55</Text>
        <TextInput
          value={formatarTelefone(telefone)}
          onChangeText={(t) => setTelefone(soDigitos(t))}
          placeholder="(19) 99999-9999"
          placeholderTextColor="#9a948d"
          keyboardType="phone-pad"
          textContentType="telephoneNumber"
          autoComplete="tel"
          autoFocus
          onFocus={() => setFocado(true)}
          onBlur={() => setFocado(false)}
          onSubmitEditing={() => valido && enviar()}
          accessibilityLabel="Número de celular com DDD"
          style={estilos.input}
        />
      </View>
      {telefone.length === 11 && !valido && <Text style={ui.erro}>Confira o número: celular começa com 9 depois do DDD.</Text>}
      {!!erro && <Text style={ui.erro}>{erro}</Text>}

      <Espaco />
      <Text style={estilos.aviso}>Vamos mandar um código por SMS. Pode haver custo da operadora.</Text>
      <Botao onPress={enviar} desativado={!valido} carregando={carregando}>
        Enviar código
      </Botao>
    </Tela>
  );
}

const estilos = StyleSheet.create({
  campo: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 24, paddingVertical: 0 },
  ddi: { fontFamily: fontes.textoSemi, fontSize: 16, color: cores.tinta },
  input: { flex: 1, paddingVertical: 14, fontFamily: fontes.texto, fontSize: 16, color: cores.tinta, ...semContorno },
  aviso: { fontFamily: fontes.texto, fontSize: 13, color: cores.cinza, textAlign: 'center', marginBottom: 4 },
});
