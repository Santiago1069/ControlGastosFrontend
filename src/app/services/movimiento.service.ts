import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

const API_URL = 'https://localhost:7072';

@Injectable({
  providedIn: 'root',
})
export class MovimientoService {
  
  private http = inject(HttpClient);

  getMovimientos() {
    return this.http.get(`${API_URL}/api/Movimiento`);
  }

}
