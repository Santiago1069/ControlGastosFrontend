import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

const API_URL = 'https://localhost:7072';

@Injectable({
  providedIn: 'root',
})
export class TiposGastoService {

  private http = inject(HttpClient);
  
  getTiposGasto() {
    return this.http.get(`${API_URL}/api/TipoGasto`);
  }

  createTipoGasto(tipoGasto: { nombre: string; descripcion: string; color?: string }) {
    return this.http.post(`${API_URL}/api/TipoGasto`, tipoGasto);
  }

  getTipoGastoById(id: number) {
    return this.http.get(`${API_URL}/api/TipoGasto/${id}`);
  }
}
