import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { AlimentoComponent } from './alimento.component';
import { DespensaService } from './despensa.service';

@Component({
  imports: [FormsModule, AlimentoComponent],
  template: `
    <header><h1>Minha despensa</h1><p>Veja o que vence primeiro e registre o que você aproveitou.</p></header>
    <div class="grade">
      <section class="painel"><h2>Adicionar alimento</h2>
        <form #form="ngForm" (ngSubmit)="adicionar(form)">
          <label>Alimento<input name="nome" [(ngModel)]="nome" maxlength="80" required placeholder="Ex.: banana"></label>
          <label>Peso em gramas<input name="gramas" type="number" min="1" max="1000000" step="1" [(ngModel)]="gramas" required placeholder="Ex.: 350"></label>
          <label>Data de validade<input name="validade" type="date" [(ngModel)]="validade" required></label>
          <button class="principal" [disabled]="form.invalid || !nome.trim() || !pesoValido()">Adicionar à despensa</button>
        </form>
      </section>
      <section class="painel"><h2>Alimentos <span>{{ dados.lista().length }}</span></h2>
        @for (alimento of dados.lista(); track alimento.id) {
          <app-alimento [item]="alimento" (alternar)="dados.alternar($event)" (remover)="dados.remover($event)" />
        } @empty { <p class="vazio">Sua despensa está vazia. Cadastre o primeiro alimento pelo formulário.</p> }
      </section>
    </div>`
})
export class DespensaComponent {
  readonly dados = inject(DespensaService);
  nome = '';
  gramas: number | null = null;
  validade = '';
  pesoValido() { return Number.isInteger(this.gramas) && Number(this.gramas) > 0; }
  adicionar(form: NgForm) {
    if (form.invalid || !this.nome.trim() || !this.pesoValido() || !this.gramas) return;
    this.dados.adicionar(this.nome.trim(), this.gramas, this.validade);
    form.resetForm({ nome: '', gramas: null, validade: '' });
  }
}