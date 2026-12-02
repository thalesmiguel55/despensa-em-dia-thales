import { Component, input, output } from '@angular/core';
import { Alimento } from './despensa.service';

@Component({
  selector: 'app-alimento',
  template: `
    <article [class.concluido]="item().aproveitado">
      <div><strong>{{ item().nome }}</strong>
        <small>{{ item().gramas }} g · Validade {{ item().validade.split('-').reverse().join('/') }}</small>
      </div>
      <div class="acoes">
        <button type="button" (click)="alternar.emit(item().id)">{{ item().aproveitado ? 'Desfazer' : 'Aproveitei' }}</button>
        <button type="button" class="remover" (click)="remover.emit(item().id)">Remover</button>
      </div>
    </article>`
})
export class AlimentoComponent {
  // A linha recebe um alimento. O pai usa o identificador para alterar só o registro clicado.
  readonly item = input.required<Alimento>();
  readonly alternar = output<string>();
  readonly remover = output<string>();
}