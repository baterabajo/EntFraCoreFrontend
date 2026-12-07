import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../environments/environment.development';
import { CreateClientRequest, GetClientResponse, UpdateClientRequest } from '../interfaces/client';

import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ClientService {
  private http = inject(HttpClient);
  private endpoint = `${environment.apiUrl}/Client`;

  // Listar clientes
  getClients(): Observable<GetClientResponse[]> {
    return this.http.get<GetClientResponse[]>(`${this.endpoint}/GetTbClientAll`);
  }

  // Obtener cliente por ID
  getById(id: number): Observable<GetClientResponse> {
    return this.http.get<GetClientResponse>(`${this.endpoint}/GetTbClient/${id}`);
  }

  // Crear cliente
  createClient(req: CreateClientRequest): Observable<any> {
    const formData = new FormData();
    formData.append('name', req.name);

    return this.http.post<any>(`${this.endpoint}/create`, formData);
  }

  updateClient(req: UpdateClientRequest): Observable<GetClientResponse> {
    const formData = new FormData();
    formData.append('id', req.id.toString());
    formData.append('name', req.name);
    //return this.http.put<GetClientsResponse>(`${this.endpoint}//${req.id}`, { formData });
    return this.http.put<GetClientResponse>(`${this.endpoint}/update`, formData);
  }

  // Eliminar cliente
  deleteClient(id: number): Observable<void> {
    return this.http.delete<void>(`${this.endpoint}/DeleteTbClient/${id}`);
  }
}
