const substantivos: [string, 'm' | 'f'][] = [
  ['Relâmpago', 'm'], ['Cenoura', 'f'], ['Tucano', 'm'], ['Laranja', 'f'], ['Capivara', 'f'],
  ['Ipê', 'm'], ['Cometa', 'm'], ['Jabuticaba', 'f'], ['Sabiá', 'm'], ['Bicicleta', 'f'],
  ['Trovão', 'm'], ['Coruja', 'f'], ['Girassol', 'm'], ['Pipoca', 'f'],
];

const adjetivos: [string, string][] = [
  ['Gelado', 'Gelada'], ['Radiante', 'Radiante'], ['Veloz', 'Veloz'], ['Curioso', 'Curiosa'],
  ['Brilhante', 'Brilhante'], ['Valente', 'Valente'], ['Atento', 'Atenta'], ['Cósmico', 'Cósmica'],
  ['Elétrico', 'Elétrica'], ['Dourado', 'Dourada'],
];

const sortear = <T,>(lista: T[]) => lista[Math.floor(Math.random() * lista.length)];

/** Sorteia um apelido como "Capivara Valente", diferente do atual. */
export function sortearApelido(atual?: string): string {
  let nome = atual ?? '';
  while (nome === (atual ?? '')) {
    const [s, genero] = sortear(substantivos);
    const [m, f] = sortear(adjetivos);
    nome = `${s} ${genero === 'm' ? m : f}`;
  }
  return nome;
}
