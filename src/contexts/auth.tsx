import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, use, useEffect, useState, type ReactNode } from 'react';

import * as auth from '@/services/auth';
import type { Usuario } from '@/services/auth';

const CHAVE_USUARIO = 'limpeira.usuario';
const CHAVE_PERMISSOES = 'limpeira.permissoesVistas';
const CHAVE_CONVITE = 'limpeira.conviteSalvarVisto';

type AuthState = {
  /** false enquanto lê a sessão salva no aparelho. */
  pronto: boolean;
  usuario: Usuario | null;
  /** A pessoa já passou pela tela de permissões neste aparelho. */
  permissoesVistas: boolean;
  /** Já mostramos o convite para salvar a conta (depois do 1º relato). */
  conviteSalvarVisto: boolean;
  entrar: (usuario: Usuario) => Promise<void>;
  sair: () => Promise<void>;
  marcarPermissoesVistas: () => Promise<void>;
  marcarConviteSalvarVisto: () => Promise<void>;
};

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [pronto, setPronto] = useState(false);
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [permissoesVistas, setPermissoesVistas] = useState(false);
  const [conviteSalvarVisto, setConviteSalvarVisto] = useState(false);

  useEffect(() => {
    AsyncStorage.multiGet([CHAVE_USUARIO, CHAVE_PERMISSOES, CHAVE_CONVITE])
      .then(([[, u], [, p], [, c]]) => {
        if (u) setUsuario(JSON.parse(u) as Usuario);
        setPermissoesVistas(p === '1');
        setConviteSalvarVisto(c === '1');
      })
      .catch(() => {})
      .finally(() => setPronto(true));
  }, []);

  const valor: AuthState = {
    pronto,
    usuario,
    permissoesVistas,
    conviteSalvarVisto,
    entrar: async (u) => {
      await AsyncStorage.setItem(CHAVE_USUARIO, JSON.stringify(u));
      setUsuario(u);
    },
    sair: async () => {
      await auth.sair();
      await AsyncStorage.multiRemove([CHAVE_USUARIO, CHAVE_CONVITE]);
      setConviteSalvarVisto(false);
      setUsuario(null);
    },
    marcarPermissoesVistas: async () => {
      await AsyncStorage.setItem(CHAVE_PERMISSOES, '1');
      setPermissoesVistas(true);
    },
    marcarConviteSalvarVisto: async () => {
      await AsyncStorage.setItem(CHAVE_CONVITE, '1');
      setConviteSalvarVisto(true);
    },
  };

  return <AuthContext value={valor}>{children}</AuthContext>;
}

export function useAuth() {
  const ctx = use(AuthContext);
  if (!ctx) throw new Error('useAuth precisa estar dentro de <AuthProvider>.');
  return ctx;
}
