import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Estacao } from '../models/estacao.model';
import { EstacaoService } from '../services/estacao';

@Component({
  standalone: false,
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage implements OnInit {

  estacoes: Estacao[] = [];

  constructor(
    private estacaoService: EstacaoService,
    private router: Router
  ) {}

  ngOnInit() {
    this.estacoes = this.estacaoService.getEstacoes();
  }

  abrirDashboard(estacao: Estacao) {
    if (estacao.online) {
      this.router.navigate(['/dashboard', estacao.id]);
    }
  }
}
