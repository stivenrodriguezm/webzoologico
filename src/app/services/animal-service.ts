import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http'; // Necesario para HttpHeaders y las peticiones
import { Observable } from 'rxjs'; // <-- Cambio 1: Importar Observable

@Injectable({
  providedIn: 'root'
})
export class AnimalService {
  apiUri = '/api/animals';

  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  };

  constructor(private http: HttpClient) { }

  getAllAnimalsData(): Observable<any> {
    return this.http.get<any>(this.apiUri);
  }

}