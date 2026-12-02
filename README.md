# LimPeira — App do cidadão

App de zeladoria urbana de Limeira – SP: o morador relata mato alto com foto, localização e urgência e acompanha pelo protocolo.

Por enquanto o app tem o **login do cidadão** (só front-end, com o login simulado).

## Tecnologias

- [Expo](https://expo.dev) SDK 58 + React Native + TypeScript
- Expo Router (telas em `src/app/`)
- react-native-svg (logo e mascote Fatia), lucide-react-native (ícones)
- react-native-reanimated (animações)

## Como rodar

```bash
npm install
npx expo start
```

Abra no celular com o **Expo Go** (lendo o QR Code) ou aperte `w` para ver no navegador.

```bash
npx expo lint        # verificação de código
npx tsc --noEmit     # verificação de tipos
```

## Fluxo de login

| Tela | Arquivo | O que faz |
| --- | --- | --- |
| Boas-vindas | `src/app/boas-vindas.tsx` | Apresenta o app com a Fatia |
| Apelido | `src/app/apelido.tsx` | Apelido sorteado ou nome próprio + aceite dos termos (LGPD) |
| Permissões | `src/app/permissoes.tsx` | Explica e pede localização e câmera |
| Já tenho conta | `src/app/entrar.tsx` | Google, Apple (só iOS) ou celular |
| Celular / Código | `src/app/celular.tsx`, `src/app/codigo.tsx` | Código de 6 dígitos por SMS ou WhatsApp |
| Início (provisório) | `src/app/index.tsx` | Simula o 1º relato e mostra o convite para salvar a conta |

As regras de quem vê qual tela ficam em `src/app/_layout.tsx` (`Stack.Protected`).

## Ligar no back-end

Todo o login simulado está em `src/services/auth.ts`. Cada função tem um comentário `TODO(back-end)` dizendo qual chamada ela deve fazer. As telas não precisam mudar.

No modo de teste, qualquer código de 6 dígitos funciona, e `000000` mostra a mensagem de erro.

## Estrutura

```
src/
├── app/          # telas (Expo Router)
├── components/   # Mascote, Logo, botões, campo de código, convite de salvar conta
├── constants/    # cores e fontes da marca
├── contexts/     # sessão do usuário (salva no aparelho)
├── lib/          # gerador de apelidos, máscara de telefone
└── services/     # login (simulado por enquanto)
```
