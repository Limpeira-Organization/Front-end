import { CircleCheck, CloudOff, Sprout } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Logo } from '@/components/Logo';
import { Mascote } from '@/components/Mascote';
import { SalvarContaSheet } from '@/components/SalvarContaSheet';
import { BotaoLink, Espaco, Tela, Texto, Titulo } from '@/components/ui';
import { cores, fontes } from '@/constants/theme';
import { useAuth } from '@/contexts/auth';

const NOME_CONTA = { anonima: '', google: 'Google', apple: 'Apple', celular: 'celular' } as const;

/**
 * Início provisório: mostra quem está logado e simula o 1º relato para
 * exibir o convite de salvar a conta. A tela real (mapa + relatos) vem depois.
 */
export default function Inicio() {
  const { usuario, sair, conviteSalvarVisto, marcarConviteSalvarVisto } = useAuth();
  const [sheetAberto, setSheetAberto] = useState(false);
  const [depoisDoRelato, setDepoisDoRelato] = useState(false);
  const [protocolo, setProtocolo] = useState<string | null>(null);

  if (!usuario) return null;
  const anonima = usuario.conta === 'anonima';

  function simularRelato() {
    setProtocolo(`#LP-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 99999)).padStart(5, '0')}`);
    if (anonima && !conviteSalvarVisto) {
      setDepoisDoRelato(true);
      setSheetAberto(true);
    }
  }

  function fecharSheet() {
    setSheetAberto(false);
    marcarConviteSalvarVisto();
  }

  return (
    <Tela>
      <View style={estilos.topo}>
        <Logo altura={28} />
        <Mascote corpo={false} humor="feliz" tamanho={40} />
      </View>

      <Titulo style={{ marginTop: 28 }}>Oi, {usuario.nome}!</Titulo>
      <Texto>Viu mato alto na rua, numa praça ou num terreno? Relate em 30 segundos.</Texto>

      <Pressable
        onPress={simularRelato}
        accessibilityRole="button"
        style={({ pressed }) => [estilos.relatar, pressed && { transform: [{ scale: 0.98 }] }]}
      >
        <View style={estilos.relatarIcone}>
          <Sprout size={28} color={cores.folha} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={estilos.relatarTitulo}>Relatar mato alto</Text>
          <Text style={estilos.relatarTexto}>Simulação: a tela de relato vem na próxima etapa.</Text>
        </View>
      </Pressable>

      {protocolo && (
        <View style={estilos.protocolo}>
          <Mascote humor="orgulhoso" tamanho={44} animado={false} />
          <View style={{ flex: 1 }}>
            <Text style={estilos.protocoloRotulo}>Relato enviado</Text>
            <Text style={estilos.protocoloNumero}>{protocolo}</Text>
          </View>
        </View>
      )}

      <View style={estilos.conta}>
        {anonima ? (
          <>
            <CloudOff size={18} color={cores.cinza} />
            <Text style={estilos.contaTexto}>Conta só neste aparelho.</Text>
            <BotaoLink onPress={() => {
                setDepoisDoRelato(false);
                setSheetAberto(true);
              }} style={{ marginTop: 0 }}>
              Salvar conta
            </BotaoLink>
          </>
        ) : (
          <>
            <CircleCheck size={18} color={cores.folha} />
            <Text style={estilos.contaTexto}>Conta salva com {NOME_CONTA[usuario.conta]}.</Text>
          </>
        )}
      </View>

      <Espaco />
      {/* Ao sair, a navegação volta sozinha para as boas-vindas. */}
      <BotaoLink onPress={sair}>Sair</BotaoLink>

      <SalvarContaSheet visivel={sheetAberto} depoisDoRelato={depoisDoRelato} onFechar={fecharSheet} />
    </Tela>
  );
}

const estilos = StyleSheet.create({
  topo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  relatar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginTop: 24,
    padding: 18,
    borderRadius: 22,
    backgroundColor: cores.menta,
  },
  relatarIcone: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: cores.branco,
    alignItems: 'center',
    justifyContent: 'center',
  },
  relatarTitulo: { fontFamily: fontes.titulo, fontSize: 20, color: cores.tinta },
  relatarTexto: { fontFamily: fontes.texto, fontSize: 13, color: '#3d5a48', marginTop: 2 },
  protocolo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 12,
    padding: 14,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: cores.borda,
  },
  protocoloRotulo: { fontFamily: fontes.textoSemi, fontSize: 12, color: cores.cinza, textTransform: 'uppercase' },
  protocoloNumero: { fontFamily: fontes.titulo, fontSize: 18, color: cores.laranja },
  conta: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 20,
    padding: 14,
    borderRadius: 16,
    backgroundColor: cores.fundoSuave,
  },
  contaTexto: { fontFamily: fontes.textoMedio, fontSize: 14, color: cores.tinta, flexShrink: 1 },
});
