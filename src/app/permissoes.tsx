import { Camera as CameraExpo } from 'expo-camera';
import * as Location from 'expo-location';
import { Bell, Camera as IconeCamera, MapPin, type LucideIcon } from 'lucide-react-native';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Mascote } from '@/components/Mascote';
import { Botao, BotaoLink, Espaco, Tela, Texto, Titulo } from '@/components/ui';
import { cores, fontes } from '@/constants/theme';
import { useAuth } from '@/contexts/auth';

type Item = { Icone: LucideIcon; fundo: string; cor: string; titulo: string; texto: string };

const itens: Item[] = [
  {
    Icone: MapPin,
    fundo: cores.ceuClaro,
    cor: '#1d6fc2',
    titulo: 'Localização',
    texto: 'Marca o local exato do problema. Usada só na hora do relato.',
  },
  {
    Icone: IconeCamera,
    fundo: cores.menta,
    cor: cores.folha,
    titulo: 'Câmera',
    texto: 'Para fotografar o mato, a praça ou o terreno.',
  },
];

/**
 * Explica o porquê antes do pedido do sistema (aumenta a taxa de aceite).
 * Notificações ficam para depois do 1º relato, quando fazem sentido.
 */
export default function Permissoes() {
  const { marcarPermissoesVistas } = useAuth();
  const [carregando, setCarregando] = useState(false);

  async function permitir() {
    setCarregando(true);
    try {
      await Location.requestForegroundPermissionsAsync();
      await CameraExpo.requestCameraPermissionsAsync();
    } catch {
      // Se negar ou der erro, seguimos: o app pede de novo na hora do relato.
    }
    // Ao marcar, a navegação leva sozinha para o início.
    await marcarPermissoesVistas();
  }

  return (
    <Tela>
      <Mascote humor="piscando" tamanho={72} style={{ marginBottom: 10 }} />
      <Titulo>Duas permissões rapidinhas</Titulo>
      <Texto>Só para o relato chegar certinho na prefeitura.</Texto>

      {itens.map(({ Icone, fundo, cor, titulo, texto }) => (
        <View key={titulo} style={estilos.item}>
          <View style={[estilos.icone, { backgroundColor: fundo }]}>
            <Icone size={20} color={cor} strokeWidth={2.2} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={estilos.itemTitulo}>{titulo}</Text>
            <Text style={estilos.itemTexto}>{texto}</Text>
          </View>
        </View>
      ))}

      <View style={estilos.nota}>
        <Bell size={16} color={cores.cinza} />
        <Text style={estilos.notaTexto}>Avisos de status a gente pergunta depois do seu primeiro relato.</Text>
      </View>

      <Espaco />

      <Botao onPress={permitir} carregando={carregando}>
        Permitir e continuar
      </Botao>
      <BotaoLink onPress={marcarPermissoesVistas}>Agora não</BotaoLink>
    </Tela>
  );
}

const estilos = StyleSheet.create({
  item: {
    flexDirection: 'row',
    gap: 12,
    padding: 14,
    borderRadius: 16,
    backgroundColor: cores.fundoSuave,
    marginTop: 12,
  },
  icone: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  itemTitulo: { fontFamily: fontes.textoBold, fontSize: 15, color: cores.tinta },
  itemTexto: { fontFamily: fontes.texto, fontSize: 13.5, lineHeight: 19, color: cores.cinza, marginTop: 2 },
  nota: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 16, paddingHorizontal: 4 },
  notaTexto: { flex: 1, fontFamily: fontes.texto, fontSize: 13, color: cores.cinza },
});
