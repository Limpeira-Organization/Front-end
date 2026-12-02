import { Text, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

import { cores, fontes } from '@/constants/theme';

/** Pino-laranja: pino de mapa com uma fatia de laranja dentro. */
export function LogoMarca({ altura = 32 }: { altura?: number }) {
  return (
    <Svg viewBox="0 0 64 80" width={(altura * 64) / 80} height={altura}>
      <Path d="M44 10c3-7 10-10 17-8-1 7-8 11-15 10Z" fill={cores.folha} />
      <Path d="M32 78C22 64 6 52 6 32a26 26 0 1 1 52 0c0 20-16 32-26 46Z" fill={cores.laranja} />
      <Circle cx={32} cy={32} r={18} fill={cores.creme} />
      <Circle cx={32} cy={32} r={15} fill={cores.laranjaClaro} />
      <Path
        d="M17 32h30M32 17v30M21.4 21.4l21.2 21.2M42.6 21.4 21.4 42.6"
        stroke={cores.creme}
        strokeWidth={2.4}
        strokeLinecap="round"
      />
      <Circle cx={32} cy={32} r={3} fill={cores.creme} />
    </Svg>
  );
}

/** Logo completo: marca + "LIM" em preto e "PEIRA" em laranja. */
export function Logo({ altura = 32 }: { altura?: number }) {
  return (
    <View
      style={{ flexDirection: 'row', alignItems: 'center', gap: altura / 4 }}
      accessible
      accessibilityRole="image"
      accessibilityLabel="LimPeira"
    >
      <LogoMarca altura={altura} />
      <Text style={{ fontFamily: fontes.titulo, fontSize: altura * 0.7, letterSpacing: -0.4, color: cores.tinta }}>
        LIM<Text style={{ color: cores.laranja }}>PEIRA</Text>
      </Text>
    </View>
  );
}
