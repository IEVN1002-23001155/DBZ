import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DragonBallResponse, Personaje } from '../interfaces/personaje';

@Injectable({
  providedIn: 'root'
})
export class Dragonball {
  private apiUrl = 'https://dragonball-api.com/api/characters';

  constructor(private http: HttpClient) {}

  getTodosLosPersonajes(): Observable<DragonBallResponse> {
    return this.http.get<DragonBallResponse>(`${this.apiUrl}?limit=100`);
  }

  // Consulta directamente a la API aplicando filtros por nombre y/o raza
  buscarPersonajesApi(nombre: string, raza: string): Observable<Personaje[]> {
    let params = new HttpParams();
    if (nombre.trim() !== '') {
      params = params.set('name', nombre.trim());
    }
    if (raza !== '') {
      params = params.set('race', raza);
    }
    return this.http.get<Personaje[]>(this.apiUrl, { params });
  }
}