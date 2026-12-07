import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../environments/environment.development';
import {
  CreateProductRequest,
  GetProductResponse,
  UpdateProductRequest,
} from '../interfaces/product';

import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private http = inject(HttpClient);

  private endpoint = `${environment.apiUrl}/Product`;

  // Listar Productes
  getProduct(): Observable<GetProductResponse[]> {
    return this.http.get<GetProductResponse[]>(`${this.endpoint}/GetTbProductAll`);
  }

  // Obtener Producte por ID
  getById(id: number): Observable<GetProductResponse> {
    return this.http.get<GetProductResponse>(`${this.endpoint}/GetTbProduct/${id}`);
  }

  // Crear Producte
  createProduct(req: CreateProductRequest): Observable<void> {
    const formData = new FormData();
    formData.append('name', req.name);
    formData.append('price', req.price.toString());
    return this.http.post<void>(`${this.endpoint}/create`, formData);
  }

  updateProduct(req: UpdateProductRequest): Observable<GetProductResponse> {
    const formData = new FormData();
    formData.append('id', req.id.toString());
    formData.append('name', req.name);
    formData.append('price', req.price.toString());
    return this.http.put<GetProductResponse>(`${this.endpoint}/update`, formData);
  }

  // Eliminar Producte
  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.endpoint}/DeleteTbProduct/${id}`);
  }
}
