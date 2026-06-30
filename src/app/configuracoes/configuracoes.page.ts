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
    this.temaEscuro = !this.temaEscuro;
    localStorage.setItem('temaEscuro', String(this.temaEscuro));
    this.aplicarTema(this.temaEscuro);
  }

  aplicarTema(escuro: boolean) {
    document.body.classList.toggle('dark', escuro);
  }
}
