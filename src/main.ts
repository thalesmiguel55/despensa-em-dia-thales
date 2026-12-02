import { Component, inject } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { DespensaComponent } from './despensa.component';
import { DespensaService } from './despensa.service';
import { ResumoComponent } from './resumo.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav><a class="marca" routerLink="/despensa">Despensa em Dia</a><div>
      <a routerLink="/despensa" routerLinkActive="ativa" ariaCurrentWhenActive="page">Despensa</a>
      <a routerLink="/resumo" routerLinkActive="ativa" ariaCurrentWhenActive="page">Aproveitamento</a>
    </div></nav>
    <main>@if (dados.aviso()) { <p role="alert">{{ dados.aviso() }}</p> }<router-outlet /></main>`
})
class AppComponent { readonly dados = inject(DespensaService); }

bootstrapApplication(AppComponent, { providers: [provideRouter([
  { path: 'despensa', component: DespensaComponent },
  { path: 'resumo', component: ResumoComponent },
  { path: '**', redirectTo: 'despensa' }
])] }).catch(console.error);