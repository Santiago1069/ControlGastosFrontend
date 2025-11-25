import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

const API_URL = 'https://localhost:7072';

@Injectable({
  providedIn: 'root',
})
export class DepositoService {

  private http = inject(HttpClient);

  getDepositos() {
    return this.http.get(`${API_URL}/api/Deposito`);
  }

  createDeposito(deposito: {fondoMonetarioId: string, monto: number, descripcion: string, fecha: Date} ) {
    return this.http.post(`${API_URL}/api/Deposito`, deposito);
  }
  
}
