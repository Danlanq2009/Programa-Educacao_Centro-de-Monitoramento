export interface SensorData {
  temperatura: number;
  pressao: number;
  altitude: number;
  umidade: number;
  timestamp: string;
}

export interface Estacao {
  id: number;
  nome: string;
  online: boolean;
  dados: SensorData;
}
