import { Component, inject } from '@angular/core';
import { DespensaService } from './despensa.service';

@Component({
  template: `
    <header><h1>Aproveitamento</h1><p>Acompanhe a quantidade de alimento que você marcou como aproveitada.</p></header>
    <section class="impacto"><h2>Peso aproveitado</h2><div class="numero">{{ dados.total().toLocaleString('pt-BR') }} <small>g</small></div>
      <p>{{ dados.aproveitados().length }} de {{ dados.lista().length }} registros aproveitados</p></section>
    <section class="painel historico"><h2>Alimentos aproveitados</h2>
      @for (item of dados.aproveitados(); track item.id) {
        <article><strong>{{ item.nome }}</strong><b>{{ item.gramas }} g</b></article>
      } @empty { <p>Marque “Aproveitei” em um alimento para vê-lo aqui.</p> }
    </section>`
})
export class ResumoComponent { readonly dados = inject(DespensaService); }