import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

const API_URL = 'https://localhost:7072';

@Injectable({
  providedIn: 'root',
})
export class PresupuestoTipoGastoService {

  private http = inject(HttpClient);

  getPresupuestoTipoGasto() {
    return this.http.get(`${API_URL}/api/PresupuestoGasto`);
  }

  createPresupuestoTipoGasto(presupuestoTipoGasto: {tipoGastoId: string, monto: number, montoEjecutado: number, anioMes: string} ) {
    return this.http.post(`${API_URL}/api/PresupuestoGasto`, presupuestoTipoGasto);
  }
  
}
