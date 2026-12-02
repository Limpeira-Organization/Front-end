import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { semContorno } from '@/components/ui';
import { cores, fontes } from '@/constants/theme';

type Props = {
  valor: string;
  onChange: (valor: string) => void;
  tamanho?: number;
  erro?: boolean;
};

/**
 * Código de 6 dígitos. Um único campo invisível recebe o texto e os quadrados
 * só mostram os dígitos: assim colar e o preenchimento automático do SMS
 * funcionam, e apagar volta sozinho para o quadrado anterior.
 */
export function CodigoInput({ valor, onChange, tamanho = 6, erro }: Props) {
  const [focado, setFocado] = useState(false);
  const atual = Math.min(valor.length, tamanho - 1);

  return (
    <View style={estilos.linha}>
      {Array.from({ length: tamanho }, (_, i) => (
        <View
          key={i}
          style={[
            estilos.caixa,
            focado && i === atual && estilos.caixaAtiva,
            erro && estilos.caixaErro,
          ]}
        >
          <Text style={estilos.digito}>{valor[i] ?? ''}</Text>
        </View>
      ))}
      <TextInput
        value={valor}
        onChangeText={(t) => onChange(t.replace(/\D/g, '').slice(0, tamanho))}
        onFocus={() => setFocado(true)}
        onBlur={() => setFocado(false)}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        autoComplete="sms-otp"
        maxLength={tamanho}
        autoFocus
        caretHidden
        accessibilityLabel={`Código de ${tamanho} dígitos`}
        style={estilos.campoInvisivel}
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  linha: { flexDirection: 'row', gap: 8, marginTop: 24 },
  caixa: {
    flex: 1,
    aspectRatio: 1 / 1.15,
    borderWidth: 1.5,
    borderColor: cores.borda,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  caixaAtiva: { borderColor: cores.laranja, borderWidth: 2 },
  caixaErro: { borderColor: cores.erro },
  digito: { fontFamily: fontes.titulo, fontSize: 24, color: cores.tinta },
  campoInvisivel: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, opacity: 0.011, color: 'transparent', ...semContorno },
});
