import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

const API_URL = 'https://localhost:7072';

@Injectable({
  providedIn: 'root',
})
export class RegistroGastoService {

  private http = inject(HttpClient);
  
  getRegistroGastos() {
    return this.http.get(`${API_URL}/api/RegistroGasto`);
  }

  createRegistroGasto(registroGasto: any) {
    return this.http.post(`${API_URL}/api/RegistroGasto`, registroGasto);
  }
}
