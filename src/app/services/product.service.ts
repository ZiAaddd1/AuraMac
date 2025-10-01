import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map, catchError, of, switchMap, throwError } from 'rxjs';
export interface Product {
  id: number;
  title: string;
  imageUrl?: string;
  category?: string;
  description?: string;
  price: number;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private baseUrl = 'http://localhost:3001/products';

  constructor(private http: HttpClient) {}

  private handleError(error: HttpErrorResponse) {
    console.error('An error occurred:', error);
    return throwError(() => 'Something went wrong; please try again later.');
  }

  searchProductsByName(name: string): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}?name_like=${name}`).pipe(
      catchError(this.handleError)
    );
  }

  getAll(): Observable<Product[]> {
    return this.http.get<Product[]>(this.baseUrl).pipe(
      catchError(this.handleError)
    );
  }

  getById(id: number): Observable<Product | null> {
    return this.http.get<Product[]>(`${this.baseUrl}?id=${id}`).pipe(
      map(products => products.length > 0 ? products[0] : null),
      catchError(error => {
        console.error('Error fetching product:', error);
        return of(null);
      })
    );
  }

  searchByCategory(category: string): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}?category=${category}`).pipe(
      catchError(this.handleError)
    );
  }

  searchByTitle(title: string): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}?title_like=${title}`).pipe(
      catchError(this.handleError)
    );
  }

  addProduct(product: Product): Observable<Product> {
    return this.http.get<Product[]>(this.baseUrl).pipe(
      map(products => {
        const lastId = products.length > 0 ? Math.max(...products.map(p => +p.id)) : 0;
        return { ...product, id: lastId + 1 };
      }),
      switchMap(updatedProduct => this.http.post<Product>(this.baseUrl, updatedProduct)),
      catchError(this.handleError)
    );
  }

  updateProduct(id: number, product: Product): Observable<Product> {
    return this.http.put<Product>(`${this.baseUrl}/${id}`, product).pipe(
      catchError(this.handleError)
    );
  }

  deleteProduct(id: number): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/${id}`).pipe(
      catchError(this.handleError)
    );
  }
}
