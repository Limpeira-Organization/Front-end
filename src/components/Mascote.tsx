import { useEffect, type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Ellipse, G, Path } from 'react-native-svg';

/**
 * Fatia, a mascote do LimPeira (mesmo desenho da landing page).
 * As partes animadas ficam em camadas separadas para usar animações nativas
 * (transform em View) em vez de animar atributos do SVG.
 */

export type Humor = 'feliz' | 'piscando' | 'uau' | 'orgulhoso';
export type Fruta = 'laranja' | 'limao' | 'siciliano' | 'toranja';

const TINTA = '#141414';

// [casca, branco, polpa, bochecha]
const FRUTAS: Record<Fruta, [string, string, string, string]> = {
  laranja: ['#f26b1d', '#fff4e8', '#ff9a3c', '#c2410c'],
  limao: ['#3f9b3a', '#f2fbe6', '#9fd356', '#2f7a2b'],
  siciliano: ['#f2b705', '#fffbe6', '#ffdc4a', '#c2410c'],
  toranja: ['#e8553f', '#fff1ec', '#ff8f86', '#b42318'],
};

/* ---------- peças do desenho ---------- */

function olho(x: number, y: number, s: number, grande: boolean, key: string) {
  return (
    <G key={key}>
      <Ellipse cx={x} cy={y} rx={(grande ? 4.6 : 3.6) * s} ry={(grande ? 5.8 : 4.6) * s} fill={TINTA} />
      <Circle cx={x + 1.2 * s} cy={y - 1.6 * s} r={1.3 * s} fill="#fff" />
    </G>
  );
}

function olhoFechado(x: number, y: number, s: number, key: string) {
  return (
    <Path
      key={key}
      d={`M${x - 4 * s} ${y + s} q${4 * s} ${-6 * s} ${8 * s} 0`}
      stroke={TINTA}
      strokeWidth={3 * s}
      fill="none"
      strokeLinecap="round"
    />
  );
}

function olhos(cx: number, cy: number, s: number, humor: Humor) {
  const L = cx - 11 * s;
  const R = cx + 11 * s;
  return [
    humor === 'piscando' || humor === 'orgulhoso' ? olhoFechado(L, cy, s, 'l') : olho(L, cy, s, humor === 'uau', 'l'),
    humor === 'orgulhoso' ? olhoFechado(R, cy, s, 'r') : olho(R, cy, s, humor === 'uau', 'r'),
  ];
}

function bochechasEBoca(cx: number, cy: number, s: number, humor: Humor, bochecha: string) {
  const L = cx - 11 * s;
  const R = cx + 11 * s;
  const my = cy + 8 * s;
  let boca: ReactNode;
  if (humor === 'uau') boca = <Ellipse cx={cx} cy={my + 3 * s} rx={3.2 * s} ry={4.2 * s} fill={TINTA} />;
  else if (humor === 'orgulhoso')
    boca = <Path d={`M${cx - 7 * s} ${my - s} Q${cx} ${my + 11 * s} ${cx + 7 * s} ${my - s}Z`} fill={TINTA} />;
  else
    boca = (
      <Path
        d={`M${cx - 6 * s} ${my} Q${cx} ${my + 6 * s} ${cx + 6 * s} ${my}`}
        stroke={TINTA}
        strokeWidth={3 * s}
        fill="none"
        strokeLinecap="round"
      />
    );
  return (
    <>
      <Ellipse cx={L - 3 * s} cy={cy + 8 * s} rx={4 * s} ry={2.6 * s} fill={bochecha} opacity={0.35} />
      <Ellipse cx={R + 3 * s} cy={cy + 8 * s} rx={4 * s} ry={2.6 * s} fill={bochecha} opacity={0.35} />
      {boca}
    </>
  );
}

function gomos(cx: number, cy: number, r: number, branco: string) {
  const k = r / 46;
  const ra = 36 * k;
  const d = [0, 45, 90, 135]
    .map((a) => {
      const t = (a * Math.PI) / 180;
      const x = ra * Math.cos(t);
      const y = ra * Math.sin(t);
      return `M${cx - x} ${cy - y}L${cx + x} ${cy + y}`;
    })
    .join('');
  return <Path d={d} stroke={branco} strokeWidth={3 * k} strokeLinecap="round" />;
}

/* ---------- componente ---------- */

type Props = {
  humor?: Humor;
  fruta?: Fruta;
  /** Largura em pontos. A altura segue a proporção do desenho. */
  tamanho?: number;
  /** false = só a fatia com rosto (avatar redondo, sem braços e pernas). */
  corpo?: boolean;
  animado?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Mascote({ humor = 'feliz', fruta = 'laranja', tamanho = 120, corpo = true, animado = true, style }: Props) {
  const [casca, branco, polpa, bochecha] = FRUTAS[fruta];
  const reduzir = useReducedMotion();
  const animar = animado && !reduzir;

  const piscar = useSharedValue(1);
  const acenar = useSharedValue(0);
  const flutuar = useSharedValue(0);
  const girar = useSharedValue(0);

  useEffect(() => {
    if (!animar) return;
    piscar.value = withRepeat(
      withSequence(withDelay(4100, withTiming(0.1, { duration: 130 })), withTiming(1, { duration: 220 })),
      -1,
    );
    acenar.value = withRepeat(withTiming(-22, { duration: 700, easing: Easing.inOut(Easing.ease) }), -1, true);
    flutuar.value = withRepeat(withTiming(-3, { duration: 1400, easing: Easing.inOut(Easing.ease) }), -1, true);
    girar.value = withRepeat(withTiming(360, { duration: 14000, easing: Easing.linear }), -1);
  }, [animar, piscar, acenar, flutuar, girar]);

  const escala = tamanho / (corpo ? 120 : 100);
  const estiloPiscar = useAnimatedStyle(() => ({ transform: [{ scaleY: piscar.value }] }));
  const estiloAcenar = useAnimatedStyle(() => ({ transform: [{ rotate: `${acenar.value}deg` }] }));
  const estiloFlutuar = useAnimatedStyle(() => ({ transform: [{ translateY: flutuar.value * escala }] }));
  const estiloGirar = useAnimatedStyle(() => ({ transform: [{ rotate: `${girar.value}deg` }] }));

  const naoPisca = humor === 'orgulhoso';

  if (!corpo) {
    // Avatar: viewBox 100×100, fatia em (50,50) r48, rosto em (50,47).
    const vb = '0 0 100 100';
    return (
      <View style={[{ width: tamanho, height: tamanho }, style]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        <Svg viewBox={vb} style={StyleSheet.absoluteFill}>
          <Circle cx={50} cy={50} r={48} fill={casca} />
          <Circle cx={50} cy={50} r={(40 * 48) / 46} fill={branco} />
          <Circle cx={50} cy={50} r={(36 * 48) / 46} fill={polpa} />
          {gomos(50, 50, 48, branco)}
          <Circle cx={50} cy={50} r={(22 * 48) / 46} fill={branco} />
          {bochechasEBoca(50, 47, 0.9, humor, bochecha)}
          {olhos(50, 47, 0.9, humor)}
        </Svg>
      </View>
    );
  }

  // Corpo inteiro: viewBox 120×124, fatia em (60,62) r46, rosto em (60,59).
  const vb = '0 0 120 124';
  const bracoCima = humor === 'orgulhoso';
  const acena = humor === 'feliz';
  const bracoEsq = bracoCima ? 'M18 70 q-8 -6 -10 -18' : 'M18 70 q-8 4 -10 14';
  const bracoDir = bracoCima || acena ? 'M102 70 q8 -6 10 -18' : 'M102 70 q8 4 10 14';
  const camada = StyleSheet.absoluteFill;

  return (
    <View
      style={[{ width: tamanho, height: (tamanho * 124) / 120 }, style]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {/* braço esquerdo, pernas e pés */}
      <Svg viewBox={vb} style={camada}>
        <G stroke={TINTA} strokeWidth={4} fill="none" strokeLinecap="round">
          <Path d={bracoEsq} />
          <Path d="M48 104v10M72 104v10" />
        </G>
        <Ellipse cx={46} cy={115} rx={6} ry={3} fill={TINTA} />
        <Ellipse cx={74} cy={115} rx={6} ry={3} fill={TINTA} />
      </Svg>

      {/* braço direito (acena girando no ombro: 102,70) */}
      <Animated.View style={[camada, { transformOrigin: `${(102 / 120) * 100}% ${(70 / 124) * 100}%` }, acena && estiloAcenar]}>
        <Svg viewBox={vb} style={camada}>
          <Path d={bracoDir} stroke={TINTA} strokeWidth={4} fill="none" strokeLinecap="round" />
        </Svg>
      </Animated.View>

      {/* fatia + rosto, flutuando */}
      <Animated.View style={[camada, estiloFlutuar]}>
        <Svg viewBox={vb} style={camada}>
          <Circle cx={60} cy={62} r={46} fill={casca} />
          <Circle cx={60} cy={62} r={40} fill={branco} />
          <Circle cx={60} cy={62} r={36} fill={polpa} />
        </Svg>
        <Animated.View style={[camada, { transformOrigin: `50% ${(62 / 124) * 100}%` }, estiloGirar]}>
          <Svg viewBox={vb} style={camada}>
            {gomos(60, 62, 46, branco)}
          </Svg>
        </Animated.View>
        <Svg viewBox={vb} style={camada}>
          <Circle cx={60} cy={62} r={22} fill={branco} />
          {bochechasEBoca(60, 59, 0.85, humor, bochecha)}
        </Svg>
        <Animated.View style={[camada, { transformOrigin: `50% ${(59 / 124) * 100}%` }, !naoPisca && estiloPiscar]}>
          <Svg viewBox={vb} style={camada}>
            {olhos(60, 59, 0.85, humor)}
          </Svg>
        </Animated.View>
      </Animated.View>
    </View>
  );
}
