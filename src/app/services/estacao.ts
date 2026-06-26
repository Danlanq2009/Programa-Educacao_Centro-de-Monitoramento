import { Injectable } from '@angular/core';
import { Estacao } from '../models/estacao.model';

@Injectable({
  providedIn: 'root'
})
export class EstacaoService {

  private estacoes: Estacao[] = [
    {
      id: 1,
      nome: 'Estação 1',
      online: true,
      dados: {
        temperatura: 24.5,
        pressao: 1013.2,
        altitude: 152.0,
        umidade: 68.0,
        timestamp: '2024-01-15 10:30:00'
      }
    },
    {
      id: 2,
      nome: 'Estação 2',
      online: true,
      dados: {
        temperatura: 22.1,
        pressao: 1010.5,
        altitude: 148.0,
        umidade: 72.3,
        timestamp: '2024-01-15 10:30:00'
      }
    },
    {
      id: 3,
      nome: 'Estação 3',
      online: false,
      dados: {
        temperatura: 0,
        pressao: 0,
        altitude: 0,
        umidade: 0,
        timestamp: '--'
      }
    },
    {
      id: 4,
      nome: 'Estação 4',
      online: true,
      dados: {
        temperatura: 26.8,
        pressao: 1015.0,
        altitude: 160.0,
        umidade: 61.5,
        timestamp: '2024-01-15 10:30:00'
      }
    }
  ];

  getEstacoes(): Estacao[] {
    return this.estacoes;
  }

  getEstacao(id: number): Estacao | undefined {
    return this.estacoes.find(e => e.id === id);
  }
}
