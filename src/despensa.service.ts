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
      // Quando marco que aproveitei um alimento, o navegador salva a lista com essa mudança.
      // JSON.stringify converte a lista inteira em texto para o localStorage guardar essa mudança.
      localStorage.setItem(this.chave, JSON.stringify(lista));
      this.aviso.set('');
    } catch {
      this.aviso.set('O navegador não conseguiu salvar. As mudanças desta sessão podem ser perdidas.');
    }
  }
  private carregar(): Alimento[] {
    try {
      // Quando abro o aplicativo de novo no mesmo navegador, ele carrega a lista do jeito que eu deixei.
      // getItem procura a lista usando a mesma chave da gravação.
      // A primeira visita começa sem alimentos. Nas demais, JSON.parse recupera a lista do texto salvo.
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