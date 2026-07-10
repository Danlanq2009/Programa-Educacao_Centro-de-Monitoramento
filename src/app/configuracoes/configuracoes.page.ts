import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-configuracoes',
  templateUrl: './configuracoes.page.html',
  styleUrls: ['./configuracoes.page.scss'],
})
export class ConfiguracoesPage {

  temaEscuro: boolean = false;

  constructor() {
    const salvo = localStorage.getItem('temaEscuro');
    this.temaEscuro = salvo === 'true';
    this.aplicarTema(this.temaEscuro);
  }

  alternarTema() {
    this.aplicarTema(this.temaEscuro);
    localStorage.setItem('temaEscuro', String(this.temaEscuro));
  }

  aplicarTema(escuro: boolean) {
    document.documentElement.classList.toggle('ion-palette-dark', escuro);
  }
}
