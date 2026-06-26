import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Estacao } from '../models/estacao.model';
import { EstacaoService } from '../services/estacao';

@Component({
  standalone: false,
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
})
export class DashboardPage implements OnInit {

  estacao: Estacao | undefined;

  constructor(
    private route: ActivatedRoute,
    private estacaoService: EstacaoService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.estacao = this.estacaoService.getEstacao(id);
  }
}
