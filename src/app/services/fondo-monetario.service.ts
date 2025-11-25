import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

const API_URL = 'https://localhost:7072';

@Injectable({
  providedIn: 'root',
})
export class FondoMonetarioService {

    private http = inject(HttpClient);

    getFondoMonetario() {
        return this.http.get(`${API_URL}/api/FondoMonetario`);
    }

    createFondoMonetario(fondoMonetario: { nombre: string; tipo: number; descripcion: string; saldoActual: number }) {
        return this.http.post(`${API_URL}/api/FondoMonetario`, fondoMonetario);
    }

    getFondoMonetarioById(id: number) {
        return this.http.get(`${API_URL}/api/FondoMonetario/${id}`);
    }
  
}
