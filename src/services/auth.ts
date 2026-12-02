/**
 * Serviço de autenticação do cidadão.
 *
 * Por enquanto tudo aqui é SIMULADO (não existe back-end ainda). As telas só
 * conversam com este arquivo, então ligar no servidor de verdade é trocar o
 * corpo destas funções, sem mexer nas telas. Procure por "TODO(back-end)".
 */

export type TipoConta = 'anonima' | 'google' | 'apple' | 'celular';

export type Usuario = {
  id: string;
  /** Apelido sorteado ou o nome que a pessoa digitou. Aparece nos relatos. */
  nome: string;
  /** "anonima" enquanto a pessoa não salvou a conta. */
  conta: TipoConta;
  /** Telefone só com dígitos, quando a conta foi salva por celular. */
  telefone?: string;
  /** Data (ISO) em que aceitou os Termos de Uso e a Política de Privacidade. */
  aceitouTermosEm: string;
};

export class ErroAuth extends Error {}

const esperar = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const novoId = () => `local-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

/** Código que a simulação recusa, para dar para testar a mensagem de erro. */
export const CODIGO_INVALIDO_TESTE = '000000';

/** Cria a conta anônima: só apelido e aceite dos termos. */
export async function criarContaAnonima(nome: string): Promise<Usuario> {
  // TODO(back-end): POST /cidadaos { nome, aceitouTermosEm } → devolve id + token de sessão.
  await esperar(500);
  return { id: novoId(), nome, conta: 'anonima', aceitouTermosEm: new Date().toISOString() };
}

/** Envia o código de 6 dígitos para o celular (SMS ou WhatsApp). */
export async function enviarCodigo(telefone: string, canal: 'sms' | 'whatsapp' = 'sms'): Promise<void> {
  // TODO(back-end): POST /auth/codigo { telefone, canal }.
  void telefone;
  void canal;
  await esperar(700);
}

/**
 * Confere o código. Se `usuarioAtual` vier, a conta anônima é salva com este
 * celular (mantém os protocolos). Sem ele, recupera a conta de quem trocou de celular.
 */
export async function confirmarCodigo(telefone: string, codigo: string, usuarioAtual?: Usuario | null): Promise<Usuario> {
  // TODO(back-end): POST /auth/codigo/confirmar { telefone, codigo } → token de sessão.
  await esperar(700);
  if (codigo === CODIGO_INVALIDO_TESTE) throw new ErroAuth('Código incorreto. Confira e tente de novo.');
  if (usuarioAtual) return { ...usuarioAtual, conta: 'celular', telefone };
  return { id: novoId(), nome: 'Morador de Limeira', conta: 'celular', telefone, aceitouTermosEm: new Date().toISOString() };
}

/** Entrar ou salvar a conta com Google/Apple. */
export async function entrarComProvedor(provedor: 'google' | 'apple', usuarioAtual?: Usuario | null): Promise<Usuario> {
  // TODO(back-end): usar expo-auth-session (Google) e expo-apple-authentication (Apple)
  // e trocar o token do provedor por uma sessão no servidor.
  await esperar(800);
  if (usuarioAtual) return { ...usuarioAtual, conta: provedor };
  return { id: novoId(), nome: 'Morador de Limeira', conta: provedor, aceitouTermosEm: new Date().toISOString() };
}

export async function sair(): Promise<void> {
  // TODO(back-end): invalidar o token de sessão no servidor.
}
