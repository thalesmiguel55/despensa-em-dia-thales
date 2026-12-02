import { computed, Injectable, signal } from '@angular/core';

export interface Alimento {
  id: string;
  nome: string;
  gramas: number;
  validade: string;
  aproveitado: boolean;
}

@Injectable({ providedIn: 'root' })
export class DespensaService {
  private readonly chave = 'despensa-em-dia.v1';
  readonly aviso = signal('');
  private readonly registros = signal<Alimento[]>(this.carregar());
  readonly lista = computed(() => [...this.registros()].sort((a, b) =>
    Number(a.aproveitado) - Number(b.aproveitado) || a.validade.localeCompare(b.validade)));
  readonly aproveitados = computed(() => this.lista().filter(item => item.aproveitado));
  readonly total = computed(() => this.aproveitados().reduce((soma, item) => soma + item.gramas, 0));

  adicionar(nome: string, gramas: number, validade: string) {
    this.salvar([...this.registros(), { id: crypto.randomUUID(), nome, gramas, validade, aproveitado: false }]);
  }
  alternar(id: string) {
    this.salvar(this.registros().map(item => item.id === id ? { ...item, aproveitado: !item.aproveitado } : item));
  }
  remover(id: string) {
    this.salvar(this.registros().filter(item => item.id !== id));
  }
  private salvar(lista: Alimento[]) {
    this.registros.set(lista);
    try {
      // O navegador guarda texto. Depois de cada mudança, gravamos a lista inteira,
      // inclusive o peso e a marca de aproveitamento, para recuperar o resumo depois.
      localStorage.setItem(this.chave, JSON.stringify(lista));
      this.aviso.set('');
    } catch {
      this.aviso.set('O navegador não conseguiu salvar. As mudanças desta sessão podem ser perdidas.');
    }
  }
  private carregar(): Alimento[] {
    try {
      // Na primeira visita a chave ainda não existe. Nas próximas, lemos o texto
      // da mesma chave e reconstruímos os alimentos antes de mostrar a despensa.
      const texto = localStorage.getItem(this.chave);
      if (texto === null) return [];
      const dados = JSON.parse(texto);
      if (!Array.isArray(dados) || !dados.every(item => item && typeof item.id === 'string' &&
        typeof item.nome === 'string' && Number.isInteger(item.gramas) && item.gramas > 0 &&
        typeof item.validade === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(item.validade) &&
        typeof item.aproveitado === 'boolean')) throw new Error('Formato inesperado');
      return dados;
    } catch {
      this.aviso.set('Não foi possível carregar a lista salva neste navegador.');
      return [];
    }
  }
}